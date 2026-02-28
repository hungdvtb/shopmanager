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
use App\Model\AccountSetting;
use App\Model\OrderConversion;
use Carbon\Carbon;
use Illuminate\Support\Facades\Storage;
class OrderConversionController extends Controller
{ 

    

    public function removemany(Request $request){
        $ids = $request->input('deleted_ids',[]);
        if(count($ids)){
            OrderConversion::whereIn('id',$ids)->delete();
        }
        return [];
    }

    public function index(){ 
    	$account_setting = $this->getAccountSetting();
    	$conversion_setting = $this->getConversionSetting();
        return view('admin.orderconversion.list')->with(compact('conversion_setting','account_setting')); 
    } 
    public function remove($order_id){
        $order = OrderConversion::find($order_id);
        if($order){ 
            $order->delete(); 
        }
        return response('', Response::HTTP_CREATED); 
    }

    public function quickupdate(Request $request){
        $item = $request->input('item');
        $column = $request->input('type');

        $it = OrderConversion::find($item['id']);
   
        $it->$column = $item[$column];
       
        $it->save();
        return [];
    }
    public function isJson($string) {
         json_decode($string);
         return (json_last_error() == JSON_ERROR_NONE);
    }
    public function addcomment(Request $request){
        $id = $request->input('id');
        $order = OrderConversion::find($id);

        $user_note = $order->order_note;
        if($user_note == null || $user_note == ''){
            $user_note = '[]';
        }
        if(!$this->isJson($user_note)){
            $user_note = [[
                'content'=> $user_note,
                'created'=>'',
                'user_name'=>''
            ]];
             $user_note = json_encode($user_note);
        } 
        $user_note = json_decode($user_note,true);
        $date = Carbon::now('Asia/Ho_Chi_Minh');
               
        $new_comment = [
            'user_name'=> auth()->user()->name,
            'created'=> $date->toDateTimeString(),
            'content'=> $request->input('content')

        ];
        array_unshift($user_note,$new_comment);
        $order->order_note = json_encode($user_note);
        $order->save();
        return $user_note;

    }
    public function list(Request $request){
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy'); //Index
        $orderByDir = $request->input('sortDesc', 'asc');
        $quicksearch = $request->input('search');

        $order_list = DB::table($this->prefix.'conversion_order_data as main_table') 
                            ->select('main_table.*')
                            ->leftJoin($this->prefix.'order as order_table','main_table.order_id','=','order_table.id')->addSelect('order_table.order_code as order_code');  
       
        if($quicksearch){
            $order_list->where(function($query) use ($quicksearch){
                $query->where('main_table.customer_name', "LIKE", "%$quicksearch%")->orWhere('main_table.customer_phone',"LIKE","%$quicksearch%")->orWhere('main_table.sku',"LIKE","%$quicksearch%");
            });
        }
        $filter = $request->input('filter_apply');
        if(isset($filter['order_date']) && $filter['order_date']){
            if(isset($filter['order_date']['from']) && $filter['order_date']['from']){
                $order_list->where('main_table.order_date','>=',date('Y-m-d 00:00:00',strtotime($filter['order_date']['from'])));
                                
            }
            if(isset($filter['order_date']['to']) && $filter['order_date']['to']){
                $order_list->where('main_table.order_date','<=',date('Y-m-d 23:59:59',strtotime($filter['order_date']['to'])));
                                
            }
             
        }
         if(isset($filter['tag']) && $filter['tag']){
            $fill = implode('|', $filter['tag']);
            $order_list->whereRaw('CONCAT(",", '.'main_table.tag, ",") REGEXP ",('.$fill.'),"');    
        }
         if(isset($filter['status']) && $filter['status']){
            
            $order_list->whereIn('status',$filter['status']);  
        }

        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $order_list->orderBy($ord,$ordir);
            }
        } 
        $order_list = $order_list->paginate($length);
        // Data status 

        $cv_setting = AccountSetting::wherePath('conversion_status_setting')->first();
        $all_status    = json_decode($cv_setting->value,true);

       
        $list  = DB::table($this->prefix.'conversion_order_data as main_table');
        if(isset($filter['order_date']) && $filter['order_date']){
            if(isset($filter['order_date']['from']) && $filter['order_date']['from']){
                $list->where('main_table.order_date','>=',date('Y-m-d 00:00:00',strtotime($filter['order_date']['from'])));
                                
            }
            if(isset($filter['order_date']['to']) && $filter['order_date']['to']){
                $list->where('main_table.order_date','<=',date('Y-m-d 23:59:59',strtotime($filter['order_date']['to'])));
                                
            }
             
        }
         if(isset($filter['tag']) && $filter['tag']){
            $fill = implode('|', $filter['tag']);
            $list->whereRaw('CONCAT(",", '.'main_table.tag, ",") REGEXP ",('.$fill.'),"');    
        } 
        foreach($all_status as $status){
            $select = "SUM(CASE WHEN main_table.status = '".$status['value']."' THEN 1 ELSE 0 END) as total_status_".$status['value'];
            $list->addSelect(DB::raw($select));    
        }
        $counting = $list->get();     
        $result =   $this->gridTableReturnData($order_list,$request);
    	$result['result_status'] = $counting[0];
        return response()->json($result, 200, [], JSON_NUMERIC_CHECK);  

    }

    public function gridTableReturnData($collection,$request){
        $result  = [];
        $data = json_encode($collection);
        $data = json_decode($data,1);

        $items = [];
        $input_setting  =   AccountSetting::wherePath('conversion_input_setting')->first();
        $input_setting = json_decode($input_setting->value,true);
        $keys_main_info = [];
        $keys_custom_info = [];
        foreach($input_setting as $input){
            if(in_array($input['name'], ['customer_name','customer_phone','customer_address'])){
                $keys_main_info[$input['name']] = $input;
            }else{
                $keys_custom_info[$input['input_code']] = $input;
            }
        }
        foreach($data['data'] as $dt){
            $it = $dt;

            $customer_data = json_decode($dt['data'],true);
            foreach (array_keys($keys_custom_info) as $key) {
                if(isset($customer_data[$key])){
                    $it[$key] = $customer_data[$key];
                }
            }
            $items[]= $it;

        }
        $all_phone = DB::table($this->prefix.'conversion_order_data')->pluck('customer_phone')->toArray(); 
        $all_phone = array_count_values($all_phone);
        $result['items'] = $items;
        $result['total'] = $data['total'];
        $result['phone_data'] = $all_phone;

        //

        return $result;


    }


    
}

