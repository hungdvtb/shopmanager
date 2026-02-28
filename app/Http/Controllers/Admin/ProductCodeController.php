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
class ProductCodeController extends Controller
{ 
    public function index(){ 
        return view('admin.productcode.list'); 
    }

    public function list(Request $request){
    	$length = $request->input('length');
        $orderBy = $request->input('column'); //Index
        $orderByDir = $request->input('dir', 'asc');
        $searchValue = $request->input('search');  
        $attributes = DB::table($this->prefix.'generated_sku_code')
                        ->select('*')  
                        ->where('title', "LIKE", "%$searchValue%")
                        ->orderBy($orderBy, $orderByDir)
                        ->paginate($length);

        return $this->dataTableReturnData($attributes,$request); 
    }

    public function saveattributeorder(Request $request){
        // disable all 

        ObjectAttribute::where('object_type',ObjectAttribute::PRODUCT_ATTRIBUTE_TYPE_CODE)->update(['enable'=>0,'order'=>0]);

        // Enable and order

        $enable = $request->input('enable_attributes');
        foreach($enable as $key=> $attribute){
            ObjectAttribute::where('id',$attribute['id'])->update(['enable'=> 1,'order'=> $key+1]);
        }
        return [];
    }

       

    public function edit(Request $request){
    	$data = $request->all();
    	$response = [];
    	try{
    		if($request->input('id')){
                $obj = ProductCode::find($request->input('id'));
                $obj->update($request->only(['title','code']));
            }else{
                ProductCode::create($request->only('title','code','start'));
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
     
}
