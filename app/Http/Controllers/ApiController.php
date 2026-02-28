<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
class ApiController extends Controller
{
 
   
    public function __construct()
    {
        $this->middleware('cors');
    }


    public function remove_http($url) {
       $disallowed = array('http://', 'https://');
       foreach($disallowed as $d) {
          if(strpos($url, $d) === 0) {
             return str_replace($d, '', $url);
          }
       }
       return $url;
    }
    public function removeGetParam($link){
      $link = preg_replace('/\?.*/', '', $link);
      return $link;
    }
  
}
