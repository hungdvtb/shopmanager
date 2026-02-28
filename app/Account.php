<?php

namespace App;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
use JamesDordoy\LaravelVueDatatable\Traits\LaravelVueDatatableTrait;
class Account extends Model
{
	 use Notifiable,LaravelVueDatatableTrait;
	protected $table = 'accounts';
    protected $fillable = ['account_name', 'end_time','status'];
    protected $dataTableColumns = [
        'id' => [
            'searchable' => false,
        ],
        'account_name' => [
            'searchable' => true,
        ] 
    ];
   	
}
