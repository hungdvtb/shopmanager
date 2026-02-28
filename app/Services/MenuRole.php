<?php

namespace App\Services;

use JeroenNoten\LaravelAdminLte\Menu\Builder;
use JeroenNoten\LaravelAdminLte\Menu\Filters\FilterInterface; 

class MenuRole implements FilterInterface
{
    public function transform($item, Builder $builder)
    {
       	if(!$this->userHasRole($item)){
       		return false;
       	}
       	if(!$this->userHasPermission($item)){
       		return false;
       	}
        return $item;
    }

    public function userHasRole($item){
    	if(!isset($item['role'])){
    		return true;
    	}
    	$role = $item['role'];
    	$user_id = auth()->user()->id;
    	$user = \App\User::find($user_id);
    	return $user->hasRole($role);
    }

    public function userHasPermission($item){
		if(!isset($item['permission'])){
    		return true;
    	}
    	$permission = $item['permission'];
    	$user_id = auth()->user()->id;
    	$user = \App\User::find($user_id);
    	return $user->hasPermissionTo($permission);
    }
}