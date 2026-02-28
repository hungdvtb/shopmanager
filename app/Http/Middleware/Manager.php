<?php

namespace App\Http\Middleware;

use Closure;
use App\UserAccount;
class Manager
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */

    protected  $account_acept = ['admin@gmail.com'];

    public function handle($request, Closure $next)
    {

        $check = false;
        $email = auth()->user()->email;
        if(!in_array($email,$this->account_acept)){
            return redirect('/');
        }

        return $next($request);
    }
}
