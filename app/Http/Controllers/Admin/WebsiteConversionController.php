<?php

namespace App\Http\Controllers\Admin;
use Illuminate\Http\Response;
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
use App\Model\Order;
use App\Model\Product;
use App\Model\ConversionLink;
use Carbon\Carbon;
use Illuminate\Support\Facades\Storage;
use App\Model\AccountSetting;
class WebsiteConversionController extends Controller
{ 


    

    public function savelink(Request $request){
        $data = $request->input('data');  
        ConversionLink::create($data);
        return [];

    }

    public function manager( Request $request){
  
        $conversion_setting = $this->getConversionSetting();
        return view('admin.websiteconversion.manager')->with(compact('conversion_setting'));


    }

    public function loadsetting(Request $request){
        $all_product =  Product::where('type_product','!=',2)->pluck('sku')->toArray();
        $all_tag = json_decode(AccountSetting::wherePath('conversion_tag')->first()->value,true);
        $all_status = json_decode(AccountSetting::wherePath('conversion_status_setting')->first()->value,true);
        return [
            'list_product'=> $all_product,
            'all_tag'=> $all_tag,
            'all_status'=> $all_status
        ];
    }

    public function linklist(Request $request){ 
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy'); //Index
        $orderByDir = $request->input('sortDesc', 'asc');
        $quicksearch = $request->input('search');
        $filter_tag = $request->input('tag_filter');


        $list = DB::table($this->prefix.'conversion_link_data as main_table') 
                            ->select('main_table.*');
        if($quicksearch){
            $list->where(function($query) use ($quicksearch){
                $query->where('link', "LIKE", "%$quicksearch%")->orWhere('sku',"LIKE","%$quicksearch%");
            });
        }
        if($filter_tag){
            $fill = implode('|', $filter_tag);
            $list->whereRaw('CONCAT(",", '.'main_table.tag, ",") REGEXP ",('.$fill.'),"');    
            
        }
         if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $list->orderBy($ord,$ordir);
            }
        } 
        $list = $list->paginate($length); 

         return  response()->json($this->gridTableReturnData($list,$request), 200, [], JSON_NUMERIC_CHECK); 
    }

    public function removelink(Request $request){
        $ids = $request->input('deleted_ids',[]);
        if(count($ids)){
            ConversionLink::whereIn('id',$ids)->delete();
        }
        return []; 
    }
    public function savetag(Request $request){
        $new_tag = $request->input('tag');
        $cv_setting = AccountSetting::wherePath('conversion_tag')->first();
        $tags = json_decode($cv_setting->value,true);
        $tags[] = $new_tag;
        $cv_setting->value = json_encode($tags);
        $cv_setting->save();
        return $tags;
    }
    protected function getConversionSetting(){
        $setting = [];
        $account_info  = [
            'account_id'=> $this->account_id,
            'text'=> 'fukkkkk' 
        ];

        $token = base64_encode(json_encode($account_info));

        $api_url = url('/api/websiteconversion/store/'.$token);

        $setting['conversion_url'] = $api_url;
        //conversion input setting

        $cv_setting = AccountSetting::wherePath('conversion_input_setting')->first();
        $setting['conversion_input_setting']   = json_decode($cv_setting->value,true);

        //status
        $cv_setting = AccountSetting::wherePath('conversion_status_setting')->first();
        $setting['conversion_status_setting']   = json_decode($cv_setting->value,true);

        $cv_setting = AccountSetting::wherePath('conversion_employ')->first();
        $setting['conversion_employ']   = json_decode($cv_setting->value,true);
    

        return $setting;


    }

    public function savesetting(Request $request){
        $data = $request->input('data');
        $type = $request->input('type');
        foreach($data as $key => $dt){
            if($dt['is_main']){

                if(!$dt['label']){
                    return  [
                        'error'=> true,
                        'message'=> "Không được để trống giá trị bắt buộc mắc định"
                    ];
                }

            }

            if(!$dt['is_main']  &&  $dt['label'] == ''){
                unset($data[$key]);
            }
        }
        $attr =   AccountSetting::wherePath($type)->first();
        $attr->value = json_encode($data);
        $attr->save();
        return  [
            'error'=> false,
            'message'=> [],
            'data'=> $data
        ];
    }

    public function saveinputsetting(Request $request){
        $data = $request->input('data');
      
        foreach($data as $key => $dt){
            if($dt['is_main']){

                if(!$dt['label'] || !$dt['input_code']){
                    return  [
                        'error'=> true,
                        'message'=> "Các trường bắt buộc ko được để trống mã và tên"
                    ];
                }

            }

            if(!$dt['is_main']  && ( $dt['label'] == '' || $dt['input_code'] == '')){
                unset($data[$key]);
            }
        }
        $attr =   AccountSetting::wherePath('conversion_input_setting')->first();
        $attr->value = json_encode($data);
        $attr->save();
        return  [
            'error'=> false,
            'message'=> [],
            'data'=> $data
        ];
    }
}

