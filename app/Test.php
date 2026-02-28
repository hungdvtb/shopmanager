<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
use JamesDordoy\LaravelVueDatatable\Traits\LaravelVueDatatableTrait;
class Test extends Model
{
	 use Notifiable,LaravelVueDatatableTrait;
	protected $table = 'test2';
     protected $guarded = ['id','prefix'];
   	
}
