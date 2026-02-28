<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Bus\DispatchesJobs;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;
use Illuminate\Support\Arr;
class Controller extends BaseController
{
    use AuthorizesRequests, DispatchesJobs, ValidatesRequests;



    public function dataTableReturnData($collection,$request){
    	 
    	$data = json_encode($collection);
    	$data = json_decode($data,1);

    	$data['links'] = [
    		'first'=>$data['first_page_url'],
    		'last'=> $data['last_page_url'],
    		'next'=> $data['next_page_url'],
    		'prev'=> $data['prev_page_url']

    	]; 
    	$data['meta'] = Arr::except($data, [
            'data',
            'first_page_url',
            'last_page_url',
            'prev_page_url',
            'next_page_url',
        ]);
        $data['payload'] = $request->all();
    	return $data;


    }

     public function gridTableReturnData($collection,$request){
        $result  = [];
        $data = json_encode($collection);
        $data = json_decode($data,1);
        $result['items'] = $data['data'];
        $result['total'] = $data['total'];
 
        return $result;


    }

 
}
