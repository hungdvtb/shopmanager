<?php

namespace App\Model;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable; 
class BillingAccount extends Model
{
	use Notifiable;
	protected $table = 'billing_account';
    protected $guarded = ['id'];
     
   	
}
