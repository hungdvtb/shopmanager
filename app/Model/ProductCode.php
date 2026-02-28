<?php

namespace App\Model;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
class ProductCode extends Model
{
    use Notifiable; 
    protected $guarded = ['id','prefix'];

    protected $prefix;
    const PRODUCT_ATTRIBUTE_TYPE_CODE = 'product';

    public function __construct(array $attributes = []) {
        $account_id = \Session::get('account_id');
        if($account_id){
            $this->prefix = $account_id.'_';
        }
        $this->setTable($this->prefix.'generated_sku_code');
        parent::__construct($attributes);
       
    }
     
}
