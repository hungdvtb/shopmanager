<?php

namespace App\Traits;

  

trait GetOptions
{
 
    
	public function getAttributeType(){

		$all_type = config('custom.type_attributes');

		$data = [];
		foreach($all_type as $key => $label){
			$data[]= ['value'=> $key,'text'=> $label];
		}

		return $data;

	}
    
}
