<?php

namespace App\Http\Controllers;

use App\User;
use Illuminate\Http\Request;
use JamesDordoy\LaravelVueDatatable\Http\Resources\DataTableCollectionResource;
use Illuminate\Support\Facades\DB;
class UserController extends Controller
{

    protected $search_key_useraccount = [
        'id'=> 'accounts.id',
        'account_name'=> 'accounts.account_name'

    ];

    public function index(Request $request)
    {   
        $length = $request->input('length');
        $orderBy = $request->input('column'); //Index
        $orderByDir = $request->input('dir', 'asc');
        $searchValue = $request->input('search');
        
        $query = User::eloquentQuery($orderBy, $orderByDir, $searchValue);
        $data = $query->paginate($length);
        
        return new DataTableCollectionResource($data);
    }



    public function useraccount(Request $request){ 
        $user = auth()->user(); 
        $userid = $user->id;
        $accounts = DB::table('accounts')
                        ->select('*','accounts.status as status') 
                        ->join('user_accounts', 'user_accounts.account_id', '=', 'accounts.id')
                        ->where('user_accounts.user_id',$userid)
                        ->where('user_accounts.status',1)->orderBy('accounts.id','desc')->get();
        $bill_his = DB::table('billing_account')
                        ->select('*','accounts.account_name') 
                        ->join('accounts', 'billing_account.account_id', '=', 'accounts.id')
                        ->where('billing_account.user_id',$userid)
                        ->orderBy('billing_account.id','desc')->get();
      
       return response()->json(['items'=>$accounts,'bill_his'=> $bill_his], 200, [], JSON_NUMERIC_CHECK);  

    }
	
	public function lll(Request $request){
		$users = User::orderBy('id','desc')->get();
		return view('test')->with(compact('users'));
	}
}