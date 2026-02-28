<?php

namespace App\Model;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
class ImportData extends Model
{
    use Notifiable; 
    protected $guarded = ['id','prefix'];

    protected $prefix;
    

    public function __construct(array $attributes = []) {
        $account_id = \Session::get('account_id');
        if($account_id){
            $this->prefix = $account_id.'_';
        }
        $this->setTable($this->prefix.'import_data');
        parent::__construct($attributes);
       
    }  
 
 
     
}
