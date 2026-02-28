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
use App\Model\Transport;
use App\Model\AccountSetting;
use App\Model\OrderConversion;
use Carbon\Carbon;
use Illuminate\Support\Facades\Storage;
class TransportSettingController extends Controller
{ 
  
    
   
    public function setting( Request $request){
   
   		$list_trans = $this->getListtrans();
        return view('admin.transport.setting')->with(compact('list_trans')); 

    }
    public function remove($id){
        $el = Transport::find($id);
        if($el){ 
            $el->delete(); 
        }
        
        return ['list_trans'=> $this->getListtrans()];

    }
    public function savesetting (Request $request){
    	$response = ['error'=> false,'list_trans'=>[]];
    	try{
    		$data = $request->only('connect_setting','trans_name','trans_type');
	    	$data['connect_setting'] = json_encode($data['connect_setting']);

	    	if($request->input('id')){
	    		$trans = Transport::find($request->input('id'));
	    		if($trans){
	    			$trans->update($data);
	    		}else{
	    			Transport::create($data);
	    		}
	    		
	    	}else{
	    		  Transport::create($data);
	    	}
	    	
    	}catch(\Illuminate\Database\QueryException $e){
    		$response = [
    			'error'=> true,
    			'message'=> 'Xảy ra lỗi load lại page',
    			'message_debug'=> [$e->getMessage()]
    		];
    	}
    	$list_trans = Transport::get()->toArray();
    	$response['list_trans'] =  $this->getListtrans();
    	return $response;
    }
     
}

