<?php

namespace App\Model;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
use App\Model\ObjectAttribute; 
use App\Model\AccountSetting; 
use DB;
use Illuminate\Support\Facades\Storage;
 
class Order extends Model
{
    use Notifiable; 
    protected $guarded = ['id','prefix'];

    protected $prefix; 

    const ORDER_STATUS_NEW = 1;
    const ORDER_STATUS_TRACKING_PROCESSING = 2; 
    const ORDER_TRACKING_COMPLETE  = 4;
    const ORDER_STATUS_CANCELED = 5;
    const ORDER_STATUS_RETURN = 6;
    const ORDER_STATUS_RETURNCOMPLETE = 7;  
    const ORDER_STATUS_COMPLETE_PATH = 8;

    public static function getTrackingStatus(){
        $excep =  [self::ORDER_STATUS_TRACKING_PROCESSING,self::ORDER_TRACKING_COMPLETE,self::ORDER_STATUS_RETURN];
        $order_status_options_setting =   AccountSetting::wherePath('order_status_options')->first();
 
        $order_status_options = json_decode($order_status_options_setting->value,true);
        $status_label = [];
        foreach($order_status_options as $opt){
            if($opt['enable']){
                $status_label[$opt['value']] = $opt['label']; 
            }
            
        } 
    
        return array_intersect($excep, array_keys($status_label));
    }
    public function getStatusLabel(){
        
    }

    public function __construct(array $attributes = []) {
        parent::__construct($attributes);
        $account_id = \Session::get('account_id');
        if($account_id){
            $this->prefix = $account_id.'_';
        }
        $this->setTable($this->prefix.'order');
    }
     public function items(){
         return $this->hasMany(\App\Model\OrderItem::class,'order_id');
    }

    public function saveConversionOrder($data){
        if($data['order_conversion_item']){
            $id_conversion = $data['order_conversion_item']['id'];


            if($id_conversion){
                $order_conversion = OrderConversion::find($id_conversion);
                $order_conversion->status = 2;
                $order_conversion->order_id = $this->id;
                $order_conversion->save();
            }
        }
    }
    public function getAttributeAllowEdit(){
        $all_attribute = ObjectAttribute::with('options')->where('object_type',ObjectAttribute::ORDER_ATTRIBUTE_TYPE_CODE)->where('enable',1)->orderBy('order')->get();
        return $all_attribute;
    }

    

    public function saveItemOrder($datas){ 
        $items = $datas['order_items'];
        if(!count($items)){
            $this->order_item_data = '[]';
            return $this;
        }
        $exist = [];
        $exist_id = [];
        $new = [];
        $count_items = 0;
        foreach($items as $item){
            if($item['id']){
                $exist_id[] = $item['id'];
                $exist[]= $item;
            }else{
                $item['order_id'] = $this->id; 
                $new[] = $item;
            }

            $count_items += $item['qty'];
        }

        $item_shipping  = $this->order_shipping/$count_items;    
        $item_discount = $this->order_discount/$count_items;
        // remove child
        

        DB::table($this->prefix.'order_item')->whereNotIn('id',$exist_id)->where('order_id',$this->id)->delete();
       
        
        // update child

        foreach($exist as $el){
              $dt_update = $el;
              unset($dt_update['id']);
              unset($dt_update['created_at']);
              unset($dt_update['updated_at']);
              $dt_update['shipping_price'] = $item_shipping;
              $dt_update['discount_price'] = $item_discount;
              $dt_update['final_price'] = $el['sale_price'] + $item_shipping + $item_discount;
                DB::table($this->prefix.'order_item')->where('id',$el['id'])->update($dt_update);

        }

        //new

        foreach($new as $k => $n){
            $new[$k]['shipping_price'] = $item_shipping;
            $new[$k]['discount_price'] = $item_discount;
            $new[$k]['final_price'] = $n['sale_price'] + $item_shipping + $item_discount;
        }
        foreach($new as $n){
            DB::table($this->prefix.'order_item')->insert($n);
        }
         
        $data_item = DB::table($this->prefix.'order_item')->where('order_id',$this->id)->get()->toArray();
        $items = [];
        foreach($data_item as $item){
            $items[] = '('.$item->qty.')'.$item->sku;
        };
        $this->order_item_data = json_encode($data_item);
        $this->order_item = implode(',', $items);
        $this->save();
        return $this;
    }

    public function updateOrderAttribute($attribute_code,$attribute_value){
        $attribute  = ObjectAttribute::with('options')->where('attribute_code',$attribute_code)->where('object_type',ObjectAttribute::ORDER_ATTRIBUTE_TYPE_CODE)->where('enable',1)->orderBy('order')->first();
        if($attribute){ 
            $attribute_code = $attribute->attribute_code;
            $attribute_table = $attribute->getTableAttribute(); 
            $order_id = $this->id;
            $attribute_id = $attribute->id; 
            if($attribute_value){
                if(is_array($attribute_value)){
                    $attribute_value = implode(',', $attribute_value);
                } 
                $exist = DB::table($attribute_table)->where('entity_id',$order_id) 
                                                ->where('attribute_id',$attribute_id)->first();
                if($exist){
                    DB::table($attribute_table)->where('entity_id',$order_id) 
                                                    ->where('attribute_id',$attribute_id)->update(['value'=> $attribute_value]);
                }else{
                    DB::table($attribute_table)->insert(
                            [
                                'value'=> $attribute_value, 
                                'entity_id'=> $order_id,
                                'attribute_id'=> $attribute_id
                            ]);
                }
            }else{
                 DB::table($attribute_table)->where('entity_id',$order_id) 
                                                ->where('attribute_id',$attribute_id)->delete();
            }
        }
    }

    public function saveOrderAttribute($data_attribute){
        $all_attribute = $this->getAttributeAllowEdit();
        foreach($all_attribute as $attribute){


            $attribute_code = $attribute->attribute_code;
            $attribute_table = $attribute->getTableAttribute(); 
            $order_id = $this->id;
            $attribute_id = $attribute->id;
            if(!isset($data_attribute[$attribute_code])){
                continue;
            }
            if(!isset($data_attribute[$attribute_code]) || $data_attribute[$attribute_code]){
                DB::table($attribute_table)->where('entity_id',$order_id) 
                                                ->where('attribute_id',$attribute_id)->delete();
            }
            $attribute_value = $data_attribute[$attribute_code];
            if(is_array($attribute_value)){
                $attribute_value = implode(',', $attribute_value);
            }

            $exist = DB::table($attribute_table)->where('entity_id',$order_id) 
                                                ->where('attribute_id',$attribute_id)->first();
            if($exist){
                DB::table($attribute_table)->where('entity_id',$order_id) 
                                                ->where('attribute_id',$attribute_id)->update(['value'=> $attribute_value]);
            }else{
                DB::table($attribute_table)->insert(
                        [
                            'value'=> $attribute_value, 
                            'entity_id'=> $order_id,
                            'attribute_id'=> $attribute_id
                        ]);
            }
 
        }

    }   

    public function  getOrderAttributeByCode($code){
        $attribute = ObjectAttribute::with('options')->where('object_type',ObjectAttribute::ORDER_ATTRIBUTE_TYPE_CODE)->where('enable',1)->where('attribute_code',$code)->first();
        if($attribute){
            $attribute_table = $attribute->getTableAttribute(); 
            $order_id = $this->id;
            $attribute_id = $attribute->id;
            $exist = DB::table($attribute_table)->where('entity_id',$order_id) 
            ->where('attribute_id',$attribute_id)->first();
            if($exist){
                return $exist->value;
            }
        }
        return '';

    }
 
    
}
