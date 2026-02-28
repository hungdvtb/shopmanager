<?php

namespace App\Http\Controllers\Admin;
use Illuminate\Http\Response;
use Illuminate\Http\Request;
use App\Http\Controllers\Admin\AdminController as Controller;
use Spatie\Permission\Exceptions\PermissionAlreadyExists; 
use DB;
use App\UserAccount;
use App\Model\Order;
use Illuminate\Support\Facades\Hash; 
use App\Model\ObjectAttribute; 
use Illuminate\Support\Facades\Validator;
use App\Model\AttributeOption;
use Illuminate\Validation\ValidationException;
use App\Model\Product;
use App\Model\Inventory;
use App\Model\InventoryItem;
use App\Model\AccountSetting;
use Illuminate\Support\Facades\Storage;
class InventoryController extends Controller
{ 
 
    

    public function index(){  

        $account_setting = $this->getSetting();
        return view('admin.inventory.list')->with(compact('account_setting')); 
    } 
    

    public function listfororder(Request $request){
        $data = Product::with('child')->where('type_product','!=',2)->get();
        return $data;
    }

    public function remove($product_id){
        $product = Product::find($product_id);
        if($product){ 
            $product->delete(); 
        }
        return response('', Response::HTTP_CREATED);

    }

    public function getinfo(Request $request){
        $id = $request->input('id');
        if($id){
            return    response()->json(Inventory::find($id), 200, [], JSON_NUMERIC_CHECK);
        }
        return [];
    }
    public function removemany(Request $request){
        $ids = $request->input('deleted_ids',[]);
        if(count($ids)){
            Inventory::whereIn('id',$ids)->delete();
            InventoryItem::whereIn('purchase_id',$ids)->delete();
            Order::whereIn('form_purchase_id',$ids)->update(['form_purchase_id'=> null,'is_created_form_purchase'=> 0]);
        }
        return [];
    } 
    public function list(Request $request){
        
        $type_list = $request->input('type_list');
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy','created_date'); //Index
        $orderByDir = $request->input('sortDesc', 'desc');
        $quicksearch = $request->input('search');


        if($type_list == 0){
            $list = DB::table($this->prefix.'product_form_purchase as main_table') 
                                    ->select('main_table.*'); 
            if($quicksearch){
                $list->where(function($query) use ($quicksearch){
                    $query->where('items', "LIKE", "%$quicksearch%")->orWhere('note',"LIKE","%$quicksearch%");
                });
            }
            $filter = $request->input('filter_apply');
            foreach($filter as $key=> $fl){
                if($fl){
                    if($key == 'created_date'){
                        if($fl['from']){
                             $list->where($key,'>=',$fl['from'] );
                        }
                        if($fl['to']){
                             $list->where($key,'<=',$fl['to'] );
                        }
                    }else{
                        if(is_array($fl)){
                            $list->whereIn($key,$fl);
                        }else{
                            $list->where($key, "LIKE", "%$fl%");
                        }
                   } 
                } 
            }
        }else{
            $list = DB::table($this->prefix.'product_form_purchase_item as main_table') 
                                    ->select('main_table.*')->join($this->prefix.'product_form_purchase as form_table','main_table.purchase_id','=','form_table.id')
                                    ->addSelect(['form_table.type','form_table.warehouse','form_table.created_date']); 
            if($quicksearch){
                $list->where(function($query) use ($quicksearch){
                    $query->where('main_table.sku', "LIKE", "%$quicksearch%")->orWhere('main_table.name',"LIKE","%$quicksearch%")->orWhere('main_table.item_note',"LIKE","%$quicksearch%");
                });
            }
            $filter = $request->input('filter_apply');
            foreach($filter as $key=> $fl){
                if($fl){
                    if($key == 'created_date'){
                        if($fl['from']){
                             $list->where($key,'>=',$fl['from'] );
                        }
                        if($fl['to']){
                             $list->where($key,'<=',$fl['to'] );
                        }
                    }else{
                        if($key == 'status'){
                            $key = 'main_table.'.$key;
                        }
                        if(is_array($fl)){
                            $list->whereIn($key,$fl);
                        }else{
                            $list->where($key, "LIKE", "%$fl%");
                        }
                   } 
                } 
            }
        }
    	
        

        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $list->orderBy($ord,$ordir);
            }
        } 
        $list = $list->paginate($length);
        $data_grid =  $this->gridTableReturnData($list,$request);  

        return  response()->json($data_grid, 200, [], JSON_NUMERIC_CHECK);
    }


    public function updateattribute(Request $request){


        if($request->input('id')){
            if($request->input('type') == 1){
                $item = InventoryItem::find($request->input('id'));
                $item->update(['status'=> $request->input('status')]);
                $inventory = Inventory::find($item->purchase_id);
                $data_item = json_decode($inventory->data_item,true);
                $items = [];
                foreach($data_item as $it){
                    if($it['sku'] == $item->sku){
                        $it['status'] = $request->input('status');
                    }
                    $items[] = $it;
                }
                $inventory->data_item = json_encode($items);
                $inventory->save();
            }else{
                $inventory = Inventory::find($request->input('id'));
                $inventory->update(['status'=> $request->input('status')]);
                if($request->input('status') == 5){
                    $data_item = json_decode($inventory->data_item,true);
                    $items = [];
                    foreach($data_item as $item){
                        $item['status'] = 5;
                        $items[] = $item;
                    }
                    $inventory->data_item = json_encode($items);
                    $inventory->grand_total = 0;
                    $inventory->qty_total = 0;
                    $inventory->save();

                    InventoryItem::where('purchase_id',$request->input('id'))->update(['status'=> 5]);

                }
            }
            
        }
        return [];
    }
     

    public function save(Request $request){
    	$data = $request->all();

    	$response = [
            'error'=> false
        ];
    	try{
            
            $data_form = $request->only('type','warehouse','shipping_fee','qty_total','grand_total','created_date','note','status');
          
            $data_item = $request->input('order_items'); 
    		if(isset($data['id']) && $data['id']){
                $form = Inventory::find($data['id']);
                $form->update($data_form);
            }else{
                $data_form['user_id'] = auth()->user()->id;
                $form = Inventory::create($data_form);
            }

            $form->saveItem($data_item);
            if( isset($data['order_ids']) && count($data['order_ids']) && $form->type == 2){
            
                Order::whereIn('id',$data['order_ids'])->update(['form_purchase_id'=> $form->id,'is_created_form_purchase'=>1]);
            }
            $response = [
                'error'=> false,
                'message'=> 'Lưu thành công'
            ];
    	}catch(ValidationException $e){

    		$messages = [];

    		foreach($e->errors() as $error){
    			$messages = array_merge($messages,$error);
    		}
    		$response = [
    			'error'=> true,
    			'message'=> $messages
    		];
    	}

    	return $response;
    	
    }

 
}

