<?php

namespace App\Model;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
use App\Model\ObjectAttribute; 
use DB;
use Illuminate\Support\Facades\Storage;
class Product extends Model
{
    use Notifiable; 
    protected $guarded = ['id','prefix'];

    protected $prefix; 

    public function __construct(array $attributes = []) {
        parent::__construct($attributes);
        $account_id = \Session::get('account_id');
        if($account_id){
            $this->prefix = $account_id.'_';
        }
        $this->setTable($this->prefix.'product');
    }
    

    public function child(){
         return $this->hasMany(\App\Model\Product::class,'parent_sku','sku');
    }


    public function getAttributeAllowEdit(){
        $all_attribute = ObjectAttribute::with('options')->where('object_type',ObjectAttribute::PRODUCT_ATTRIBUTE_TYPE_CODE)->where('enable',1)->orderBy('order')->get();
        return $all_attribute;
    }

    public function saveProductImage($request){
        if($request->file('image_product')){
            $path = Storage::disk('s3')->put('images/originals', $request->file('image_product'), 'public');
            $this->image = env('AWS_URL').'/'.$path;
            $this->save();
        }
        

    }

    public function saveChildProduct($datas){
        if($this->type_product = 1){
            $data_child = json_decode($datas['child_product_data'],true);
            $exist_child = [];
            $exist_child_id = [];
            $new = [];
            foreach($data_child as $child){
                if($child['id']){
                    $exist_child_id[] = $child['id'];
                    $child['weight'] = $this->weight;
                    $child['parent_sku'] = $this->parent_sku;
                    $exist_child[]= $child;
                }else{
                    $child['parent_id'] = $this->id;
                    $child['parent_sku'] = $this->parent_sku;
                    $child['weight'] = $this->weight;
                    $child['type_product'] = 2;
                    $new[] = $child;
                }
            }    
            // remove child
            if(count($exist_child_id)){

                DB::table($this->getTable())->whereNotIn('id',$exist_child_id)->where('parent_sku',$this->sku)->where('type_product','=','2')->delete();
            } 
            
            // update child

            foreach($exist_child as $el){
                  $dt_update = $el;
                  unset($dt_update['id']);
                  unset($dt_update['created_at']);
                  unset($dt_update['updated_at']);
                    DB::table($this->getTable())->where('id',$el['id'])->update($dt_update);

            }

            //new
            DB::table($this->getTable())->insert($new);

        }
        
    }

    public function saveProductAttribute($data_attribute){
        $all_attribute = $this->getAttributeAllowEdit();
        foreach($all_attribute as $attribute){
            

            $attribute_code = $attribute->attribute_code;
            $attribute_table = $attribute->getTableAttribute(); 
            $product_id = $this->id;
            $attribute_id = $attribute->id;
            if(!isset($data_attribute[$attribute_code])){
                continue;
            }
            if(!isset($data_attribute[$attribute_code]) || $data_attribute[$attribute_code]){
                DB::table($attribute_table)->where('entity_id',$product_id) 
                                                ->where('attribute_id',$attribute_id)->delete();
            }
            $attribute_value = $data_attribute[$attribute_code];
            if(is_array($attribute_value)){
                $attribute_value = implode(',', $attribute_value);
            }

            $exist = DB::table($attribute_table)->where('entity_id',$product_id) 
                                                ->where('attribute_id',$attribute_id)->first();
            if($exist){
                DB::table($attribute_table)->where('entity_id',$product_id) 
                                                ->where('attribute_id',$attribute_id)->update(['value'=> $attribute_value]);
            }else{
                DB::table($attribute_table)->insert(
                        [
                            'value'=> $attribute_value, 
                            'entity_id'=> $product_id,
                            'attribute_id'=> $attribute_id
                        ]);
            }
 
        }

    }   
    
}
