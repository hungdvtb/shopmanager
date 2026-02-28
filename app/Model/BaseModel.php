<?php

namespace App\Model;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
use App\Model\ObjectAttribute; 
use DB;
use Illuminate\Support\Facades\Storage;
class BaseModel extends Model
{
    use Notifiable; 
    protected $guarded = ['id','prefix'];

    protected $prefix; 
    protected $table_name_base = '';

    public function __construct(array $attributes = []) {
        parent::__construct($attributes);
        $account_id = \Session::get('account_id');
        if($account_id){
            $this->prefix = $account_id.'_';
        }
        $this->setTable($this->prefix.$this->table_name_base);
    }
    
 
    
}
