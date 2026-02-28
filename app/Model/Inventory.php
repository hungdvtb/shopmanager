<?php

namespace App\Model;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
use App\Model\ObjectAttribute; 
use DB;
use Illuminate\Support\Facades\Storage;
class Inventory extends BaseModel
{
    
    protected $table_name_base = 'product_form_purchase';
 
 
    public function saveItem($items){ 
       
        if(!count($items)){
            $this->data_item = '[]';
            $this->save();
            return $this;
        } 
        $exist = [];
        $exist_id = [];
        $new = [];
        $count_items = 0;
        $item_success = 0;
        foreach($items as $item){
        	if($this->status == 5){
        		$item['status'] = 5;
        	}
            // if($this->status == 4){
            //     $item['status'] = 4;
            //     $item['qty_success'] = $item['qty'];
            // }
            if($item['id']){
                $exist_id[] = $item['id'];
                $exist[]= $item;
            }else{
                $item['purchase_id'] = $this->id; 
                $new[] = $item;
            }
            $item_success += $item['qty_success'];
 
        }
        if($item_success){
            $this->status == 3;
        } 
        if($item_success == $this->qty_total){
            $this->status = 4;
        }
 
        // remove child
        

        DB::table($this->prefix.'product_form_purchase_item')->whereNotIn('id',$exist_id)->where('purchase_id',$this->id)->delete();
       
        
        // update child

        foreach($exist as $el){
          	$dt_update = $el;
          	unset($dt_update['id']);
          	unset($dt_update['created_at']);
          	unset($dt_update['updated_at']);  
            DB::table($this->prefix.'product_form_purchase_item')->where('id',$el['id'])->update($dt_update);

        }

       
        DB::table($this->prefix.'product_form_purchase_item')->insert($new); 
        $data_item = DB::table($this->prefix.'product_form_purchase_item')->where('purchase_id',$this->id)->get()->toArray();
        $items = [];
        foreach($data_item as $item){
        	$items[] = '('.$item->qty.')'.$item->sku;
        };
        $this->data_item = json_encode($data_item);
        $this->items = implode(',', $items);
        $this->save();
        return $this;
    }
}
