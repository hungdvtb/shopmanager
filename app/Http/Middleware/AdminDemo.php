<?php

namespace App\Http\Middleware;

use Closure;
use App\UserAccount;
class AdminDemo extends \App\Http\Controllers\Admin\DashboardController
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function index()
    { 
        die('222222');
        return view('admin.dashboard'); // listado
    } 
}
