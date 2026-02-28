<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
class HomeController extends Controller
{

    /**
     * Create a new controller instance.
     *
     * @return void
     */
    // public function __construct()
    // {
    //     $this->middleware('auth');
    // }

    /**
     * Show the application dashboard.
     *
     * @return \Illuminate\Contracts\Support\Renderable
     */
    public function index(Request $request)
    {

        if ( Auth::check()) {
            if($request->input('change_account')){
                return view('home');
            }
            if($request->session()->get('account_id')){
                return redirect('/admin');
            }

            return view('home');
        }
        return view('welcome');

    }

    public function bimat(Request $request){
        return view('bimat');
    }
}
