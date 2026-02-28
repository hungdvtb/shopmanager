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
use App\Model\OrderItem;
use App\Model\Transport;
use Carbon\Carbon;
use Illuminate\Support\Facades\Storage;
class TrackingManagerController extends Controller
{ 

    public function index(){ 
        
        $account_setting = $this->getAccountSetting('tracking');
        return view('admin.tracking.index')->with(compact('account_setting')); 
    } 

    
 
}

