<?php

namespace App\Http\Controllers\Admin;

use Illuminate\Http\Request;
use App\Http\Controllers\Admin\AdminController as Controller;
use Spatie\Permission\Exceptions\PermissionAlreadyExists; 
use DB;
use App\UserAccount;
use Illuminate\Support\Facades\Hash; 
use App\Model\AccountSetting; 
use Illuminate\Support\Facades\Validator;
use App\Model\AttributeOption;
use Illuminate\Validation\ValidationException;
use App\Model\ProductCode;

class SettingController extends Controller
{ 
     

	
    public function warehouselist(){
        $list_warehouse   =   AccountSetting::wherePath('warehouse_list')->first();
        $list_warehouse = $list_warehouse->value;
        return view('admin.warehouse.list')->with(compact('list_warehouse'));
    }
    

    public function savewarehouse(Request $request){
    	$data = $request->input('data');
    	$list_warehouse   =   AccountSetting::wherePath('warehouse_list')->first();
        $list_warehouse->value = json_encode($data);
        $list_warehouse->save();
        return [];
    }
     
    public function savesetting(Request $request){
        $type = $request->input('type');
        $value = $request->input('data');

        if(is_array($value)){
            $value = json_encode($value);
        }
        $setting   =   AccountSetting::wherePath($type)->first();
        $setting->value = $value ;
        $setting->save();
        return [];

    }
}
