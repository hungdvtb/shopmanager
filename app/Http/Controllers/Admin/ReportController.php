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
use App\Model\Order;
use App\Model\OrderItem;
use App\Model\Transport;
use App\Model\Inventory;
use Carbon\Carbon;
use Excel;
use App\Imports\DataImportFactory;
use Illuminate\Support\Facades\Storage;
use App\Model\ImportData;
use App\Model\AccountSetting;
class ReportController extends ProductController
{
    protected $base_attribute_order = ['order_code','order_status','customer_name','customer_address','customer_phone','order_date','tracking_number','order_grand_total','order_sub_total','order_shipping','order_discount','shipping_real','tracking_note','tracking_status_text','tracking_created','pick_money','pick_date','deliver_date','user_note','tracking_type','cod_checked','cod_received','user_id','form_purchase_id','is_created_form_purchase'];

    protected $attribute_data = null;
    public function getAttributeOrderAllowEdit(){
        if(!$this->attribute_data){


            $all_attribute = ObjectAttribute::with('options')->where('object_type',ObjectAttribute::ORDER_ATTRIBUTE_TYPE_CODE)->where('enable',1)->orderBy('order')->get();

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

    public function inventory(Request $request){
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy',['sku']); //Index

        $orderByDir = $request->input('sortDesc', [0]);
        $quicksearch = $request->input('search');
        $page = $request->input('page',1);
        $page = $page - 1;
        $attribute_filter = $request->input('filter_apply');
        $attribute_properties = $this->getAttributeAllowEdit();



        $list = DB::table($this->prefix.'product as main_table')
                            ->select('main_table.*');
        $filter_date = $request->input('datefilter');
        $skus = [];
        if($filter_date['start'] || $filter_date['end']) {
            $skus = DB::table($this->prefix . 'order_item  as order_item_table')
                ->join($this->prefix . 'order as order_table', 'order_table.id', '=', 'order_item_table.order_id')->where('order_table.is_deleted', 0);
            if ($filter_date['start']) {

                $skus->where('order_table.order_date', '>=', $filter_date['start'] . ' 00:00:00');
            }
            if ($filter_date['end']) {

                $skus->where('order_table.order_date', '<=', $filter_date['end'] . ' 23:59:59');
            }
            $skus->groupBy('order_item_table.sku');
            $skus = $skus->pluck('order_item_table.sku')->toArray();
            if(!count($skus)){
                $skus = ['xxxx'];
            }
        }
        if(count($skus)){
            $list->whereIn('main_table.sku',$skus);
        }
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
                'status_id'=> 7,
                'name_prefix'=> 'fig',

            ],
            [
                'status_id'=> 5,
                'name_prefix'=> 'figw',

            ],

        ];

        foreach($type_forms as $type_f){
            $type = $type_f['status_id'];
            $alias = 'total_'.$type_f['name_prefix'];
            $aliassucess = 'total_'.$type_f['name_prefix'].'_success';
            $sub_query = DB::table($this->prefix.'product as main_table')->select('main_table.sku as sku')
                                ->leftJoin($this->prefix.'product_form_purchase_item  as product_form_purchase_item_table','product_form_purchase_item_table.sku','=','main_table.sku')
                                ->join($this->prefix.'product_form_purchase as product_form_purchase_table','product_form_purchase_item_table.purchase_id','=','product_form_purchase_table.id')->where('product_form_purchase_table.type',$type)->where('product_form_purchase_table.status','!=',5)->where('product_form_purchase_item_table.status','!=',5);
            if(count($skus)){
                $sub_query->whereIn('main_table.sku',$skus);
            }


            $select = "SUM(product_form_purchase_item_table.qty) as $alias";
            $sub_query->addSelect(DB::raw($select));
            $select = "SUM(product_form_purchase_item_table.qty_success) as $aliassucess";
            $sub_query->addSelect(DB::raw($select));
            $sub_queries[] = $sub_query;
        }

        $sub_query_sales = DB::table($this->prefix.'product as main_table')->select('main_table.sku as sku')
                                ->leftJoin($this->prefix.'order_item  as order_item_table','order_item_table.sku','=','main_table.sku')
                                ->join($this->prefix.'order as order_table','order_table.id','=','order_item_table.order_id')->where('order_table.is_deleted',0);

        if(count($skus)){
            $sub_query_sales->whereIn('main_table.sku',$skus);
        }
        $select = "SUM(order_item_table.qty) as total_sale";
        $sub_query_sales->addSelect(DB::raw($select));
        $returnstatus = '('.Order::ORDER_STATUS_RETURNCOMPLETE.','.Order::ORDER_STATUS_RETURN.')';
        $select = "SUM(CASE WHEN order_table.order_status  IN $returnstatus THEN order_item_table.qty ELSE 0 END  ) as total_sale_return ";
        $sub_query_sales->addSelect(DB::raw($select));

        $cancelstatus = Order::ORDER_STATUS_CANCELED;
        $select = "SUM(CASE WHEN order_table.order_status  =  $cancelstatus THEN order_item_table.qty ELSE 0 END  ) as total_sale_cancel ";
        $sub_query_sales->addSelect(DB::raw($select));

        if($quicksearch){
            foreach($sub_queries as $key => $sub_query){
                $sub_queries[$key] =  $sub_query->where(function($query) use ($quicksearch){
                    $query->where('main_table.sku', "LIKE", "%$quicksearch%")->orWhere('main_table.name',"LIKE","%$quicksearch%");
                });
            }
            $sub_query_sales->where(function($query) use ($quicksearch){
                $query->where('main_table.sku', "LIKE", "%$quicksearch%")->orWhere('main_table.name',"LIKE","%$quicksearch%");
            });
            $list->where(function($query) use ($quicksearch){
                $query->where('main_table.sku', "LIKE", "%$quicksearch%")->orWhere('main_table.name',"LIKE","%$quicksearch%");
            });
        }
        foreach($attribute_properties as $attribute){
            $alias = $attribute['attribute_code'].'_table_value';
            $table = $attribute['attribute_table'];
            $attribute_select_value = $alias.'.value as '.$attribute['attribute_code'];
            foreach($sub_queries as$key => $sub_query){
                $sub_queries[$key] =  $sub_query->leftJoin($table.' as '. $alias,function($join) use ($attribute,$alias){
                            $join->on('main_table.id','=',"$alias.entity_id");
                            $join->where("$alias.attribute_id",'=',  $attribute['id']);
                        });
            }
            $sub_query_sales->leftJoin($table.' as '. $alias,function($join) use ($attribute,$alias){
                            $join->on('main_table.id','=',"$alias.entity_id");
                            $join->where("$alias.attribute_id",'=',  $attribute['id']);
                        })->addSelect($attribute_select_value);
            $list->leftJoin($table.' as '. $alias,function($join) use ($attribute,$alias){
                            $join->on('main_table.id','=',"$alias.entity_id");
                            $join->where("$alias.attribute_id",'=',  $attribute['id']);
                        })->addSelect($attribute_select_value);

        }
        foreach($attribute_filter as $attr_code => $filter){

            if(in_array($attr_code,$this->base_attribute)){
                if($filter){
                    if($attr_code == 'type_product'){
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] = $sub_query->whereIn($attr_code,$filter);
                        }
                        $sub_query_sales->whereIn('main_table.'.$attr_code,$filter);
                        $list->whereIn('main_table.'.$attr_code,$filter);
                    }
                    elseif(in_array($attr_code, ['base_price','sale_price','weight'])){
                       if($filter['from']){
                            foreach($sub_queries as $key => $sub_query){
                                $sub_queries[$key] = $sub_query->where($attr_code,'>=',$filter['from'] );
                            }
                            $sub_query_sales->where('main_table.'.$attr_code,'>=',$filter['from'] );

                            $list->where('main_table.'.$attr_code,'>=',$filter['from'] );
                        }
                        if($filter['to']){
                            foreach($sub_queries as $key => $sub_query){
                                $sub_queries[$key] = $sub_query->where('main_table.'.$attr_code,'<=',$filter['to'] );
                            }
                            $sub_query_sales->where('main_table.'.$attr_code,'<=',$filter['to'] );
                            $list->where('main_table.'.$attr_code,'<=',$filter['to'] );
                        }
                    }else{
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] = $sub_query->where('main_table.'.$attr_code, "LIKE", "%$filter%");
                        }
                        $sub_query_sales->where('main_table.'.$attr_code, "LIKE", "%$filter%");
                        $list->where('main_table.'.$attr_code, "LIKE", "%$filter%");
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
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->where($alias.'.value','>=',$filter['from'] );
                        }
                        $sub_query_sales->where($alias.'.value','>=',$filter['from'] );
                        $list->where($alias.'.value','>=',$filter['from'] );
                    }
                    if($filter['to']){
                        $alias = $attribute['attribute_code'].'_table_value';
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->where($alias.'.value','<=',$filter['to'] );
                        }
                        $sub_query_sales->where($alias.'.value','<=',$filter['to'] );
                        $list->where($alias.'.value','<=',$filter['to'] );
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'select'){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->whereIn($alias.'.value',$filter);
                        }
                        $sub_query_sales->whereIn($alias.'.value',$filter);
                        $list->whereIn($alias.'.value',$filter);
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'multiselect'){

                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $fill = implode('|', $filter);
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->whereRaw('CONCAT(",", '.$alias.'.value, ",") REGEXP ",('.$fill.'),"');
                        }
                        $sub_query_sales->whereRaw('CONCAT(",", '.$alias.'.value, ",") REGEXP ",('.$fill.'),"');
                        $list->whereRaw('CONCAT(",", '.$alias.'.value, ",") REGEXP ",('.$fill.'),"');
                    }

                }

                if(in_array($attribute_properties[$attr_code]['attribute_type'],['text','text_area'])){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->where($alias.'.value', "LIKE", "%$filter%");
                        }
                        $sub_query_sales->where($alias.'.value', "LIKE", "%$filter%");
                        $list->where($alias.'.value', "LIKE", "%$filter%");
                    }
                }
            }
        }

        foreach($sub_queries as $key => $sub_q){
            $type_f = $type_forms[$key];

            $alias = 'total_'.$type_f['name_prefix'];
            $aliassucess = 'total_'.$type_f['name_prefix'].'_success';
            $sub_q->groupBy('main_table.sku');
            $list->leftJoinSub($sub_q, 'inventory_count_'.$key, function ($join) use ($key) {
                    $join->on('inventory_count_'.$key.'.sku', '=', 'main_table.sku');

            });
            $select = "inventory_count_$key.$alias as $alias";
            $list->addSelect(DB::raw($select));
            $select = "inventory_count_$key.$aliassucess as $aliassucess";
            $list->addSelect(DB::raw($select));
        }
        $sub_query_sales->groupBy('main_table.sku');
        $list->leftJoinSub($sub_query_sales, 'sale_count', function ($join) use ($key) {
                $join->on('sale_count.sku', '=', 'main_table.sku');

        });
        $select = "sale_count.total_sale as total_sale";
        $list->addSelect(DB::raw($select));
        $select = "sale_count.total_sale_cancel as total_sale_cancel";
        $list->addSelect(DB::raw($select));
        $select = "sale_count.total_sale_return as total_sale_return";
        $list->addSelect(DB::raw($select));

        $select = "(COALESCE(inventory_count_0.total_input,0)  - COALESCE(sale_count.total_sale,0) + COALESCE(sale_count.total_sale_return,0) + COALESCE(sale_count.total_sale_cancel,0) - COALESCE(inventory_count_3.total_fail_success,0) + COALESCE(inventory_count_4.total_fig_success,0) ) as col_calc_fake";
        $list->addSelect(DB::raw($select));

        $select = "(COALESCE(inventory_count_0.total_input_success,0)  - COALESCE(inventory_count_1.total_output_success,0) + COALESCE(inventory_count_2.total_return_success,0) - COALESCE(inventory_count_3.total_fail_success,0) + COALESCE(inventory_count_5.total_figw_success,0)) as col_calc";
        $list->addSelect(DB::raw($select));


        // Total sale



        if(!count($orderBy)){
            $orderBy = ['id'];
        }
        if(!count($orderByDir)){
            $orderByDir = [0];
        }

        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                if(in_array($ord, $this->base_attribute)){
                    $ord = 'main_table.'.$ord;
                }
                $list->orderBy($ord,$ordir);
            }
        }

        $list->groupBy('main_table.sku');


        $count =  count($list->get());
        $list =  $list->orderBy("created_at","DESC")->offset($page)->limit($length)->get();
        $list = json_encode($list);
        $list = json_decode($list,1);

        $data_grid = [

            'items'=> $list,
            'total'=> $count
        ];
        return $data_grid;

    }

    public function stock(Request $request){
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy',['sku']); //Index

        $orderByDir = $request->input('sortDesc', [0]);
        $quicksearch = $request->input('search');
        $page = $request->input('page',1);
        $page = $page - 1;
        $attribute_filter = $request->input('filter_apply');
        $attribute_properties = $this->getAttributeAllowEdit();
        $list = DB::table($this->prefix.'product as main_table')
                            ->select('main_table.*');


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
                'status_id'=> 5,
                'name_prefix'=> 'fig',

            ],

        ];

        foreach($type_forms as $type_f){
            $type = $type_f['status_id'];
            $alias = 'total_'.$type_f['name_prefix'];
            $aliassucess = 'total_'.$type_f['name_prefix'].'_success';
            $sub_query = DB::table($this->prefix.'product as main_table')->select('main_table.sku as sku')
                                ->leftJoin($this->prefix.'product_form_purchase_item  as product_form_purchase_item_table','product_form_purchase_item_table.sku','=','main_table.sku')
                                ->join($this->prefix.'product_form_purchase as product_form_purchase_table','product_form_purchase_item_table.purchase_id','=','product_form_purchase_table.id')->where('product_form_purchase_table.type',$type)->where('product_form_purchase_table.status','!=',5)->where('product_form_purchase_item_table.status','!=',5);



            $select = "SUM(product_form_purchase_item_table.qty) as $alias";
            $sub_query->addSelect(DB::raw($select));
            $select = "SUM(product_form_purchase_item_table.qty_success) as $aliassucess";
            $sub_query->addSelect(DB::raw($select));
            $sub_queries[] = $sub_query;
        }

        if($quicksearch){
            foreach($sub_queries as $key => $sub_query){
                $sub_queries[$key] =  $sub_query->where(function($query) use ($quicksearch){
                    $query->where('main_table.sku', "LIKE", "%$quicksearch%")->orWhere('main_table.name',"LIKE","%$quicksearch%");
                });
            }
            $list->where(function($query) use ($quicksearch){
                $query->where('main_table.sku', "LIKE", "%$quicksearch%")->orWhere('main_table.name',"LIKE","%$quicksearch%");
            });
        }
        foreach($attribute_properties as $attribute){
            $alias = $attribute['attribute_code'].'_table_value';
            $table = $attribute['attribute_table'];
            $attribute_select_value = $alias.'.value as '.$attribute['attribute_code'];
            foreach($sub_queries as$key => $sub_query){
                $sub_queries[$key] =  $sub_query->leftJoin($table.' as '. $alias,function($join) use ($attribute,$alias){
                            $join->on('main_table.id','=',"$alias.entity_id");
                            $join->where("$alias.attribute_id",'=',  $attribute['id']);
                        });
            }
            $list->leftJoin($table.' as '. $alias,function($join) use ($attribute,$alias){
                            $join->on('main_table.id','=',"$alias.entity_id");
                            $join->where("$alias.attribute_id",'=',  $attribute['id']);
                        })->addSelect($attribute_select_value);;

        }
        foreach($attribute_filter as $attr_code => $filter){

            if(in_array($attr_code,$this->base_attribute)){
                if($filter){
                    if($attr_code == 'type_product'){

                        $list->whereIn($attr_code,$filter);
                    }
                    elseif(in_array($attr_code, ['base_price','sale_price','weight'])){
                       if($filter['from']){

                            $list->where($attr_code,'>=',$filter['from'] );
                        }
                        if($filter['to']){
                            $list->where($attr_code,'<=',$filter['to'] );
                        }
                    }else{
                        $list->where($attr_code, "LIKE", "%$filter%");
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
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->where($alias.'.value','>=',$filter['from'] );
                        }
                        $list->where($alias.'.value','>=',$filter['from'] );
                    }
                    if($filter['to']){
                        $alias = $attribute['attribute_code'].'_table_value';
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->where($alias.'.value','<=',$filter['to'] );
                        }
                        $list->where($alias.'.value','<=',$filter['to'] );
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'select'){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->whereIn($alias.'.value',$filter);
                        }
                        $list->whereIn($alias.'.value',$filter);
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'multiselect'){

                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $fill = implode('|', $filter);
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->whereRaw('CONCAT(",", '.$alias.'.value, ",") REGEXP ",('.$fill.'),"');
                        }
                        $list->whereRaw('CONCAT(",", '.$alias.'.value, ",") REGEXP ",('.$fill.'),"');
                    }

                }

                if(in_array($attribute_properties[$attr_code]['attribute_type'],['text','text_area'])){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        foreach($sub_queries as $key => $sub_query){
                            $sub_queries[$key] =  $sub_query->where($alias.'.value', "LIKE", "%$filter%");
                        }
                        $list->where($alias.'.value', "LIKE", "%$filter%");
                    }
                }
            }
        }

        foreach($sub_queries as $key => $sub_q){
            $type_f = $type_forms[$key];

            $alias = 'total_'.$type_f['name_prefix'];
            $aliassucess = 'total_'.$type_f['name_prefix'].'_success';
            $sub_q->groupBy('main_table.sku');
            $list->leftJoinSub($sub_q, 'inventory_count_'.$key, function ($join) use ($key) {
                    $join->on('inventory_count_'.$key.'.sku', '=', 'main_table.sku');

            });
            $select = "inventory_count_$key.$alias as $alias";
            $list->addSelect(DB::raw($select));
            $select = "inventory_count_$key.$aliassucess as $aliassucess";
            $list->addSelect(DB::raw($select));
        }

        $select = "(COALESCE(inventory_count_0.total_input_success,0)  - COALESCE(inventory_count_1.total_output_success,0) + COALESCE(inventory_count_2.total_return_success,0) - COALESCE(inventory_count_3.total_fail_success,0) + COALESCE(inventory_count_4.total_fig_success,0)  ) as col_calc";
        $list->addSelect(DB::raw($select));
        if(!count($orderBy)){
            $orderBy = ['id'];
        }
        if(!count($orderByDir)){
            $orderByDir = [0];
        }

        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                if(in_array($ord, $this->base_attribute)){
                    $ord = 'main_table.'.$ord;
                }
                $list->orderBy($ord,$ordir);
            }
        }

        $list->groupBy('main_table.sku');


        $count =  count($list->get());
        $list =  $list->orderBy("created_at","DESC")->offset($page)->limit($length)->get();
        $list = json_encode($list);
        $list = json_decode($list,1);

        $data_grid = [

            'items'=> $list,
            'total'=> $count
        ];
        return $data_grid;

    }


    public function saleproductlist(Request $request){
        $datefilter = $request->input('datefilter');
        $start_date = $datefilter['start'];
        $end_date = $datefilter['end'];
        $sku = $datefilter['sku'];
         if(!$start_date || !$end_date || !$sku){
            return [

            ];
        }
        $period = new \DatePeriod(
                 new  \DateTime($start_date),
                 new \DateInterval('P1D'),
                 new \DateTime($end_date)
            );
        $date_data =[];
        foreach ($period as $key => $value) {
            $date_data[] = [
                'value_start'=> $value->format('Y-m-d 00:00:00'),
                'value_end'=> $value->format('Y-m-d 23:59:59'),
                'key'=>  $value->format('d-m-Y')
            ];
        }
        $date_data[] = [
                'value_start'=>  date('Y-m-d 00:00:00',strtotime($end_date)),
                'value_end'=>date('Y-m-d 23:59:59',strtotime($end_date)),
                'key'=> date('d-m-Y',strtotime($end_date))
        ];

        rsort($date_data);


        $result  = [];
        $return_query = DB::table($this->prefix.'order_item as order_item_table')->select('order_item_table.parent_sku as sku')
                            ->join($this->prefix.'order as order_table','order_item_table.order_id','=','order_table.id')->where('order_item_table.parent_sku',$sku)->where('order_table.is_deleted',0)->where('order_table.is_send_tracking',1);
        $returnstatus = '('.Order::ORDER_STATUS_CANCELED.','.Order::ORDER_STATUS_RETURNCOMPLETE.','.Order::ORDER_STATUS_RETURN.')';

        $select = "SUM(CASE WHEN order_table.order_status  IN $returnstatus THEN order_item_table.qty ELSE 0 END  ) as return_total ";
        $return_query->addSelect(DB::raw($select));

        $cancelstatus = Order::ORDER_STATUS_CANCELED;
        $select = "SUM(CASE WHEN order_table.order_status  =  $cancelstatus THEN order_item_table.qty ELSE 0 END  ) as cancel_total ";
        $return_query->addSelect(DB::raw($select));
         // Huỷ thanh cong

        $select = "COALESCE(SUM( order_item_table.qty ),0) as sale_total ";
        $return_query->addSelect(DB::raw($select));
        $return_query->groupBy('order_item_table.parent_sku');

        $returns = $return_query->first();
        $return_percent = 0;
        if($returns){
            $return_percent = $returns->sale_total  > 0 ? ($returns->return_total + $returns->cancel_total )/$returns->sale_total*100 : 0;

        }
        $return_percent = number_format($return_percent,2);




        foreach($date_data as $date){

            $list = DB::table($this->prefix.'product as main_table')->select(['main_table.parent_sku as sku','main_table.sale_price as  sale_price','main_table.base_price as base_price'])->where('main_table.parent_sku',$sku);

            $sub_query_sale = DB::table($this->prefix.'order_item as order_item_table')->select('order_item_table.parent_sku as sku')
                            ->join($this->prefix.'order as order_table','order_item_table.order_id','=','order_table.id')->where('order_item_table.parent_sku',$sku)
                            ->where('order_table.order_date','>=',$date['value_start'])
                            ->where('order_table.order_date','<=',$date['value_end'])->where('order_table.is_deleted',0);


            $select = "COALESCE(SUM(order_item_table.qty),0) as qty_total ";
            $sub_query_sale->addSelect(DB::raw($select));
            $select = "COALESCE(SUM( order_item_table.qty * order_item_table.base_price),0) as base_price_total ";
            $sub_query_sale->addSelect(DB::raw($select));
            $select = "COALESCE(SUM( order_item_table.final_price * order_item_table.qty),0) as sale_total ";
            $sub_query_sale->addSelect(DB::raw($select));
            $select = "COALESCE(SUM( order_item_table.shipping_price * order_item_table.qty),0) as shipping_fee ";
            $sub_query_sale->addSelect(DB::raw($select));
            $sub_query_sale->groupBy('order_item_table.parent_sku');

            $list->leftJoinSub($sub_query_sale, 'data_sale_table', function ($join) {
                $join->on('main_table.parent_sku', '=', 'data_sale_table.sku');
            });
            $list->addSelect(['data_sale_table.qty_total','data_sale_table.base_price_total','data_sale_table.sale_total','data_sale_table.shipping_fee']);



            $sub_join_budget = DB::table($this->prefix.'ads_camp_data as main_table')
                                ->select('main_table.*')->leftJoin($this->prefix.'budget_ads_data as data_budget_table','main_table.id_camp','=','data_budget_table.id_camp')->where('main_table.sku',$sku)->where('data_budget_table.date','>=',$date['value_start'])->where('data_budget_table.date','<=',$date['value_end']);

             $select = "COALESCE(SUM(data_budget_table.budget),0) as budget ";
            $sub_join_budget->addSelect(DB::raw($select))->groupBy('main_table.sku');
            $list->leftJoinSub($sub_join_budget, 'data_budget_table', function ($join) {
                $join->on('main_table.parent_sku', '=', 'data_budget_table.sku');
            });
            $select = "data_budget_table.budget as budget_total ";
            $list->addSelect(DB::raw($select));
            $list->addSelect(DB::raw('"'.$date['key'].'" as date'));
            $list->groupBy('main_table.parent_sku');
            $dt = $list->first();

            $dt->return_percent = $return_percent;
            $dt->sale_all_total = $returns && $returns->sale_total ? $returns->sale_total  : 0;
            $dt->return_all_total = $returns && $returns->return_total ? $returns->return_total : 0;
            $dt->cancel_all_total = $returns && $returns->cancel_total ? $returns->cancel_total : 0;
            $result[] = $dt;
        }



        return $result;
    }
    public function inventorylist(Request $request){
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy',['sku']); //Index

        $orderByDir = $request->input('sortDesc', [0]);
        $quicksearch = $request->input('search');
        $page = $request->input('page',1);
        $page = $page - 1;


        $list = DB::table($this->prefix.'product as main_table')
                            ->select('main_table.*')
                            ->leftJoin($this->prefix.'order_item as order_item_table','main_table.sku','=','order_item_table.sku')
                            ->join($this->prefix.'order as order_table','order_item_table.order_id','=','order_table.id')->where('order_table.is_deleted',0) ;

        $attribute_filter = $request->input('filter_apply');
        $attribute_properties = $this->getAttributeAllowEdit();
        $sub_query_inventory = DB::table($this->prefix.'product as main_table')
                            ->leftJoin($this->prefix.'product_form_purchase_item  as product_form_purchase_item_table','product_form_purchase_item_table.sku','=','main_table.sku')
                            ->join($this->prefix.'product_form_purchase as product_form_purchase_table','product_form_purchase_item_table.purchase_id','=','product_form_purchase_table.id');
         // Tổng đặt

        $select = "SUM(CASE WHEN product_form_purchase_table.type = 1 AND product_form_purchase_item_table.status !=5  THEN product_form_purchase_item_table.qty ELSE 0 END  ) as total_input ";
        $sub_query_inventory->addSelect(DB::raw($select));


        // Tổng đặt thành công

        $select = "SUM(CASE WHEN product_form_purchase_table.type = 1 AND product_form_purchase_item_table.status !=5  THEN product_form_purchase_item_table.qty_success ELSE 0 END  ) as total_input_success ";
        $sub_query_inventory->addSelect(DB::raw($select));
        // Tổng hỏng
        $select = "SUM(CASE WHEN product_form_purchase_table.type = 4 AND product_form_purchase_item_table.status !=5  THEN product_form_purchase_item_table.qty_success ELSE 0 END  ) as total_fail ";
        $sub_query_inventory->addSelect(DB::raw($select));


        if(!$request->input('show_child')){
            $sub_query_inventory->addSelect('main_table.parent_sku as sku');
            $sub_query_inventory->groupBy('main_table.parent_sku');
        }else{
            $sub_query_inventory->addSelect('main_table.sku as sku');
            $sub_query_inventory->groupBy('main_table.sku');
        }
        $list->leftJoinSub($sub_query_inventory, 'inventory_count', function ($join) use ($request) {

                $join->on('inventory_count.sku', '=', 'main_table.sku');


        });
        $list->addSelect(['total_input','total_input_success','total_fail']);
        if(!$request->input('show_child')){
            $list->addSelect('main_table.parent_sku as sku');
        }else{
            $list->addSelect('main_table.sku as sku');
            $list->addSelect('main_table.parent_sku as parent_sku');
            $list->where('main_table.type_product','!=',1);
        }
        // total sale
        $select = "COALESCE(SUM(order_item_table.qty),0) as total_sale ";
        $list->addSelect(DB::raw($select));

        // Huỷ
        $cancelstatus = '('.Order::ORDER_STATUS_CANCELED.')';
        $select = "SUM(CASE WHEN order_table.order_status  IN $cancelstatus THEN order_item_table.qty ELSE 0 END  ) as total_cancel ";
        $list->addSelect(DB::raw($select));

         // Huỷ thanh cong
        $returnstatus = '('.Order::ORDER_STATUS_RETURNCOMPLETE.')';
        $select = "SUM(CASE WHEN order_table.order_status  IN $returnstatus THEN order_item_table.qty ELSE 0 END  ) as total_return_success ";
        $list->addSelect(DB::raw($select));
        // Hoàn
        $returnstatusss = '('.Order::ORDER_STATUS_RETURN.')';
        $select = "SUM(CASE WHEN order_table.order_status  IN $returnstatusss THEN order_item_table.qty ELSE 0 END  ) as total_return ";
        $list->addSelect(DB::raw($select));




        $retstt = '('.Order::ORDER_STATUS_CANCELED.','.Order::ORDER_STATUS_RETURN.','.Order::ORDER_STATUS_RETURNCOMPLETE.')';
        // Tổng hiện tại
         $select = "(inventory_count.total_input  - COALESCE(SUM(order_item_table.qty),0)  + SUM(CASE WHEN order_table.order_status  IN $retstt THEN order_item_table.qty ELSE 0 END  ) - inventory_count.total_fail  ) as col_calc";
        $list->addSelect(DB::raw($select));

        if($quicksearch){
            $list->where(function($query) use ($quicksearch){
                $query->where('main_table.sku', "LIKE", "%$quicksearch%")->orWhere('main_table.name',"LIKE","%$quicksearch%");
            });
        }
        foreach($attribute_properties as $attribute){
            $alias = $attribute['attribute_code'].'_table_value';
            $table = $attribute['attribute_table'];
            $attribute_select_value = $alias.'.value as '.$attribute['attribute_code'];
            $list->leftJoin($table.' as '. $alias,function($join) use ($attribute,$alias){
                            $join->on('main_table.id','=',"$alias.entity_id");
                            $join->where("$alias.attribute_id",'=',  $attribute['id']);
                        })->addSelect($attribute_select_value);

        }
        foreach($attribute_filter as $attr_code => $filter){

            if(in_array($attr_code,$this->base_attribute)){
                if($filter){
                    if($attr_code == 'type_product'){
                        $list->whereIn($attr_code,$filter);
                    }
                    elseif(in_array($attr_code, ['base_price','sale_price','weight'])){
                       if($filter['from']){

                            $list->where($attr_code,'>=',$filter['from'] );
                        }
                        if($filter['to']){
                            $list->where($attr_code,'<=',$filter['to'] );
                        }
                    }else{
                        $list->where($attr_code, "LIKE", "%$filter%");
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
                        $list->where($alias.'.value','>=',$filter['from'] );
                    }
                    if($filter['to']){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $list->where($alias.'.value','<=',$filter['to'] );
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'select'){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $list->whereIn($alias.'.value',$filter);
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'multiselect'){

                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $fill = implode('|', $filter);
                        $list->whereRaw('CONCAT(",", '.$alias.'.value, ",") REGEXP ",('.$fill.'),"');
                    }

                }

                if(in_array($attribute_properties[$attr_code]['attribute_type'],['text','text_area'])){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $list->where($alias.'.value', "LIKE", "%$filter%");
                    }
                }
            }
        }

        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                if(in_array($ord, $this->base_attribute)){
                    $ord = 'main_table.'.$ord;
                }
                $list->orderBy($ord,$ordir);
            }
        }
       if(!$request->input('show_child')){
            $list->groupBy('main_table.parent_sku');
        }else{
            $list->groupBy('main_table.sku');
        }

        $count =  count($list->get());
        $list =  $list->orderBy("created_at","DESC")->offset($page)->limit($length)->get();
        $list = json_encode($list);
        $list = json_decode($list,1);

        $data_grid = [

            'items'=> $list,
            'total'=> $count
        ];
        return $this->addChildData($data_grid);

    }
    public function inventorylisttest(Request $request){

        $datefilter = $request->input('datefilter');
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy','created_date'); //Index
        $orderByDir = $request->input('sortDesc', [0]);
        $quicksearch = $request->input('search');
        $page = $request->input('page');


        $list = DB::table($this->prefix.'product as main_table')

                                ->leftJoin($this->prefix.'order_item as order_item_table','main_table.sku','=','order_item_table.sku')
                                ->join($this->prefix.'order as order_table','order_item_table.order_id','=','order_table.id')->where('order_table.is_deleted',0)
                                ->leftJoin($this->prefix.'product_form_purchase_item  as product_form_purchase_item_table','product_form_purchase_item_table.sku','=','main_table.sku')
                                ->leftJoin($this->prefix.'product_form_purchase as product_form_purchase_table','product_form_purchase_item_table.purchase_id','=','product_form_purchase_table.id');
        if(!$datefilter['show_child']){
            $list->addSelect('main_table.parent_sku as sku');
        }else{
            $list->addSelect('main_table.sku as sku');
            $list->addSelect('main_table.parent_sku as parent_sku');
            $list->where('main_table.type_product','!=',1);
        }
        // total sale
        $select = "COALESCE(SUM(order_item_table.qty),0) as total_sale ";
        $list->addSelect(DB::raw($select));

        // Huỷ
        $returnstatus = '('.Order::ORDER_STATUS_CANCELED.')';
        $select = "SUM(CASE WHEN order_table.order_status  IN $returnstatus THEN order_item_table.qty ELSE 0 END  ) as total_cancel ";
        $list->addSelect(DB::raw($select));
        // Hoàn
        $returnstatus = '('.Order::ORDER_STATUS_RETURNCOMPLETE.','.Order::ORDER_STATUS_RETURN.')';
        $select = "SUM(CASE WHEN order_table.order_status  IN $returnstatus THEN order_item_table.qty ELSE 0 END  ) as total_return ";
        $list->addSelect(DB::raw($select));

        // Tổng đặt

        $select = "SUM(CASE WHEN product_form_purchase_table.type = 1 AND product_form_purchase_item_table.status !=5  THEN product_form_purchase_item_table.qty ELSE 0 END  ) as total_input ";
        $list->addSelect(DB::raw($select));


        // Tổng đặt thành công

        $select = "SUM(CASE WHEN product_form_purchase_table.type = 1 AND product_form_purchase_item_table.status !=5  THEN product_form_purchase_item_table.qty_success ELSE 0 END  ) as total_input_success ";
        $list->addSelect(DB::raw($select));

        if($quicksearch){
            $list->where(function($query) use ($quicksearch){
                $query->where('main_table.sku', "LIKE", "%$quicksearch%");
            });
        }


        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $list->orderBy($ord,$ordir);
            }
        }
        if(!$request->input('show_child')){
            $list->groupBy('main_table.parent_sku');
        }else{
            $list->groupBy('main_table.sku');
        }

        $count =  count($list->get());
        $list =  $list->orderBy("created_at","DESC")->offset($page)->limit($length)->get();


        return [

            'items'=> $list,
            'total'=> $count
        ];

    }
    public function salelist(Request $request){

        $datefilter = $request->input('datefilter');
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy','created_date'); //Index
        $orderByDir = $request->input('sortDesc', [0]);
        $quicksearch = $request->input('search');
        $page = $request->input('page');
        $attribute_filter = $request->input('filter_apply');

        $list = DB::table($this->prefix.'order_item as main_table')

                                ->join($this->prefix.'order as order_table','main_table.order_id','=','order_table.id')->where('order_table.is_deleted',0);
        if(!$datefilter['show_child']){
            $list->addSelect('main_table.parent_sku as sku');
        }else{
            $list->addSelect('main_table.sku as sku');
            $list->addSelect('main_table.parent_sku as parent_sku');
        }
        $start_date = $datefilter['start'];
        $end_date = $datefilter['end'];
        if(!$start_date || !$end_date){
            return [

            ];
        }
        $list->where('order_table.order_date','>=',date('Y-m-d 00:00:00',strtotime($start_date)));
        $list->where('order_table.order_date','<=',date('Y-m-d 23:59:59',strtotime($end_date)));
        $attribute_properties = $this->getAttributeOrderAllowEdit();
        foreach($attribute_properties as $attribute){
            $alias = $attribute['attribute_code'].'_table_value';
            $table = $attribute['attribute_table'];
            $attribute_select_value = $alias.'.value as '.$attribute['attribute_code'];
            $list->leftJoin($table.' as '. $alias,function($join) use ($attribute,$alias){
                            $join->on('order_table.id','=',"$alias.entity_id");
                            $join->where("$alias.attribute_id",'=',  $attribute['id']);
                        })->addSelect($attribute_select_value);

        }
        $filter_status_value = [];
        $filter_order_status = false;
        $filter_cod_check = false;
        $filter_cod_check_value = [];
        foreach($attribute_filter as $attr_code => $filter){

            if(in_array($attr_code,$this->base_attribute_order)){
                $attr_code_filter = 'order_table.'.$attr_code;
                if($filter){

                    if($attr_code == 'order_status'){
                        $filter_order_status = true;
                        $filter_status_value = $filter;

                    }elseif($attr_code == 'cod_checked'){
                        $filter_cod_check = true;
                        $filter_cod_check_value = $filter;
                    }
                    elseif(in_array($attr_code, ['order_date','order_grand_total','order_sub_total','order_shipping','order_discount','shipping_real','tracking_created','pick_money','pick_date','deliver_date','cod_received'])){
                       if($filter['from']){

                            $list->where($attr_code_filter,'>=',$filter['from'] );
                        }
                        if($filter['to']){
                            if(in_array($attr_code,['order_date','pick_date','tracking_created'])){
                                $filter['to'] .= ' 23:59:59';
                            }
                            $list->where($attr_code_filter,'<=',$filter['to'] );
                        }
                    }else{
                        if(is_array($filter)){
                            $list->whereIn($attr_code_filter,$filter);
                        }else{
                            $list->where($attr_code_filter, "LIKE", "%$filter%");
                        }

                    }
                }

                continue;
            }
             $attribute = $attribute_properties[$attr_code];
            if(in_array($attr_code, array_keys($attribute_properties))){

                if($attribute_properties[$attr_code]['attribute_type'] == 'date'){
                    if($filter['from']){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $list->where($alias.'.value','>=',$filter['from'] );
                    }
                    if($filter['to']){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $list->where($alias.'.value','<=',$filter['to'] );
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'select'){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $list->whereIn($alias.'.value',$filter);
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'multiselect'){

                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $fill = implode('|', $filter);
                        $list->whereRaw('CONCAT(",", '.$alias.'.value, ",") REGEXP ",('.$fill.'),"');
                    }

                }

                if(in_array($attribute_properties[$attr_code]['attribute_type'],['text','text_area','link'])){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $list->where($alias.'.value', "LIKE", "%$filter%");
                    }
                }
            }
        }

       $list->where('order_table.order_status','!=',Order::ORDER_STATUS_CANCELED);
        $period = new \DatePeriod(
                 new  \DateTime($start_date),
                 new \DateInterval('P1D'),
                 new \DateTime($end_date)
            );
        $date_data =[];
        foreach ($period as $key => $value) {
            $date_data[] = [
                'value_start'=> $value->format('Y-m-d 00:00:00'),
                'value_end'=> $value->format('Y-m-d 23:59:59'),
                'key'=> 'day'. $value->format('dm')
            ];
        }
        $date_data[] = [
                'value_start'=>  date('Y-m-d 00:00:00',strtotime($end_date)),
                'value_end'=>date('Y-m-d 23:59:59',strtotime($end_date)),
                'key'=> 'day'.date('dm',strtotime($end_date))
        ];
        foreach($date_data as $date){
            $select = 'SUM(CASE WHEN order_table.order_date >= "'. $date['value_start'].'" AND order_table.order_date <= "'. $date['value_end'].'" THEN main_table.qty ELSE 0 END  ) as '.$date['key'];
            $list->addSelect(DB::raw($select));
            $select = 'SUM(CASE WHEN order_table.order_date >= "'. $date['value_start'].'" AND order_table.order_date <= "'. $date['value_end'].'" THEN main_table.qty * main_table.base_price ELSE 0 END  ) as '.$date['key'] . '_m';
            $list->addSelect(DB::raw($select));
            $select = 'SUM(CASE WHEN order_table.order_date >= "'. $date['value_start'].'" AND order_table.order_date <= "'. $date['value_end'].'" THEN main_table.qty * main_table.final_price  ELSE 0 END  ) as '.$date['key'] . '_sales_m';
            $list->addSelect(DB::raw($select));
        }
        $list->addSelect(DB::raw('SUM(main_table.qty) as total'));
        $list->addSelect(DB::raw('SUM(main_table.qty * main_table.base_price) as total_m'));
        $list->addSelect(DB::raw('SUM(main_table.qty * main_table.final_price) as total_sales_m'));
        if($quicksearch){
            $list->where(function($query) use ($quicksearch){
                $query->where('main_table.parent_sku', "LIKE", "%$quicksearch%");
            });
        }
        if($filter_order_status){
            $list->whereIn('order_table.order_status',$filter_status_value);
        }

        if($filter_cod_check){
            $list->whereIn('order_table.cod_checked',$filter_cod_check_value);
        }

        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $list->orderBy($ord,$ordir);
            }
        }
        if(!$datefilter['show_child']){
            $list->groupBy('main_table.parent_sku');
        }else{
            $list->groupBy('main_table.sku');
        } 
       $list =  $list->get();

        return $list;

    }
}

