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
use App\Model\ProductCode;
class HelperController extends Controller
{ 
    public function datadistrict(Request $request){ 

        $data_district = DB::table('district as district_table') 
                            ->select('district_table.*')
                            ->leftJoin('province as province_table','district_table._province_id','=','province_table.id')
                            ->addSelect('province_table._name as province_name')
                            ->get()->toArray();
        $data_ward = DB::table('ward as ward_table')->select('*')->get()->toArray();

        return [

            'data_district'=> $data_district,
            'data_ward'=> $data_ward
        ];
    }

    
     
}
