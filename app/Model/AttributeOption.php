<?php

namespace App\Model;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
class AttributeOption extends Model
{
    use Notifiable; 
    protected $guarded = ['id','prefix'];

    protected $prefix;
    const PRODUCT_ATTRIBUTE_TYPE_CODE = 'product';
    const ORDER_ATTRIBUTE_TYPE_CODE = 'product';

    public function __construct(array $attributes = []) {
        parent::__construct($attributes);
        $account_id = \Session::get('account_id');
        if($account_id){
            $this->prefix = $account_id.'_';
        }
        $this->setTable($this->prefix.'eav_attribute_option');
    }
    public function attribute(){
        return $this->belongsTo('App\Model\ObjectAttribute','attribute_id');
    }
    
}
