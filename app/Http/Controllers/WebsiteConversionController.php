<?php

namespace App\Http\Controllers;
use DB;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;
class WebsiteConversionController extends ApiController
{
 
    public function store($token,Request $request)
    {
 
        $account_info = json_decode(base64_decode($token),true);
        $account_id = $account_info['account_id'];
        
        if(!$account_id){
           return response()->json([],404);
        }

        $data = $request->all();
        $prefix = $account_id.'_';
        $table_data = $account_id.'_conversion_order_data';

        $input_setting = DB::table($prefix.'account_setting')->select('*')->where('path','conversion_input_setting')->first();
     
        $input_setting = json_decode($input_setting->value,true);
        $keys_main_info = [];

        foreach($input_setting as $input){
            if(in_array($input['name'], ['customer_name','customer_phone','customer_address'])){
                $keys_main_info[$input['name']] = $input;
            }
        } 

        $customer_name =  $request->input($keys_main_info['customer_name']['input_code'],'');
        $customer_address = $request->input($keys_main_info['customer_address']['input_code'],'');
        $customer_phone = $request->input($keys_main_info['customer_phone']['input_code'],'');

        if(!$customer_phone){
            return response()->json([],404);
        }
        $link = $request->input('link',''); 
        if(!$link){
            $link = request()->headers->get('referer');
        }
        $link  = $this->removeGetParam($link);
        $tag = '';
        $sku =  $request->input('sku','');

        if( $link){ 
            $dt_link = DB::table($prefix.'conversion_link_data')->where('link','like','%'.$link.'%')->first();
            
            if($dt_link){

                $sku = $dt_link->sku;
                $tag = $dt_link->tag;
            }
        }

       
        $date = Carbon::now('Asia/Ho_Chi_Minh'); 
        $data_upload  = [
            'customer_name'=> $customer_name,
            'customer_phone'=> $customer_phone,
            'customer_address'=> $customer_address,
            'link'=> $link,
            'sku'=> $sku,
            'status'=> 1,
            'tag'=> $tag,
            'data'=> json_encode($data),
            'order_date'=> $date->toDateTimeString()
        ];

        $dt = DB::table($prefix.'conversion_order_data')->insert($data_upload);
        
        return  response()->json($dt, 201);
    }
}
