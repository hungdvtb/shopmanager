<?php

namespace App\Model;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
class ObjectAttribute extends Model
{
    use Notifiable; 
    protected $guarded = ['id','prefix'];

    protected $prefix;
    const PRODUCT_ATTRIBUTE_TYPE_CODE = 'product';
    const ORDER_ATTRIBUTE_TYPE_CODE = 'order';

    public function __construct(array $attributes = []) {
        $account_id = \Session::get('account_id');
        if($account_id){
            $this->prefix = $account_id.'_';
        }
        $this->setTable($this->prefix.'eav_attribute');
        parent::__construct($attributes);
       
    }
    

    public function options(){
       return $this->hasMany('App\Model\AttributeOption','attribute_id')->orderBy('sort_order');
    }


    public function getTableAttribute(){
        $type = $this->attribute_type;
        
        $table_type = config('custom.attribute_type_table');
        return $this->prefix.$this->object_type.$table_type[$type];
    }
}
