<?php

namespace App\Http\Controllers\Admin;
use Illuminate\Http\Response;
use Illuminate\Http\Request;
use App\Http\Controllers\Admin\AdminController as Controller;
use Spatie\Permission\Exceptions\PermissionAlreadyExists;
use DB;
use App\UserAccount;
use Illuminate\Support\Facades\Hash;
use App\Model\ObjectAttribute;
use Illuminate\Support\Facades\Validator;
use App\Model\AttributeOption;
use Illuminate\Validation\ValidationException;
use App\Model\Product;
use App\Model\Order;
use Excel;
use App\Imports\DataImportFactory;
use Illuminate\Support\Facades\Storage;
use App\Model\ImportData;
class ProductController extends Controller
{

    protected $base_attribute = ['sku','name','type_product','sale_price','base_price','weight','link_source'];

    protected $import_attribute = ['sku','name','sale_price','base_price','weight','link_source','created_at','updated_at'];

    protected $validate_import_header = [

        'sku'=> 'Mã sản phẩm',
        'name'=> 'Tên sản phẩm',
        'sale_price'=> 'Giá bán',
        'base_price'=> 'Giá nhập'
    ];

    public function index(){

    	$account_setting = $this->getAccountSetting();
        return view('admin.product.list')->with(compact('account_setting'));
    }

    public function indextest(){

        $account_setting = $this->getAccountSetting();
        return view('admin.product.listtest')->with(compact('account_setting'));
    }

    public function listfororder(Request $request){
        $data = Product::with('child')->where('type_product','!=',2)->get();
        return $data;
    }

    public function remove($product_id){
        $product = Product::find($product_id);
        if($product){
            $product->delete();
            Product::where('parent_id',$product_id)->delete();
        }
        return response('', Response::HTTP_CREATED);

    }
    public function removemany(Request $request){
        $ids = $request->input('deleted_ids',[]);
        if(count($ids)){
            Product::whereIn('id',$ids)->delete(); 
            Product::whereIn('parent_id',$ids)->delete(); 
        }
        return [];
    }

    public function getstock(Request $request){
        $skus = $request->input('data');
        if($skus){
            $sku_stock = array_keys($skus);

            $list = DB::table($this->prefix.'product as main_table')
                                ->select('main_table.sku')->whereIn('main_table.sku',$sku_stock);


            // Sub query hàng đặt

            $sub_queries = [];

            $type_forms = [
                [
                    'status_id'=> 1,
                    'name_prefix'=> 'input',

                ],
                [
                    'status_id'=> 2,
                    'name_prefix'=> 'output',

                ],
                [
                    'status_id'=> 3,
                    'name_prefix'=> 'return',

                ],

                [
                    'status_id'=> 4,
                    'name_prefix'=> 'fail',

                ],
                [
                    'status_id'=> 6,
                    'name_prefix'=> 'fig',

                ],

            ];

            foreach($type_forms as $type_f){
                $type = $type_f['status_id'];
                $alias = 'total_'.$type_f['name_prefix'];
                $aliassucess = 'total_'.$type_f['name_prefix'].'_success';
                $sub_query = DB::table($this->prefix.'product as main_table')->select('main_table.sku as sku')
                                    ->leftJoin($this->prefix.'product_form_purchase_item  as product_form_purchase_item_table','product_form_purchase_item_table.sku','=','main_table.sku')
                                    ->join($this->prefix.'product_form_purchase as product_form_purchase_table','product_form_purchase_item_table.purchase_id','=','product_form_purchase_table.id')->where('product_form_purchase_table.type',$type)->whereIn('main_table.sku',$sku_stock)->where('product_form_purchase_table.status','!=',5)->where('product_form_purchase_item_table.status','!=',5);
                $select = "SUM(product_form_purchase_item_table.qty_success) as $aliassucess";
                $sub_query->addSelect(DB::raw($select));
                $sub_query->groupBy('main_table.sku');
                $sub_queries[] = $sub_query;
            }
            foreach($sub_queries as $key => $sub_q){
                $type_f = $type_forms[$key];

                $aliassucess = 'total_'.$type_f['name_prefix'].'_success';
                $sub_q->groupBy('main_table.sku');
                $list->leftJoinSub($sub_q, 'inventory_count_'.$key, function ($join) use ($key) {
                        $join->on('inventory_count_'.$key.'.sku', '=', 'main_table.sku');

                });
                $select = "inventory_count_$key.$aliassucess as $aliassucess";
                $list->addSelect(DB::raw($select));
            }
            $sub_query_sale = DB::table($this->prefix.'order_item as order_item_table')->select('order_item_table.sku as sku')
                            ->join($this->prefix.'order as order_table','order_item_table.order_id','=','order_table.id')->whereIn('order_item_table.sku',$sku_stock)->whereNotIn('order_table.order_status',   [Order::ORDER_STATUS_CANCELED])->where('order_table.is_deleted',0);
            $select = "COALESCE(SUM(order_item_table.qty),0) as qty_total ";
            $sub_query_sale->addSelect(DB::raw($select));
            $sub_query_sale->groupBy('order_item_table.sku');
            $list->leftJoinSub($sub_query_sale, 'data_sale_table', function ($join) {
                $join->on('main_table.sku', '=', 'data_sale_table.sku');
            });
            $list->addSelect(['data_sale_table.qty_total']);
            $list = $list->groupBy('main_table.sku')->get();
            $skus = [];
            foreach($list as $item){
                $remain_stock = $item->total_input_success   +  $item->total_return_success - $item->total_fail_success - $item->qty_total + $item->total_fig_success;
                $skus[$item->sku] = $remain_stock;
            }



        }
        return $skus;
    }

    public function importdata(Request $request){
        if($request->file('file')){

            $file = $request->file('file');

            Excel::import(new DataImportFactory(),$file);

            $model_import = new ImportData();

            $datas = DB::table($model_import->getTable())->latest()->first();
            $id_import = $datas->id;
            $datas =  json_decode($datas->data,true);
            ImportData::destroy($id_import);
            $header_import = array_keys($datas[0]);

            $header_valid = $this->validate_import_header;

            $header_valid_key = array_keys($header_valid);


            $array_intersect = array_intersect($header_import,$header_valid_key);

            $header_missing = array_diff($header_valid_key,$array_intersect);
            if(count($header_missing)){
                $message = 'File thiếu các
                 cột bắt buộc: ';
                foreach($header_missing as $mh){
                    $message .= $header_valid[$mh];
                }

                return [
                    'error'=> true,
                    'message'=> $message
                ];
            }
            $result = [

                'error'=> false,
                'datas'=> []
            ];

            $data_simple_created = [];
            $data_child_created = [];
            $data_attribute = [];
            $has_child = [];
            $data_product = $this->getDataProduct();
            foreach($datas as $data){
                if(!$data['sku']){
                    continue;
                }
                if(isset($data_simple_created[$data['sku']])){continue;}
                if(!isset($data_product[$data['sku']])){
                    if(isset($data['parent_sku']) && $data['parent_sku']  && $data['parent_sku'] != $data['sku']){
                        $product = [
                            'sku'=> $data['sku'],
                            'name'=> $data['name'],
                            'base_price'=> $data['base_price'],
                            'sale_price'=> $data['sale_price'],
                            'weight'=> isset($data['weight']) ? $data['weight'] : 0,
                            'parent_sku'=> $data['parent_sku'],
                            'type_product'=> 2
                        ];
                        foreach($this->import_attribute as $attr){
                            if(isset($data[$attr])){
                                $product[$attr] = $data[$attr];
                            }else{
                                $product[$attr] = '';
                            }
                        }

                        $has_child[$data['parent_sku']] = 1;
                        $data_simple_created[$data['sku']] = $product;



                         if(isset($data_simple_created[$data['parent_sku']])){continue;}
                        $parent_data = $data;
                        $parent_data['sku']= $data['parent_sku'];
                        $parent_product = $product;
                        $parent_product['sku'] = $parent_data['sku'];
                        $parent_product['type_product'] = 1;
                        $data_simple_created[$parent_product['sku']] = $parent_product;

                        $data_attribute = $this->renderDataAttribute($data_attribute,$parent_data);
                    }
                }

            }
            foreach($datas as $data){

                if(!$data['sku']){

                    continue;
                }

                        if($data['sku'] == 'DK665'){
                            var_dump($data);die;
                        }
                if(isset($data_simple_created[$data['sku']])){continue;}
                if(!isset($data_product[$data['sku']])){

                    if(!isset($data['parent_sku']) || ($data['parent_sku'] == $data['sku'])  ){


                        $product = [
                            'sku'=> $data['sku'],
                            'name'=> $data['name'],
                            'base_price'=> $data['base_price'],
                            'sale_price'=> $data['sale_price'],
                            'weight'=> isset($data['weight']) ? $data['weight'] : 0,
                            'parent_sku'=>  $data['sku']

                        ];

                        foreach($this->import_attribute as $attr){
                            if(isset($data[$attr])){
                                $product[$attr] = $data[$attr];
                            }else{
                                $product[$attr] = '';
                            }
                        }


                        if(isset($has_child[$data['sku']])){
                            $product['type_product'] = 1;

                        }else{
                            $product['type_product'] = 0;
                        }
                        $data_simple_created[$data['sku']] = $product;

                        $data_attribute = $this->renderDataAttribute($data_attribute,$data);
                    }
                }

            }
            $data_simple_created = array_values($data_simple_created);
            $length  = count($data_simple_created);

            for($i = 0;$i< $length; $i = $i+900 ){
                $data_insert = array_slice($data_simple_created, $i,900);

             Product::insert($data_insert);
            }


            $this->insertAttribute($data_attribute);
            return $result;
        }
    }


    protected function insertAttribute($data_attribute){
        $data_product = $this->getDataProduct(true);

        foreach($data_attribute as  $table_name => $dataSku){
            $tableData = [];
            foreach($dataSku as  $sku => $attributes){
                if(!isset($data_product[$sku])){
                    continue;
                }
                $product_id = $data_product[$sku]->id;
                foreach($attributes as $attribute){

                    $attribute['entity_id'] = $product_id;
                    $tableData[] =  $attribute;
                }
            }

            DB::table($table_name)->insert($tableData);


        }
    }

    protected  $data_product;

    protected function getDataProduct($new = false){
        if(!$this->data_product || $new){
            $exist_product = Product::all();

            $data_product = [];
            foreach($exist_product as $product){
                $data_product[$product['sku']] = $product;
            }
            $this->data_product = $data_product;
        }
        return $this->data_product;
    }
    public function renderDataAttribute($data_attribute,$data_product){
        $all_attribute = $this->getAttributeAllowEdit();

        foreach($all_attribute as $attribute){
            $attribute_code = $attribute['attribute_code'];
            $attribute_table =  $attribute['attribute_table'];
            $attribute_id = $attribute['id'];
            $sku = $data_product['sku'];
            if(!isset($data_attribute[$attribute_table])){
                $data_attribute[$attribute_table] = [];
            }
            if(!isset($data_attribute[$attribute_table][$sku])){
                $data_attribute[$attribute_table][$sku] = [];
            }
            if(!isset($data_product[$attribute_code]) || !$data_product[$attribute_code] || $data_product[$attribute_code] == '' || $data_product[$attribute_code] == 'NULL'){
                continue;
            }
            $attribute_value = $data_product[$attribute_code];

            if(in_array($attribute['attribute_type'],['select','multiselect'])){
                $options = [];
                foreach($attribute['options'] as $opt){
                    $options[$opt['value']] = $opt;
                }

                $values = explode(',', $attribute_value);
                $attribute_value = [];
                foreach($values as $vl){
                    if(isset($options[$vl])){
                        $attribute_value[] = $options[$vl]['id'];
                    }

                }
                $attribute_value = implode(',', $attribute_value);
            }





            $data_attribute[$attribute_table][$sku][] =  [
                            'value'=> $attribute_value,
                            'attribute_id'=> $attribute_id
                        ];

        }
        return $data_attribute;
    }
    public function list(Request $request){
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy'); //Index
        $orderByDir = $request->input('sortDesc', 'asc');
        $quicksearch = $request->input('search');



    	$product_list = DB::table($this->prefix.'product as main_table')
                            ->select('main_table.*')->where('type_product','!=',2);
        $attribute_filter = $request->input('filter_apply');
        $attribute_properties = $this->getAttributeAllowEdit();
        foreach($attribute_properties as $attribute){
            $alias = $attribute['attribute_code'].'_table_value';
            $table = $attribute['attribute_table'];
            $attribute_select_value = $alias.'.value as '.$attribute['attribute_code'];
            $product_list->leftJoin($table.' as '. $alias,function($join) use ($attribute,$alias){
                            $join->on('main_table.id','=',"$alias.entity_id");
                            $join->where("$alias.attribute_id",'=',  $attribute['id']);
                        })->addSelect($attribute_select_value);

        }

        if($quicksearch){
            $product_list->where(function($query) use ($quicksearch){
                $query->where('sku', "LIKE", "%$quicksearch%")->orWhere('name',"LIKE","%$quicksearch%");
            });
        }
        foreach($attribute_filter as $attr_code => $filter){

            if(in_array($attr_code,$this->base_attribute)){
                if($filter){
                    if($attr_code == 'type_product'){
                        $product_list->whereIn($attr_code,$filter);
                    }
                    elseif(in_array($attr_code, ['base_price','sale_price','weight'])){
                       if($filter['from']){

                            $product_list->where($attr_code,'>=',$filter['from'] );
                        }
                        if($filter['to']){
                            $product_list->where($attr_code,'<=',$filter['to'] );
                        }
                    }else{
                        $product_list->where($attr_code, "LIKE", "%$filter%");
                    }
                }

                continue;
            }
            if(!isset($attribute_properties[$attr_code])){
                continue;
            }
            $attribute = $attribute_properties[$attr_code];
            if(in_array($attr_code, array_keys($attribute_properties))){

                if($attribute_properties[$attr_code]['attribute_type'] == 'date'){
                    if($filter['from']){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $product_list->where($alias.'.value','>=',$filter['from'] );
                    }
                    if($filter['to']){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $product_list->where($alias.'.value','<=',$filter['to'] );
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'select'){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $product_list->whereIn($alias.'.value',$filter);
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'multiselect'){

                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $fill = implode('|', $filter);
                        $product_list->whereRaw('CONCAT(",", '.$alias.'.value, ",") REGEXP ",('.$fill.'),"');
                    }

                }

                if(in_array($attribute_properties[$attr_code]['attribute_type'],['text','text_area'])){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $product_list->where($alias.'.value', "LIKE", "%$filter%");
                    }
                }
            }
        }

        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $product_list->orderBy($ord,$ordir);
            }
        }
        $product_list = $product_list->paginate($length);
        $data_grid =  $this->gridTableReturnData($product_list,$request);

        return $this->addChildData($data_grid);

    }

    public function addChildData($data_grid){
        $items = [];
        foreach($data_grid['items'] as $item){
            $item['child_sku_data'] = Product::whereParentSku($item['sku'])->whereTypeProduct(2)->get();
            $items[] = $item;
        }
        $data_grid['items'] = $items;
        return $data_grid;
    }

    protected $attribute_data = null;

    public function getAttributeAllowEdit(){
        if(!$this->attribute_data){


            $all_attribute = ObjectAttribute::with('options')->where('object_type',ObjectAttribute::PRODUCT_ATTRIBUTE_TYPE_CODE)->where('enable',1)->orderBy('order')->get();

            $attribute_data = [];
            foreach($all_attribute as $attribute){

                $attribute_data[$attribute->attribute_code] = [
                    'attribute_code'=> $attribute->attribute_code,
                    'id'=> $attribute->id,
                    'attribute_type'=> $attribute->attribute_type,
                    'attribute_table'=> $attribute->getTableAttribute(),
                    'options'=> $attribute->options->toArray()
                ];
            }
            $this->attribute_data = $attribute_data;
        }
        return $this->attribute_data;
    }

    public function save(Request $request){
    	$data = $request->all();

    	$response = [];
    	try{

    		$this->validatorProduct($data)->validate();
            if($data['type_product'] == 1){
                $data_child = json_decode($data['child_product_data'],true);
                if(!count($data_child)){
                    return [
                        'error'=> true,
                        'messages'=> ['Cần tạo ít nhất 1 sản phẩm con']
                    ];
                }

                foreach ($data_child as $child) {

                    $this->validatorProduct($child)->validate();
                }
            }
            $image = $request->file('image');
    		if(!$data['id']){
		    	$product = Product::create($request->only('name','sku','type_product','base_price','sale_price','weight','link_source'));
		    }else{
		    	$product =  Product::find($data['id']);
                if(!$product){
                    return [
                        'error'=> true,
                        'messages'=> ['Không tìm thấy sản phẩm']
                    ];
                }
                $product->update($request->only('name','sku','type_product','base_price','sale_price','weight','link_source'));

		    }
            $product->parent_sku = $product->sku;
            $product->save();
	    	$product->saveProductAttribute($data);
	        $product->saveProductImage($request);
            $product->saveChildProduct($data);
	        $response=[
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


    protected function validatorProduct($data){
    	$table = $this->prefix.'product';


    	return Validator::make($data, [
            'sku' => ['required', 'string', 'max:64','unique:'.$table.',sku,'.$data['id']],
            'name' => ['required', 'string', 'max:128']
        ]);
    }
}

