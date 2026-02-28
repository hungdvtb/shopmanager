<?php

namespace App\Http\Controllers\Manager;
use App\Http\Controllers\Controller;
use DB;
class BaseController extends Controller
{
    public  function  index(){
        return view('manager.dashboard'); //
    }

}
