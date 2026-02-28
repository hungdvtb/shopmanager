<?php

namespace App\Http\Controllers\Admin;

use Illuminate\Http\Request;
use App\Http\Controllers\Admin\AdminController as Controller;
use Spatie\Permission\Exceptions\PermissionAlreadyExists; 
use DB;
use App\UserAccount;
use Illuminate\Support\Facades\Hash; 
use App\Model\ObjectAttribute; 
use Illuminate\Support\Facades\Validator;
use App\Model\AttributeOption;
use Illuminate\Validation\ValidationException;
use App\Model\AccountSetting;
class ObjectAttributeController extends Controller
{ 

    protected $title = [
        'product'=> 'Quản lý thuộc tính sản phẩm',
        'order'=> 'Quản lý thuộc tính đơn hàng'
    ];

    public function typeorder(Request $request){
        $type = $request->input('object_type','order');

        if(!in_array($type, array_keys($this->title))){
            abort(404);
        }
        $title = $this->title[$type];
        $is_order = $type == 'order';
        $type_attributes = $this->getAttributeType();
        $order_status = AccountSetting::wherePath('order_status_options')->first();

        $order_status = $order_status->value;
        $base_attribute = AccountSetting::wherePath('main_attribute_'.$type.'_setting')->first();
        $base_attribute = $base_attribute->value;
        $account_setting = $this->getAccountSetting();
        return view('admin.objectattribute.list')->with(compact('type_attributes','type','title','is_order','order_status','base_attribute','account_setting')); 
    }
    public function index(Request $request){
        $type = $request->input('object_type','product');

        if(!in_array($type, array_keys($this->title))){
            abort(404);
        }
        $title = $this->title[$type];
        $is_order = $type == 'order';
    	$type_attributes = $this->getAttributeType();
        $order_status = AccountSetting::wherePath('order_status_options')->first();
        $account_setting = $this->getAccountSetting();
        $order_status = $order_status->value;
        $base_attribute = AccountSetting::wherePath('main_attribute_'.$type.'_setting')->first();
        $base_attribute = $base_attribute->value;
        return view('admin.objectattribute.list')->with(compact('type_attributes','type','title','is_order','order_status','base_attribute','account_setting')); 
    }

    public function savebaseattribute(Request $request){
        $data = $request->input('data');
        $type = $request->input('type');
        $attr =   AccountSetting::wherePath('main_attribute_'.$type.'_setting')->first();
        $attr->value = json_encode($data);
        $attr->save();
        return [];
    }


    public function saveorderstatus(Request $request){
        $datas = $request->input('data');
        foreach ($datas as &$data) {
            $data['is_new'] = false;
        }

        $order_status =   AccountSetting::wherePath('order_status_options')->first();
        $order_status->value = json_encode($datas);
        $order_status->save();
        return $datas;
    }

    public function list(Request $request){
        $type = $request->input('type','product');
    	$length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy'); //Index
        $orderByDir = $request->input('sortDesc', 'asc');
        $quicksearch = $request->input('search');
        $list = DB::table($this->prefix.'eav_attribute as main_table')
                        ->select('*') 
                        ->where('object_type',$type);
        if($quicksearch){
            $quicksearch = explode(',', $quicksearch);
            foreach($quicksearch as $qs){
                $list->where(function($query) use ($qs){
                    $query->where('main_table.attribute_label', "LIKE", "%$qs%")->orWhere('main_table.attribute_code',"LIKE","%$qs%");
                });
            }
            
        }
         if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $list->orderBy($ord,$ordir);
            }
        } 
        $datas = $this->gridTableReturnData($list->paginate($length),$request) ;    
        $datas = $datas +  $this->getattributestatus($request);
        return response()->json($datas, 200, [], JSON_NUMERIC_CHECK); 
    }

    public function saveattributeorder(Request $request){
        // disable all 
        $type = $request->input('object_type','product');
        ObjectAttribute::where('object_type',$type)->update(['enable'=>0,'order'=>0]);

        // Enable and order

        $enable = $request->input('enable_attributes');
        foreach($enable as $key=> $attribute){
            ObjectAttribute::where('id',$attribute['id'])->update(['enable'=> 1,'order'=> $key+1]);
        }
        return [];
    }

    protected function validator($data){
    	$table = $this->prefix.'eav_attribute';


    	return Validator::make($data, [
            'attribute_code' => ['required', 'string', 'max:64','unique:'.$table.',attribute_code,'.$data['id']], 
            'attribute_label' => ['required', 'string', 'max:64']
        ]);
    }

    public function getdata(Request $request){
    	$attribute_id  = $request->input('attribute_id');

    	$attribute = ObjectAttribute::with('options')->find($attribute_id); 
    	return $attribute; 

    }


    public function getattributestatus(Request $request){
        $type = $request->input('type','product');
        $result = [];
        $result['enable_attributes'] = ObjectAttribute::where('object_type',$type)->where('enable',1)->orderBy('order')->get()->toArray();
        $result['disable_attributes'] = ObjectAttribute::where('object_type',$type)->where('enable',0)->orderBy('order')->get()->toArray(); 
        return $result;
    }

    public function update(Request $request){
    	$data = $request->all();
    	$response = [];
    	try{
    		Validator::make($request->only(['attribute_label']), [
	             
	            'attribute_label' => ['required', 'string', 'max:64']
	        ])->validate();

	    	$attribute = ObjectAttribute::find($request->input('id'));
	    	$attribute->update($request->only('attribute_label','show_on_filter','show_on_list'));

	    	$attribute_options_created = [];
	    	
    		foreach($data['options'] as $key => $opt){
    			if($opt['value']){
    				$option = [
		    			'value'=> $opt['value'],
		    			'sort_order'=> $key,
		    			 
		    		];
		    		if(isset($opt['id']) && $opt['id']){	  			 
		    			AttributeOption::find($opt['id'])->update($option);
		    		}else{
		    			$attribute_options_created[] = $option;
		    		}
		    		
    			}
	    		
	    	}
	    	if(count($request->input('remove_opt'))){
	    		$attribute->options()->whereIn('id',$request->input('remove_opt'))->delete();
	    	}
	    	if(count($attribute_options_created)){
		        $attribute->options()->createMany($attribute_options_created);
	    	} 
	        $response=[
	        	'error'=> false,
	        	'message'=> 'Lưu thành công'
	        ];


    	}catch(ValidationException $e){

    		$messages = [];

    		foreach($e->errors() as $error){
    			$messages = array_merge($messages,$error);
    		}
    		$response = [
    			'error'=> true,
    			'message'=> $messages
    		];
    	}catch(\Exception $e){
    		$response = [
    			'error'=> true,
    			'message'=> [$e->getMessage()]
    		];
    	}

    	return $response;
    }
    public function save(Request $request){
        $type = $request->input('object_type','product');
    	$data = $request->all();
    	$response = [];
    	try{
            $data['attribute_code'] = $this->convertname($data['attribute_code']);
            $request->merge([
                'attribute_code' => $data['attribute_code']
            ]);
    		$this->validator($data)->validate();
            if(!$data['id']){
	    	    $attribute = ObjectAttribute::create($request->only('attribute_code','attribute_label','attribute_type','show_on_filter','show_on_list','object_type') );
            }else{
                $attribute =  ObjectAttribute::find($data['id']);
                $attribute->update($request->only('attribute_label','show_on_filter','show_on_list','object_type'));
            }
	    	$attribute_options = [];
	    	
    		foreach($data['options'] as $key => $opt){
    			if($opt['value']){
                    $option =   [
                        'value'=> $opt['value'],
                        'sort_order'=> $key
                    ];
                    if(isset($opt['id']) && $opt['id']){                 
                        AttributeOption::find($opt['id'])->update($option);
                    }else{
                        $attribute_options[] = $option;
                    } 
    			}
	    		
	    	}
            if(count($request->input('remove_opt'))){
                $attribute->options()->whereIn('id',$request->input('remove_opt'))->delete();
            }
	    	if(count($attribute_options)){
		        $attribute->options()->createMany($attribute_options);
	    	} 
	        $response=[
	        	'error'=> false,
	        	'message'=> 'Lưu thành công'
	        ];


    	}catch(ValidationException $e){

    		$messages = [];

    		foreach($e->errors() as $error){
    			$messages = array_merge($messages,$error);
    		}
    		$response = [
    			'error'=> true,
    			'message'=> $messages
    		];
    	}

    	return $response;
    	
    }
}
