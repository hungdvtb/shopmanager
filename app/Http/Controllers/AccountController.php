<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Response;
use App\Account;
use App\User;
use App\UserAccount;
use App\Model\BillingAccount;
use App\Services\CreateAccountTable;
use Carbon\Carbon;
class AccountController extends Controller
{

    public function create(Request $request)
    {
         $user = auth()->user();
        $data = $request->input('data');
        $newAccount = Account::create($data);
        $newAccount->user_owner = $user->id;
        $newAccount->status = 1;
        $newAccount->save();

        $newAccountId = $newAccount->id;

        $userAccount = UserAccount::create(['user_id'=> $user->id,'account_id'=>$newAccountId,'status'=> 1]);
        $userAccount->save();
        $accountManagerTableFactory = new CreateAccountTable();
         $accountManagerTableFactory->createAccountTable($newAccountId,$request->input('default_shop'));
        return response($userAccount->jsonSerialize(), Response::HTTP_CREATED);

    }


    public function active(Request $request){
        $id = $request->input('id');
        $token = $request->input('token');
        if($token !='hungdv'){
            die;
        }
        $account = Account::find($id);
        $account->status = 1;
        $account->end_time= '2021-11-11 11:11:11';
        $account->save();
        $accountManagerTableFactory = new CreateAccountTable();
        $accountManagerTableFactory->createAccountTable($id);

        echo 'Active success';
        die;
    }

    public function manager(Request $request){

    }


    public function createbill(Request $request){
        $user = auth()->user();
        $data = $request->only('type_billing','plan','total_month','billing_code','billing_date','account_id','note','status','billing_total');
        $account = Account::find($request->input('account_id'));
        $data['user_id'] = $user->id;
        $date = Carbon::now('Asia/Ho_Chi_Minh');
        $data['billing_date'] = $date->toDateTimeString();
        $data['billing_code'] = 'BILL'.substr(gettimeofday(true), 0, -2);

        $billing = BillingAccount::create($data);
        if($account->status == 0){
            $account->status = 4;
            $account->save();
        }
        return [];
    }

    public function setsession($account_id){
        if ($account_id) {
            $account = Account::find($account_id);
            if($account){
                session(['account_id' => $account->id,'account'=> $account]);
                return redirect()->to('/admin');
            }else{
                abort(404);
            }

        } else {
            abort(404);
        }

    }

    public function remove($account_id){

        $account = Account::find($account_id);
        if($account){
            $account->status = 0;
            $account->save();
            // $account->delete();
            // $accountManagerTableFactory = new CreateAccountTable();
            // $accountManagerTableFactory->dropAccountTable($account_id);
        }
        return response('', Response::HTTP_CREATED);

    }
}
