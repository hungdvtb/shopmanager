<?php

namespace App\Http\Middleware;

use Closure;
use App\UserAccount;
class Admin
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle($request, Closure $next)
    {

        $check = false;
        $user_id = auth()->user()->id;
        $account_id = $request->session()->get('account_id');

        if($account_id && $user_id){
            $exist = UserAccount::where('account_id',$account_id)->where('user_id',$user_id);
            $check = $exist;
        }
        if(!$check){
            $request->session()->put('account_id',null);
            return redirect('/');
        }


        return $next($request);
    }
}
