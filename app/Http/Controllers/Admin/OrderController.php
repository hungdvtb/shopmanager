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
use App\Model\Product;
use App\Model\Log;
use Carbon\Carbon;
use Excel;
use App\Imports\DataImportFactory;
use Illuminate\Support\Facades\Storage;
use App\Model\ImportData;
use Illuminate\Support\Facades\Http;

use App\Model\AccountSetting;
class OrderController extends Controller
{

    protected $base_attribute = ['order_code','order_status','customer_name','customer_address','customer_phone','order_date','tracking_number','order_grand_total','order_sub_total','order_shipping','order_discount','shipping_real','tracking_note','tracking_status_text','tracking_created','pick_money','pick_date','deliver_date','user_note','tracking_type','cod_checked','cod_received','user_id','form_purchase_id','is_created_form_purchase'];

    protected $validate_import_header = [
        'ma_don_hang'=> "Mã đơn hàng",
        'san_pham'=> "Sản phẩm",
        'dien_thoai'=>"Điện thoại",
        'dia_chi_giao_hang'=> "Địa chỉ giao hàng"

    ];
    public function index(){

    	$account_setting = $this->getAccountSetting();
        $inventory_setting = $this->getSetting();

        $account_setting = $account_setting + $inventory_setting;
        return view('admin.order.list')->with(compact('account_setting'));
    }


    protected $validate_import_cod_header = [
        'ghtk'=> [
            'ma_don_hang'=> 'Mã đơn hàng',
            'tien_cod'=> 'Tiền Cod',
            'phi_chuyen_hoan'=> 'Phí chuyển hoàn',
            'phi_giao_hang'=> 'Phí giao hàng'
        ],

    ];

    protected $validate_import_tracking_header = [
        'ma_don_hang'=> 'Mã đơn hàng',
        'tien_cod'=> 'Tiền Cod',
        'ma_rieng'=> 'Mã riêng',
        'phi_ship'=> 'Phí ship',


    ];

    public function createLogOrder($order_id,$description){
        $user_id  = auth()->user()->id;
        $type = 'order';
        $log = Log::create(['object_id'=>$order_id,'type'=>$type,'user_id'=>$user_id,'description'=>$description]);
        return $log;
    }
    public function updatepriceorderitem(Request $request){
        $data = $request->input('data');
        $dataUpdate = $data['data_price'];
        foreach($dataUpdate as $dt){
            $sku = $dt['sku'];
            $price = $dt['product_base_price'];
            $select =  DB::table($this->prefix.'order_item as item_table')->select(['item_table.*','product_table.base_price as product_base_price'])->join( $this->prefix.'order  as order_table','order_table.id','=','item_table.order_id')->where('item_table.sku','=',$sku);
            if ($data['start_date']) {

            $select->where('order_table.order_date', '>=', $data['start_date'] . ' 00:00:00');
            }
            if ($data['end_date']) {

                $select->where('order_table.order_date', '<=', $data['end_date'] . ' 23:59:59');
            }
            $select->update(['item_table.base_price'=> $price]);
        }
        return [];
    }

    public function listitemupdate(Request $request){
         $filter = $request->input('data');
        
         $select = DB::table($this->prefix.'order_item as item_table')->select(['item_table.*','product_table.base_price as product_base_price'])->join( $this->prefix.'order  as order_table','order_table.id','=','item_table.order_id')->leftJoin($this->prefix.'product  as product_table','product_table.sku','=','item_table.sku')->groupBy('item_table.sku');
        if ($filter['start_date']) {

            $select->where('order_table.order_date', '>=', $filter['start_date'] . ' 00:00:00');
        }
        if ($filter['end_date']) {

            $select->where('order_table.order_date', '<=', $filter['end_date'] . ' 23:59:59');
        }
        return $select->get();
    }

    public function settracking(Request $request){
        $data = $request->input('item_data');


        $order = Order::find($data['id']);

        if($order){
            $order->update([ 'order_status'=> Order::ORDER_STATUS_TRACKING_PROCESSING,'is_send_tracking'=>1,'tracking_number'=>$data['tracking_number'],'tracking_type'=> $data['trans_id'],'pick_money'=>$data['pick_money'],'tracking_created'=>$this->getCurrentTime()]);
            $log_des = 'Gửi vận đơn với mã vận đơn '.$data['tracking_number'];
            $this->createLogOrder($order->id,$log_des);
            return [
                'error'=> false,
                'message'=> 'Cài đặt vận đơn thành công',
            ];
        }else{
            return [
                'error'=> true,
                'message'=> 'Không tìm thấy đơn hàng',
            ];
        }
    }

    public function importdata(Request $request){
        if($request->file('file')){
            $type = $request->input('type','default');

            if($type == 'default'){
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
                        'message'=> $message,
                        'result'=>[
                            'message'=> $message,
                            'items'=> []
                        ],
                        'all_item_missing'=>[]
                    ];
                }
                $result = [
                        'error'=> true,
                        'message'=> 'Tải đơn hàng lên thành công',
                        'result'=>[
                            'message'=> 'Tải đơn hàng lên thành công',
                            'items'=> []
                        ],
                        'all_item_missing'=>[]
                    ];

                $error = false;
                $all_order_exist = [];

                foreach(Order::all() as $order){
                    $all_order_exist[$order->order_code] = $order;
                }

                $data_orders = [];
                $data_items = [];
                $data_attribute = [];
                $date = Carbon::now('Asia/Ho_Chi_Minh');
                $today = $date->toDateTimeString();
                $order_code =  $date->timestamp;
                $order_status_options_setting =   AccountSetting::wherePath('order_status_options')->first();
                $order_status_options = json_decode($order_status_options_setting->value,true);
                $status_options = [];
                $order_product = [];
                $all_product = $this->getDataProduct();
                $item_error_miss = [];
                foreach($order_status_options as $opt){
                    $status_options[$opt['label']] = $opt;
                }

                $all_item_missing = [];
                foreach($datas as $key=> $data){
                    if(!$data['khach_hang'] ||!$data['dia_chi_giao_hang'] ){
                        continue;
                    }




                    $order = [];
                    $order['order_code'] = isset($data['ma_don_hang']) && $data['ma_don_hang'] ? $data['ma_don_hang'] : 'HN'. ($order_code + $key);
                    if(isset($all_order_exist[$order['order_code']])){
                        continue;
                    }
                    $order['order_status'] = isset($data['tinh_trang']) && $data['tinh_trang'] && isset($status_options[$data['tinh_trang']]) ? $status_options[$data['tinh_trang']]['value'] : 1;
                    $order['customer_name'] = isset($data['khach_hang']) && $data['khach_hang'] ? $data['khach_hang'] :'';
                    $order['customer_address'] = isset($data['dia_chi_giao_hang']) && $data['dia_chi_giao_hang'] ? $data['dia_chi_giao_hang'] :'';
                    $order['customer_phone'] = isset($data['dien_thoai']) && $data['dien_thoai'] ? $data['dien_thoai'] :'';
                    $order['order_grand_total'] = isset($data['tong_tien']) && $data['tong_tien'] ? $data['tong_tien'] : 0;
                    $order['order_date'] = isset($data['ngay_tao_don']) && $data['ngay_tao_don'] ? $data['ngay_tao_don'] : $today;
                    $order['district'] = isset($data['tinh_thanh']) && $data['tinh_thanh'] ? $data['tinh_thanh'] :'';
                    $order['province'] = isset($data['huyen']) && $data['huyen'] ? $data['huyen'] :'';
                    $order['is_send_tracking'] = isset($data['da_gui_van_don']) && $data['da_gui_van_don'] ? $data['da_gui_van_don'] : 0;
                    $order['tracking_number'] = isset($data['ma_van_don']) && $data['ma_van_don'] ? $data['ma_van_don'] :'';
                    $order['pick_money'] = isset($data['cod']) && $data['cod'] ? $data['cod'] :'';
                    $order['pick_date'] = isset($data['ngay_gui_van_don']) && $data['ngay_gui_van_don'] ? $data['ngay_gui_van_don'] :'';
                    $order['cod_checked'] = isset($data['da_doi_soat']) && $data['cod_checked'] ? $data['cod_checked'] :0;
                    $order['cod_received'] = isset($data['tien_doi_soat']) && $data['tien_doi_soat'] ? $data['tien_doi_soat'] :'';
                    $order['cod_missing'] = $order['cod_received'] ?  $order['pick_money'] - $order['cod_received'] : 0;
                    $order['order_shipping'] = isset($data['phi_van_chuyen']) && $data['phi_van_chuyen'] ? $data['phi_van_chuyen'] : 0;
                    $order['order_discount'] = isset($data['gia_dieu_chinh']) && $data['gia_dieu_chinh'] ? $data['gia_dieu_chinh'] : 0;

                    $order['order_sub_total']  =  $order['order_grand_total'] - $order['order_shipping'] - $order['order_discount'];
                    $data_attribute = $this->renderDataAttribute($data_attribute,$data,$order);


                    $data_product = isset($data['san_pham']) ? $data['san_pham'] : '';
                    $order_product[$order['order_code']] = [];
                    $total_qty = 0;
                    $order_sub_total = 0;
                    $item_missing = [];
                    $order['order_item'] = $data_product;
                    foreach (explode(',', $data_product) as $sku) {
                        if(!$sku){
                            $error = true;
                            $item_missing[] = $sku;
                            continue;
                        }
                        $exl = explode(')', $sku);

                        $sku  = $exl[1];
                        $qty = str_replace('(', '', $exl[0]);
                        $total_qty += $qty;

                        $product = isset($all_product[$sku]) ? $all_product[$sku] : null;
                        if(!$product){
                            $error = true;
                            $item_missing[] = $sku;
                            continue;
                        }
                        $order_sub_total  += $product ? $product->sale_price * $qty : 0;
                        $data_order_items = [
                            'order_id'=> '',
                            'product_id'=> $product ? $product->id: 0,
                            'parent_id'=> $product ? $product->parent_id : 0,
                            'sku'=> $sku,
                            'parent_sku' => $product? $product->parent_sku : '',
                            'name'=> $product ? $product->name : '',
                            'qty'=> $qty,
                            'weight'=> $product ? $product->weight : 0,
                            'base_price' => $product ? $product->base_price : 0,
                            'sale_price'=> $product ? $product->sale_price: 0,
                            'shipping_price'=> 0,
                            'final_price'=> 0,
                            'sub_total'=> $product ? $qty * $product->sale_price : 0,
                        ];
                        $order_product[$order['order_code']][]  = $data_order_items;
                    }
                    if(count($item_missing)){
                        $item_error_miss[] = [
                            'order_code' =>$order['order_code'],
                            'message'=> 'Đơn ko có mã sản phẩm hoặc sản phẩm không tồn tại: '.implode(',', $item_missing)

                        ];
                        $all_item_missing = array_merge($all_item_missing,$item_missing);
                        continue;
                    }
 

                    $money_final_change =$total_qty ?  ($order['order_sub_total'] - $order_sub_total)/$total_qty : 0;

                    $shipping_fee_product = $total_qty ?  $order['order_shipping']/ $total_qty : 0;
                    $discount_product = $total_qty ?  $order['order_discount']/ $total_qty : 0;
                    foreach($order_product[$order['order_code']] as $key => $order_item){
                        $order_item['shipping_price'] = $shipping_fee_product;
                        $order_item['discount_price'] = $discount_product;
                        $order_item['sale_price'] += $money_final_change;
                        $order_item['sub_total'] = $order_item['qty'] * $order_item['sale_price'];
                        $order_item['final_price'] = $order_item['sale_price'] + $order_item['shipping_price'] - $order_item['discount_price'];
                        $order_product[$order['order_code']][$key] =  $order_item;
                    }
                    $data_orders[$order['order_code']] = $order;

                }


                 if($error){
                    return [
                        'error'=> true,
                        'message'=> 'Sản phẩm  không tồn tại',
                        'result'=>[
                            'message'=> 'Sản phẩm  không tồn tại',
                            'items'=> $item_error_miss
                        ],
                        'all_item_missing'=> array_unique($all_item_missing)
                    ];
                }
                $order_code_insert = array_keys($data_orders);
                $data_orders = array_values($data_orders);
                $length  = count($data_orders);

                $order_imported = [];
                for($i = 0;$i< $length; $i = $i+900 ){
                    $data_insert = array_slice($data_orders, $i,900);
                    Order::insert($data_insert);
                    $order_code_inserted = array_slice($order_code_insert, $i,900);
                    $order_inserted = Order::whereIn('order_code',$order_code_inserted)->get();
                    foreach($order_inserted as $order){
                        $order_imported[$order->order_code]  =$order;
                    }
                }


                $this->insertAttribute($data_attribute,$order_imported);
                $this->insertOrderItem($order_product,$order_imported);
            }

            if($type == 'status'){
                $file = $request->file('file');

                Excel::import(new DataImportFactory(),$file);

                $model_import = new ImportData();

                $datas = DB::table($model_import->getTable())->latest()->first();
                $id_import = $datas->id;
                $datas =  json_decode($datas->data,true);
                ImportData::destroy($id_import);
                $header_import = array_keys($datas[0]);
 
                $result = [
                        'error'=> true,
                        'message'=> 'Tải đơn hàng lên thành công',
                        'result'=>[
                            'message'=> 'Tải đơn hàng lên thành công',
                            'items'=> []
                        ],
                        'all_item_missing'=>[]
                    ];

                $error = false;
                  
                $data_orders = [];
                $order_status_options_setting =   AccountSetting::wherePath('order_status_options')->first();
                $order_status_options = json_decode($order_status_options_setting->value,true);
                $status_options = []; 
                  
                foreach($order_status_options as $opt){
                    $status_options[$opt['label']] = $opt;
                } 
                $data_group_order = [];
                foreach($datas as $dt){
                    if(!isset($data_group_order[$dt['ma_don_hang']])){
                        $data_group_order[$dt['ma_don_hang']] = [];
                    }
                    $data_group_order[$dt['ma_don_hang']][] = $dt;
                }

                foreach($data_group_order as $order_code => $order_items){
                    $data = $order_items[0];
                    $order = [];

                    $order['order_code'] = $order_code;
                    $order['order_status'] = isset($data['trang_thai_don_hang']) && $data['trang_thai_don_hang'] && isset($status_options[$data['trang_thai_don_hang']]) ? $status_options[$data['trang_thai_don_hang']]['value'] : 1;
                    $exist_order = Order::where('order_code', '=', $order['order_code'])->where('order_status','!=',7)->update($order);
                }
                return $result;
            }
            if($type == 'shopee'){
                $file = $request->file('file');

                Excel::import(new DataImportFactory(),$file);

                $model_import = new ImportData();

                $datas = DB::table($model_import->getTable())->latest()->first();
                $id_import = $datas->id;
                $datas =  json_decode($datas->data,true);
                ImportData::destroy($id_import);
                $header_import = array_keys($datas[0]);
 
                $result = [
                        'error'=> true,
                        'message'=> 'Tải đơn hàng lên thành công',
                        'result'=>[
                            'message'=> 'Tải đơn hàng lên thành công',
                            'items'=> []
                        ],
                        'all_item_missing'=>[]
                    ];

                $error = false;
                  
                $data_orders = [];
                $data_orders_update = [];
                $data_items = [];
                $data_attribute = [];
                $date = Carbon::now('Asia/Ho_Chi_Minh');
                $today = $date->toDateTimeString();
                $order_code =  $date->timestamp;
                $order_status_options_setting =   AccountSetting::wherePath('order_status_options')->first();
                $order_status_options = json_decode($order_status_options_setting->value,true);
                $status_options = [];
                $order_product = []; 
                $all_product = $this->getDataProduct();
                $item_error_miss = [];
                foreach($order_status_options as $opt){
                    $status_options[$opt['label']] = $opt;
                }

                $all_item_missing = [];
                $data_group_order = [];
                foreach($datas as $dt){
                    if(!isset($data_group_order[$dt['ma_don_hang']])){
                        $data_group_order[$dt['ma_don_hang']] = [];
                    }
                    $data_group_order[$dt['ma_don_hang']][] = $dt;
                }

                foreach($data_group_order as $order_code => $order_items){
                    
                    $order = [
                        'order_code'=>'',
                        'order_status'=>'',
                        'customer_name'=>'',
                        'customer_address'=>'',
                        'customer_phone'=>'',
                        'order_grand_total'=>0,
                        'order_date'=>'',
                        'district'=>'',
                        'province'=>'',
                        'is_send_tracking'=>'',
                        'tracking_number'=>'',
                        'pick_money'=>0,
                        'pick_date'=>'',
                        'cod_checked'=>0,
                        'cod_received'=>0,
                        'cod_missing'=>0,
                        'order_shipping'=>0,
                        'order_discount'=>0,
                        'order_sub_total'=>0 ,
                        'order_status'=>'',
                        'order_item'=> [],


                    ];
                    $itemone = [];
                    $item_missing = []; 
                    $total_qty = 0;
                    $order_sub_total = 0;
                    $order_product[$order_code]  = [];
                    foreach($order_items as $data){
                        $order['order_grand_total'] += isset($data['tong_gia_ban_san_pham']) && $data['tong_gia_ban_san_pham'] ? $data['tong_gia_ban_san_pham'] : 0;
                    } 
                    foreach($order_items as $data){ 
                        $itemone = $itemone ? $itemone : $data;
                        $order['order_code'] = $order_code;
                        
                        $order['order_status'] = isset($data['trang_thai_don_hang']) && $data['trang_thai_don_hang'] && isset($status_options[$data['trang_thai_don_hang']]) ? $status_options[$data['trang_thai_don_hang']]['value'] : 1;
                        $order['customer_name'] = isset($data['ten_nguoi_nhan']) && $data['ten_nguoi_nhan'] ? $data['ten_nguoi_nhan'] :'';
                        $order['customer_address'] = isset($data['dia_chi_nhan_hang']) && $data['dia_chi_nhan_hang'] ? $data['dia_chi_nhan_hang'] :'';
                        $order['customer_phone'] = isset($data['so_dien_thoai']) && $data['so_dien_thoai'] ? $data['so_dien_thoai'] :'';
                   
                        $order['order_grand_total'] += isset($data['duoc_shopee_tro_gia']) && $data['duoc_shopee_tro_gia'] ? $data['duoc_shopee_tro_gia'] : 0;
                        $order['order_date'] = isset($data['ngay_dat_hang']) && $data['ngay_dat_hang'] ? $data['ngay_dat_hang'] : $today;
                        $order['province'] = isset($data['tinhthanh_pho']) && $data['tinhthanh_pho'] ? $data['tinhthanh_pho'] :'';
                        $order['district'] = isset($data['tp_quan_huyen']) && $data['tp_quan_huyen'] ? $data['tp_quan_huyen'] :'';
                        $order['is_send_tracking'] = isset($data['ma_van_don']) && $data['ma_van_don'] ? 1 : 0;
                        $order['tracking_number'] = isset($data['ma_van_don']) && $data['ma_van_don'] ? $data['ma_van_don'] :'';
                        $order['pick_money'] = isset($data['tong_gia_tri_don_hang_vnd']) && $data['tong_gia_tri_don_hang_vnd'] ? $data['tong_gia_tri_don_hang_vnd'] :0;
                        $order['tracking_created'] = isset($data['ngay_gui_hang']) && $data['ngay_gui_hang'] ? $data['ngay_gui_hang'] :'';
                        $order['cod_checked'] = isset($data['thoi_gian_hoan_thanh_don']) && $data['thoi_gian_hoan_thanh_don'] ? 1 :0;
                        $order['cod_received'] = $order['cod_checked'] && isset($data['tong_gia_tri_don_hang_vnd']) && $data['tong_gia_tri_don_hang_vnd'] ? $data['tong_gia_tri_don_hang_vnd'] :'0';
                        $order['cod_missing'] = $order['cod_received'] ?  $order['pick_money'] - $order['cod_received'] : 0;
                        $order['order_shipping'] = 0;
                        $order['order_shipping'] += isset($data['ma_giam_gia_cua_shop']) && $data['ma_giam_gia_cua_shop'] ? $data['ma_giam_gia_cua_shop'] : 0;
                        $order['order_shipping'] += isset($data['phi_dich_vu']) && $data['phi_dich_vu'] ? $data['phi_dich_vu'] : 0;
                 
                        $order['order_shipping'] += isset($data['phi_co_dinh']) && $data['phi_co_dinh'] ? $data['phi_co_dinh'] : 0;
                        $order['order_shipping'] += isset($data['phi_thanh_toan']) && $data['phi_thanh_toan'] ? $data['phi_thanh_toan'] : 0; 
                        $order['order_sub_total']  =  $order['order_grand_total'] - $order['order_shipping'];
                        $sku = isset($data['sku_phan_loai_hang']) && $data['sku_phan_loai_hang'] ? $data['sku_phan_loai_hang'] : $data['sku_san_pham']; 
   
                        if(!$sku){
                            $error = true;
                            $item_missing[] = $sku;
                            continue;
                        }  

                        $product = isset($all_product[$sku]) ? $all_product[$sku] : null;

                        if(!$product){
                            $error = true;
                            $item_missing[] = $sku;

                            continue;
                        } 
                        $qty = isset($data['so_luong']) ? $data['so_luong'] : 0;
                        $order['order_item'][] = '('.$qty.')'.$sku;

                        $data_order_items = [
                            'order_id'=> '',
                            'product_id'=> $product ? $product->id: 0,
                            'parent_id'=> $product ? $product->parent_id : 0,
                            'sku'=> $sku,
                            'parent_sku' => $product? $product->parent_sku : '',
                            'name'=> $product ? $product->name : '',
                            'qty'=> isset($data['so_luong']) ? $data['so_luong'] : 0,
                            'weight'=> $product ? $product->weight : 0,
                            'base_price' => $product ? $product->base_price : 0,
                            'sale_price'=> $product ? $product->sale_price: 0,
                            'shipping_price'=> 0,
                            'final_price'=> 0,
                            'sub_total'=> $product ? $qty * $product->sale_price : 0,
                        ];
                        $order_sub_total  += $product ? $product->sale_price * $qty : 0;
                        $total_qty += $data_order_items['qty'];
                        $order_product[$order['order_code']][]  = $data_order_items;
                        
                        
                    }
                    $order['order_item'] = implode(',', $order['order_item']);
                    if(count($item_missing)){
                            $item_error_miss[] = [
                                'order_code' =>$order['order_code'],
                                'message'=> 'Đơn ko có mã sản phẩm hoặc sản phẩm không tồn tại: '.implode(',', $item_missing)

                            ];
                            $all_item_missing = array_merge($all_item_missing,$item_missing);
                            continue;
                        }
                    $money_final_change =$total_qty ?  ($order['order_sub_total'] - $order_sub_total)/$total_qty : 0;
                    $shipping_fee_product = $total_qty ?  $order['order_shipping']/ $total_qty : 0;
                    $discount_product = $total_qty ?  $order['order_discount']/ $total_qty : 0;
                    foreach($order_product[$order['order_code']] as $key => $order_item){
                        $order_item['shipping_price'] = $shipping_fee_product;
                        $order_item['discount_price'] = $discount_product;
                        $order_item['sale_price'] += $money_final_change;
                        $order_item['sub_total'] = $order_item['qty'] * $order_item['sale_price'];
                        $order_item['final_price'] = $order_item['sale_price'] + $order_item['shipping_price'] - $order_item['discount_price'];
                        $order_product[$order['order_code']][$key] =  $order_item;
                    }

                    $exist_order = Order::where('order_code', '=', $order['order_code'])->first();
                    if($exist_order){ 
                        if($exist_order->order_status == 7){
                            unset($order['order_status']); // check da hoan ko update
                        }
                        $data_orders_update[$exist_order->id] = $order;
                     
                    }else{
                        $data_orders[$order['order_code']] = $order;
                    }
                    
                    $data_attribute = $this->renderDataAttribute($data_attribute,$itemone,$order);  
                } 

                if($error){
                    return [
                        'error'=> true,
                        'message'=> 'Sản phẩm  không tồn tại',
                        'result'=>[
                            'message'=> 'Sản phẩm  không tồn tại',
                            'items'=> $item_error_miss
                        ],
                        'all_item_missing'=> array_unique($all_item_missing)
                    ];
                }
                $order_code_insert = array_keys($data_orders);
                $data_orders = array_values($data_orders);
                $length  = count($data_orders);

                $order_imported = [];
                for($i = 0;$i< $length; $i = $i+900 ){
                    $data_insert = array_slice($data_orders, $i,900);
                    Order::insert($data_insert);
                    $order_code_inserted = array_slice($order_code_insert, $i,900);
                    $order_inserted = Order::whereIn('order_code',$order_code_inserted)->get();
                    foreach($order_inserted as $order){
                        $order_imported[$order->order_code]  =$order;
                    }
                }

                foreach($data_orders_update as $order_id => $order){
                    Order::where(['id'=> $order_id])->update($order);
                    $order = Order::find($order_id);
                    $order_imported[$order['order_code']] = $order; 
                }


                $this->insertAttribute($data_attribute,$order_imported);
                $this->insertOrderItem($order_product,$order_imported);
            }

            return $result;
        }
    }

    protected function insertAttribute($data_attribute,$order_imported){


        foreach($data_attribute as  $table_name => $data_attribute){
            $tableData = [];
            foreach($data_attribute as  $order_code => $attributes){
                if(!isset($order_imported[$order_code])){
                    continue;
                }
                $order_id = $order_imported[$order_code]->id;
                foreach($attributes as $attribute){

                    $attribute['entity_id'] = $order_id;
                    $tableData[] =  $attribute;
                }
            }
            $length = count($tableData);
                for($i = 0;$i< $length; $i = $i+900 ){
                    $data_insert = array_slice($tableData, $i,900);

                     DB::table($table_name)->upsert($data_insert,['attribute_id','entity_id']);
                }
        }
    }

    protected function insertOrderItem($order_product,$order_imported){
        $items = [];
        foreach($order_product as $order_code => $order_items){
            if(!isset($order_imported[$order_code])){
                    continue;
            }
            foreach($order_items as $order_item){
                $order_item['order_id'] = $order_imported[$order_code]->id;
                $items[] = $order_item;
            }
            OrderItem::where('order_id',$order_imported[$order_code]->id)->delete();
        }
        $length = count($items);
        for($i = 0;$i< $length; $i = $i+900 ){
            $data_insert = array_slice($items, $i,900);
            OrderItem::insert($data_insert);

        }

    }
    public function renderDataAttribute($data_attribute,$data_order,$order){
        $all_attribute = $this->getAttributeAllowEdit();

        foreach($all_attribute as $attribute){
            $attribute_code = $attribute['attribute_code'];
            $attribute_table =  $attribute['attribute_table'];
            $attribute_id = $attribute['id'];
            $order_code = $order['order_code'];
            if(!isset($data_attribute[$attribute_table])){
                $data_attribute[$attribute_table] = [];
            }
            if(!isset($data_attribute[$attribute_table][$order_code])){
                $data_attribute[$attribute_table][$order_code] = [];
            }
            if(!isset($data_order[$attribute_code]) || !$data_order[$attribute_code] || $data_order[$attribute_code] == '' || $data_order[$attribute_code] == 'NULL'){
                continue;
            }
            $attribute_value = $data_order[$attribute_code];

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





            $data_attribute[$attribute_table][$order_code][] =  [
                            'value'=> $attribute_value,
                            'attribute_id'=> $attribute_id
                        ];

        }
        return $data_attribute;
    }
    public function importtracking(Request $request){
        if($request->file('file')){
            $result = [

                    'error'=> false,
                    'datas'=> []
                ];
            foreach($request->file('file') as $file ){

                $account = $request->input('account_trans');
                Excel::import(new DataImportFactory(),$file);

                $model_import = new ImportData();

                $datas = DB::table($model_import->getTable())->latest()->first();
                $id_import = $datas->id;
                $datas =  json_decode($datas->data,true);
                ImportData::destroy($id_import);
                $header_import = array_keys($datas[0]);
                $header_valid = $this->validate_import_tracking_header;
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


                $status_label = $this->getStatusLabel();

                foreach($datas as $data){
                    $order_code = $data['ma_rieng'];
                    if(!$order_code){
                        continue;
                    }
                    $order = Order::whereOrderCode($order_code)->first();
                    if(!$order){
                        $result['datas'][] = [
                            'tracking_number'=> $data['ma_don_hang'],
                            'order_code'=> $data['ma_rieng'],
                            'status'=> 'Lỗi',
                            'message'=> 'Không tìm thấy đơn hàng',
                            'shipping_real'=> '',
                            'pick_money'=>  '',

                        ];
                    }else{

                        $order->update([
                            'order_status'=> Order::ORDER_STATUS_TRACKING_PROCESSING,
                            'tracking_number'=> $data['ma_don_hang'],
                            'pick_money'=> $data['tien_cod'],
                            'shipping_real'=> $data['phi_ship'],
                             'tracking_type'=> $account,
                             'is_send_tracking'=> 1,
                             'tracking_created'=> $data['thoi_gian_dang_don'] ? $data['thoi_gian_dang_don'] : $this->getCurrentTime(),



                        ]);
                        $log_des = 'Gửi vận đơn với mã vận đơn '.$data['ma_don_hang'];
                        $this->createLogOrder($order->id,$log_des);
                        $result['datas'][] = [
                            'tracking_number'=> $data['ma_don_hang'],
                            'order_code'=> $order->order_code,
                            'status'=> 'Thành công',
                            'message'=> $status_label[Order::ORDER_STATUS_TRACKING_PROCESSING],
                            'shipping_real'=> $data['phi_ship'],
                            'pick_money'=> $data['tien_cod']
                        ];

                    }

                }
            }
            return $result;
        }
        return false;
    }


    public function addcomment(Request $request){
        $id = $request->input('id');
        $order = Order::find($id);

        $user_note = $order->user_note;
        if($user_note == null || $user_note == ''){
            $user_note = '[]';
        }
        $user_note = json_decode($user_note,true);
        $date = Carbon::now('Asia/Ho_Chi_Minh');

        $new_comment = [
            'user_name'=> auth()->user()->name,
            'created'=> $date->toDateTimeString(),
            'content'=> $request->input('content')

        ];
        array_unshift($user_note,$new_comment);
        $order->user_note = json_encode($user_note);
        $order->save();
        $log_des = 'Thêm ghi chú vận đơn: "'.$request->input('content').'"';
        $this->createLogOrder($order->id,$log_des);
        return $user_note;

    }

    public function getStatusLabel(){
        $order_status_options_setting =   AccountSetting::wherePath('order_status_options')->first();

        $order_status_options = json_decode($order_status_options_setting->value,true);
        $status_label = [];
        foreach($order_status_options as $opt){
            if($opt['enable']){
                $status_label[$opt['value']] = $opt['label'];
            }

        }
        return $status_label;
    }
    public function importcod(Request $request){
        if($request->file('file')){
            $result = [

                    'error'=> false,
                    'datas'=> []
                ];
            foreach($request->file('file') as $file ){

                Excel::import(new DataImportFactory(),$file);

                $model_import = new ImportData();

                $datas = DB::table($model_import->getTable())->latest()->first();
                $id_import = $datas->id;
                $datas =  json_decode($datas->data,true);

                $header_import = array_keys($datas[0]);

                $header_valid = $this->validate_import_cod_header[$request->input('type')];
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

                $status_label = $this->getStatusLabel();
                 foreach($datas as $data){
                    $order_number = $data['ma_don_hang_shop'];
                    if(!$order_number){
                        continue;
                    }
                    $order = Order::where('order_code','like',"%$order_number%")->first();
                    if(!$order){
                        $result['datas'][] = [
                            'tracking_number'=> $data['ma_don_hang'],
                            'order_code'=> $order_number,
                            'status'=> 'Lỗi',
                            'message'=> 'Không tìm thấy đơn hàng',
                            'cod_checked'=> '',
                            'cod_missing'=>  '',
                            'cod_send'=> '',
                            'shipping_cost'=>''
                        ];
                    }else{
                        $cod = $data['tien_cod'];
                        $return_fee = $data['tien_cod'];
                        $shipping_cost = 0;

                         if(isset($data['phi_bao_hiem']) && $data['phi_bao_hiem']){
                            $shipping_cost += $data['phi_bao_hiem'];
                        }
                        if(isset($data['phi_giao_hang']) && $data['phi_giao_hang']){
                            $shipping_cost += $data['phi_giao_hang'];
                        }
                          if(isset($data['phi_dich_vu_tra_truoc_1']) && $data['phi_dich_vu_tra_truoc_1']){
                            $shipping_cost -= $data['phi_dich_vu_tra_truoc_1'];
                        }
                        if(isset($data['phi_dich_vu_can_tru_2']) && $data['phi_dich_vu_can_tru_2']){
                            $shipping_cost += $data['phi_dich_vu_can_tru_2'];
                        }
                        if(isset($data['phi_dich_vu_hoan_lai_3']) && $data['phi_dich_vu_hoan_lai_3']){
                            $shipping_cost += $data['phi_dich_vu_hoan_lai_3'];
                        }
                        if(isset($data['phi_dong_kiem']) && $data['phi_dong_kiem']){
                            $shipping_cost += $data['phi_dong_kiem'];
                        }
                        if(isset($data['phi_chuyen_hoan']) && $data['phi_chuyen_hoan']){
                            $shipping_cost += $data['phi_chuyen_hoan'];
                        }
                        if(isset($data['phi_thay_doi_dia_chi_giao']) && $data['phi_thay_doi_dia_chi_giao']){
                            $shipping_cost += $data['phi_thay_doi_dia_chi_giao'];
                        }
                        if(isset($data['phi_luu_kho']) && $data['phi_luu_kho']){
                            $shipping_cost += $data['phi_luu_kho'];
                        }
                        if(isset($data['khuyen_mai']) && $data['khuyen_mai']){
                            $shipping_cost += $data['khuyen_mai'];
                        }
                        if(isset($data['tien_tip']) && $data['tien_tip']){
                            $shipping_cost += $data['tien_tip'];
                        }
                        if(isset($data['shop_tra_ship_khi_tra_hang'] )&& $data['shop_tra_ship_khi_tra_hang']){
                            $shipping_cost -= $data['shop_tra_ship_khi_tra_hang'];
                        }

                        if($data['phi_chuyen_hoan'] > 0 || $cod == 0){
                            if(in_array($order->order_status,[Order::ORDER_STATUS_RETURN,Order::ORDER_STATUS_RETURNCOMPLETE])){
                                $status = $order->order_status;
                            }else{
                                $status = Order::ORDER_STATUS_RETURN;
                            }

                        }else{
                            $status = Order::ORDER_TRACKING_COMPLETE;
                        }

                        if($order->pick_money > $cod &&  $cod > 50000){
                            $status = Order::ORDER_STATUS_COMPLETE_PATH;
                        }
                        $cod_missing =  $order->pick_money - $cod;
                        $order->update([
                            'order_status'=> $status,
                            'cod_checked'=> 1,
                            'cod_received'=> $cod,
                            'shipping_real'=> $shipping_cost,
                            'cod_missing'=> $cod_missing


                        ]);
                        $log_des = 'Đối soát đơn hàng: "'.$cod.'"';
                        $this->createLogOrder($order->id,$log_des);
                        $result['datas'][] = [
                            'tracking_number'=> $data['ma_don_hang'],
                            'order_code'=> $order->order_code,
                            'status'=> 'Thành công',
                            'message'=> $status_label[$status],
                            'cod_checked'=> $cod,
                            'cod_missing'=> $cod_missing,
                            'cod_send'=> $order->pick_money,
                            'shipping_cost'=> $shipping_cost,
                        ];

                    }

                }
            }
            ImportData::truncate();
            return $result;
        }
        return [];
    }

    public function codremove(Request $request){
        $ids = $request->input('deleted_ids');
        if(count($ids)){
            Order::whereIn('id',$ids)->update(['order_status'=> $request->input('status'),
                    'cod_received'=> 0,
                    'cod_missing'=> 0,
                    'cod_checked'=> 0]);
            foreach ($ids as $id) {
                $log_des = 'Hủy đối soát';
                $this->createLogOrder($id,$log_des);
            }
        }
        return [];
    }

    public function updateattribute(Request $request){
        $id = $request->input('id');
        $attribute = $request->input('attribute_code');
        $new_value = $request->input('value');

        if(in_array($attribute, $this->base_attribute)){

            Order::find($id)->update([$attribute => $new_value]);
        }else{
            $order = Order::find($id);

            $order->updateOrderAttribute($attribute,$new_value);

        }
        return [];

    }

    public function codchecking(Request $request){
        $datas = $request->input('data');

        try{
            foreach($datas as $data){

                $order = Order::find($data['id']);

                $data_update = [
                    'order_status'=> $data['order_status'],
                    'cod_received'=> $data['pick_money'],
                    'cod_missing'=>  $order->pick_money - $data['pick_money'],
                    'cod_checked'=> 1
                ];

                $order->update($data_update);
            }
        }catch(Exceptions $e){

        }

        return [];
    }


    public function sendtracking(Request $request){
        $order_post_data = $request->input('order_data');
        $tracking_option = $request->input('tracking_option');

        $trans_type = $tracking_option['dvvc'];

        if($trans_type == 'ghtk'){
           return $this->createOrderGHTK($order_post_data,$tracking_option);
        }

        if($trans_type == 'spx'){
            return $this->createOrderSpx($order_post_data,$tracking_option);
         }
        return [
                'error'=> true,
                'message'=> 'Đơn vị vận chuyển không phù hợp',
                'order_code'=> $order_post_data['order']['id'],
                'status'=> 'complete'
            ];

    }

    public function createOrderSpx($orderData,$tracking_option){

         //Pickuptime

        // 
        $payload = [
            "user_id" => (int) $tracking_option['user_id'],
            "user_secret" => $tracking_option['user_secret'],
            "service_type"=> 1
        ];

        $appId = $tracking_option['app_id'];
        $appSecret =$tracking_option['app_secret'];
        $timestamp = time(); // tương đương với Math.floor(Date.now() / 1000)
        $randomInt = rand(0, $timestamp);
        $signature = $this->generateCheckSign($payload,$appId,$timestamp,$randomInt,$appSecret);

        $response = Http::withHeaders([
            'app-id' => $appId,
            'timestamp' => $timestamp,
            'random-num' => $randomInt,
            'check-sign' => $signature,
            'Content-Type' => 'application/json',
        ])->post('https://spx.vn/open/api/v1/order/get_pickup_time', $payload);
        $res = $response->json();

        if(isset($res['data']['0']['pickup_time'])){
            $picktime = $res['data']['0']['pickup_time'];
            $rangeId = $res['data']['0']['slots']['0']['pickup_time_range_id'];
            $rangeTime = $res['data']['0']['slots']['0']['pickup_time_range'];
        }else{
            return [
                'error'=> true,
                'message'=>$res,
                'body'=> json_encode($data),
                'order_code'=> $order->order_code,
                'status'=> 'complete'
            ];
        }
        $order = Order::with('items')->where('order_code',$orderData['order']['id'])->first();
        $items = $order->items->toArray();
        $totalWeight = array_reduce($items,function($total,$item){
            $total +=  $item['weight'] > 0 ? $item['weight']/1000 * $item['qty'] : 0.1 * $item['qty'];
            return $total;  
        },0);
        
        $data = [
            "user_id" => (int) $tracking_option['user_id'],
            "user_secret" => $tracking_option['user_secret'],
            "orders" => [
                [
                    "order_id" =>$order->order_code,
                    "base_info" => [
                        "service_type" => 1
                    ],
                    "sender_info" => [
                        "sender_state" =>"Hà Nội",
                        "sender_city" => $orderData['order']['pick_district'],
                        "sender_district" =>ucwords($orderData['order']['pick_ward']),
                        "sender_name" => $orderData['order']['pick_name'],
                        "sender_phone" => $orderData['order']['pick_tel'],
                        "sender_detail_address" => $orderData['order']['pick_address'],
                    ],
                    "fulfillment_info" => [
                        "payment_role" => 1,
                        "cod_collection" => 1,
                        "cod_amount" => $orderData['order']['pick_money'],
                        "high_value_processing_collection" => 1,
                        "collect_type" => 1,  
                        "insurance_collection"=> 1,
                        "pickup_time" =>  $picktime,
                        "pickup_time_range_id" => $rangeId,
                        "pickup_time_range" => $rangeTime,
                        "allow_mutual_check" => 1,
                        'allow_partial_delivery'=> count($items) > 1 ? 1 : 0,
                        "allow_try_on" => 1
                    ],
                    "deliver_info" => [
                        "deliver_state" => $orderData['order']['province'],
                        "deliver_city" =>$orderData['order']['district'],
                        "deliver_district" =>ucwords($orderData['order']['ward']),
                        "deliver_name" =>$orderData['order']['name'],
                        "deliver_phone" => $orderData['order']['tel'],
                        "deliver_detail_address" =>$orderData['order']['address'],
                        'deliver_instruction'=> $order->getOrderAttributeByCode('note')
                    ],
                    "parcel_info" => [
                        "parcel_weight" =>round($totalWeight,2),
                        "parcel_item_name" => mb_substr(implode(',',array_map(function($item){return $item['name'];},$items)),0,255),
                        "item_list" => array_map(function($item){
                            return [
                                'item_id'=> $item['id'],
                                'item_name'=> $item['name'],
                                'item_weight'=> (string)  ($item['weight'] > 0 ? $item['weight'] : 100),
                                'item_price'=>  (string) $item['sale_price'],
                                'item_quantity'=> $item['qty']
                                
                            ];
                        },$items), 
                        "express_insured_value" => $orderData['order']['value']
                    ],
                    "vas_info"=>[
                        "vas_types"=>["1"],
                        "collect_fee_amount"=> 20000
                    ]
                ]
            ]
        ];
        

        $appId = $tracking_option['app_id'];
        $appSecret =$tracking_option['app_secret'];
        $timestamp = time(); // tương đương với Math.floor(Date.now() / 1000)
        $randomInt = rand(0, $timestamp);
        $signature = $this->generateCheckSign($data,$appId,$timestamp,$randomInt,$appSecret);

        $response = Http::withHeaders([
            'app-id' => $appId,
            'timestamp' => $timestamp,
            'random-num' => $randomInt,
            'check-sign' => $signature,
            'Content-Type' => 'application/json',
        ])->post('https://spx.vn/open/api/v1/order/batch_create_order', $data);
        $res = $response->json();

      
 

        if(isset($res['data']['orders']['0']['tracking_no'])){
                $orderRs = $res['data']['orders'][0];
                $order->tracking_type = $tracking_option['trans_id'];
                $order->shipping_real = $orderRs['estimated_shipping_fee'];
                $order->pick_money = $orderData['order']['pick_money'];
                $order->tracking_number = $orderRs['tracking_no'];
                $order->order_status = Order::ORDER_STATUS_TRACKING_PROCESSING;
                $order->is_send_tracking = 1;
                $order->tracking_created = $this->getCurrentTime();
                $order->save();
                return  [ 
                    'error'=> false,
                    'message'=> 'Đơn hàng '. $order->order_code.' dược đẩy thành công',
                    'order_code'=> $order->order_code,
                    'status'=> 'complete'
                ];
        }else{
            return [
                'error'=> true,
                'message'=>$res,
                'body'=> json_encode($data),
                'order_code'=> $order->order_code,
                'status'=> 'complete'
            ];
        }
       
    }

    

    public function generateCheckSign($payload, $appId, $timestamp, $randomInt, $appSecret) {
        $jsonPayload = json_encode($payload); 
        $originalValue = implode('_', [$appId, $timestamp, $randomInt, $jsonPayload]);
        return hash_hmac('sha256', $originalValue, $appSecret);
    }
    



    public function changestatus(Request $request){
        $order_ids = $request->input('ids');
        $status = $request->input('status');

        $all_order = Order::whereIn('id',$order_ids)->update(['order_status'=>$status]);
        return [];
    }


    public function changeattribute(Request $request){
        $order_ids = $request->input('ids');
        $attribute = $request->input('attribute_change');
        $new_value = $request->input('value');

        foreach($order_ids as $id){
            try{
                if(in_array($attribute, $this->base_attribute)){

                    Order::find($id)->update([$attribute => $new_value]);
                }else{
                    $order = Order::find($id);

                    $order->updateOrderAttribute($attribute,$new_value);

                }
            }catch(Exceptions $e){
                echo $e->getMessage();
            }
            
        }

        
        return [];
    }
    public function createOrderGHTK($order_post_data,$tracking_option){

        $order = Order::where('order_code',$order_post_data['order']['id'])->first();
        $token = $tracking_option['api_token'];
        $curl = curl_init();
        curl_setopt_array($curl, array(
            CURLOPT_URL => "https://services.giaohangtietkiem.vn/services/shipment/order",
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
            CURLOPT_CUSTOMREQUEST => "POST",
            CURLOPT_POSTFIELDS => json_encode($order_post_data),
            CURLOPT_HTTPHEADER => array(
                "Content-Type: application/json",
                "Token: ". $token,
                "Content-Length: " . strlen(json_encode($order_post_data)),
            ),
        ));

        $response = curl_exec($curl);
        $status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
        curl_close($curl);

        if($status == 200){
            $result = json_decode($response,true);

            if($result['success']){
                $tracking_number = $result['order']['label'];


                $order->tracking_api_token = $token;
                $order->tracking_type = $tracking_option['trans_id'];
                $order->shipping_real = $result['order']['fee'];
                $order->pick_money = $order_post_data['order']['pick_money'];
                $order->tracking_number = $tracking_number;
                $order->order_status = Order::ORDER_STATUS_TRACKING_PROCESSING;
                $order->is_send_tracking = 1;
                $order->tracking_created = $this->getCurrentTime();
                $order->save();
                return  [

                    'error'=> false,
                    'message'=> 'Đơn hàng '. $order->order_code.' dược đẩy thành công',
                    'order_code'=> $order->order_code,
                    'status'=> 'complete'
                ];
            }else{
                return [
                    'error'=> true,
                    'message'=> $result['message'],
                    'order_code'=> $order->order_code,
                    'status'=> 'complete'
                ];
            }
        }else{
            return [
                'error'=> true,
                'message'=> 'Lỗi kết nối. Kiểm tra lại cấu hình',
                'order_code'=> $order->order_code,
                'status'=> 'complete'
            ];
        }
    }
    public function updatetracking(Request $request){
        $order_ids = $request->input('order_ids');
        $response = [];
        $orders = Order::whereTrackingType('ghtk')->whereIn('id',$order_ids)->get();
        foreach($orders as $order){
            $order_tracking_data = $this->getOrderTrackingInformationGHTK($order->tracking_number,$order->tracking_api_token);
            if($order_tracking_data){
                $order->shipping_real = $order_tracking_data['ship_money'];
                $order->tracking_note = $order_tracking_data['message'];
                $order->tracking_status_text = $order_tracking_data['status_text'];
                $order->tracking_created = $order_tracking_data['created'];
                $order->tracking_status = $order_tracking_data['status'];
                $order->pick_money = $order_tracking_data['pick_money'];
                $order->pick_date = $order_tracking_data['pick_date'];
                $order->deliver_date = $order_tracking_data['deliver_date'];
                $order->tracking_number = $order->tracking_number;
                $order->save();
                $response[] = [
                    'order_code'=> $order->order_code,
                    'success'=> true,
                ];
            }else{
                $response[] = [
                    'order_code'=> $order->order_code,
                    'success'=> false,
                ];
            }

        }
        return $response;

    }

    public function getOrderTrackingInformationGHTK($order_code,$token){
        $curl = curl_init();

        curl_setopt_array($curl, array(
            CURLOPT_URL => "https://services.giaohangtietkiem.vn/services/shipment/v2/".$order_code,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
            CURLOPT_HTTPHEADER => array(
                "Token: ".$token,
            ),
        ));

        $response = curl_exec($curl);
        $status = curl_getinfo($curl, CURLINFO_HTTP_CODE);

        if($status == 200){
            $result = json_decode($response,true);

            if($result['success']){
                return $result['order'];
            }
        }
        return false;

    }

    public function revertdelete(Request $request){
        $id = $request->input('id');
        $data_account = $this->getTotalOrderMonth();
        if($data_account['total_order'] > $data_account['max_order'] ){
            return   [
                'error'=> true,
                'message'=> ['Số lượng đơn trong tháng đã tới giới hạn']
            ];
        }
        if($id){
            Order::where('id',$id)->update(['is_deleted'=> 0,'time_deleted'=> null]);

            $log_des = 'Hủy xóa đơn hàng';
            $this->createLogOrder($id,$log_des);

        }
        return [];
    }
    public function history(Request $request){
        $id = $request->input('id');
        if(!$id){
            return [];
        }
        return DB::table($this->prefix.'log as main_table')->select('main_table.*')
                                ->leftJoin('users  as user_table','user_table.id','=','main_table.user_id')
                                ->addSelect('user_table.name as user_name')->where('main_table.object_id',$id)->where('main_table.type','order')->get();

    }
    public function removemany(Request $request){
        $ids = $request->input('deleted_ids',[]);
        if(count($ids)){
            Order::whereIn('id',$ids)->update(['is_deleted'=>1,'time_deleted'=>date('Y-m-d h:s:i')]);
            foreach ($ids as $id) {
                $log_des = 'Xóa đơn hàng ';
                $this->createLogOrder($id,$log_des);
            }
        }
        return [];
    }

    public function deletelist(Request $request){
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy'); //Index
        $orderByDir = $request->input('sortDesc', 'asc');
        $quicksearch = $request->input('search');


        $order_list = DB::table($this->prefix.'order as main_table')
                            ->select('main_table.*')->where('main_table.is_deleted',1);
        if($quicksearch){
            $order_list->where(function($query) use ($quicksearch){
                $query->where('customer_name', "LIKE", "%$quicksearch%")->orWhere('order_code',"LIKE","%$quicksearch%")->orWhere('customer_phone',"LIKE","%$quicksearch%")->orWhere('tracking_number',"LIKE","%$quicksearch%")->orWhere('order_item',"LIKE","%$quicksearch%");
            });
        }
        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $order_list->orderBy($ord,$ordir);
            }
        }

        $order_list = $order_list->paginate($length);

        $datas =   $this->gridTableReturnData($order_list,$request);
        $datas = $this->addItems($datas);

        return response()->json($datas, 200, [], JSON_NUMERIC_CHECK);
    }

    public function removeshippment(Request $request){
        $ids = $request->input('ids',[]);
        if(count($ids)){
            $update = [
                'is_send_tracking'=> 0,
                'tracking_api_token'=> '',
                'tracking_type'=> '',
                'tracking_number'=> '',
                'shipping_real'=> 0,
                'tracking_note'=> '',
                'tracking_status_text'=> null,
                'tracking_created'=> null,
                'tracking_status'=> null,
                'pick_money'=> 0,
                'pick_date'=> null,
                'deliver_date'=> null,
                'order_status'=> Order::ORDER_STATUS_NEW,
                'user_note'=> null,
                'cod_checked'=> 0

            ];
            Order::whereIn('id',$ids)->update($update);
        }
        return [];
    }

    public function list(Request $request){
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy'); //Index
        $orderByDir = $request->input('sortDesc', 'asc');
        $quicksearch = $request->input('search');
        $filter_tracking = $request->input('filter_tracking',false);


    	$order_list = DB::table($this->prefix.'order as main_table')
                            ->select('main_table.*')->where('main_table.is_deleted',0);
        if($filter_tracking){
            $order_list->where('main_table.is_send_tracking',1);
        }
        $attribute_filter = $request->input('filter_apply');



        $attribute_properties = $this->getAttributeAllowEdit();
        foreach($attribute_properties as $attribute){
            $alias = $attribute['attribute_code'].'_table_value';
            $table = $attribute['attribute_table'];
            $attribute_select_value = $alias.'.value as '.$attribute['attribute_code'];
            $order_list->leftJoin($table.' as '. $alias,function($join) use ($attribute,$alias){
                            $join->on('main_table.id','=',"$alias.entity_id");
                            $join->where("$alias.attribute_id",'=',  $attribute['id']);
                        })->addSelect($attribute_select_value);

        }

        // $sub_query_check_duplicate = DB::table($this->prefix.'order as main_table')
        //                     ->select([DB::raw('COUNT(main_table.id) as total_phone'),'main_table.customer_phone as customer_phone'])->groupBy('main_table.customer_phone');
        // $order_list->leftJoinSub($sub_query_check_duplicate, 'telephone_count', function ($join) use ($request) {

        //         $join->on('telephone_count.customer_phone', '=', 'main_table.customer_phone');


        // });
        // $order_list->addSelect('telephone_count.total_phone as total_phone');
        // $sub_query_check_duplicate_full = DB::table($this->prefix.'order as main_table')
        //                     ->select([DB::raw('COUNT(main_table.id) as total_phone'),'main_table.customer_phone as customer_phone'])->groupBy('main_table.customer_phone','main_table.order_item');
        // $order_list->leftJoinSub($sub_query_check_duplicate_full, 'telephone_count_full', function ($join) use ($request) {

        //         $join->on('telephone_count_full.customer_phone', '=', 'main_table.customer_phone');


        // });
        // $order_list->addSelect('telephone_count_full.total_phone as total_phone_full');
        if($quicksearch){
            $order_list->where(function($query) use ($quicksearch){
                $query->where('customer_name', "LIKE", "%$quicksearch%")->orWhere('order_code',"LIKE","%$quicksearch%")->orWhere('customer_phone',"LIKE","%$quicksearch%")->orWhere('tracking_number',"LIKE","%$quicksearch%")->orWhere('order_item',"LIKE","%$quicksearch%");
            });
        }
        $filter_status_value = [];
        $filter_order_status = false;
        $filter_cod_check = false;
        $filter_cod_check_value = [];
        foreach($attribute_filter as $attr_code => $filter){

            if(in_array($attr_code,$this->base_attribute)){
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

                            $order_list->where($attr_code,'>=',$filter['from'] );
                        }
                        if($filter['to']){
                            if(in_array($attr_code,['order_date','pick_date','tracking_created'])){
                                $filter['to'] .= ' 23:59:59';
                            }
                            $order_list->where($attr_code,'<=',$filter['to'] );
                        }
                    }else{
                        if(is_array($filter)){
                            $order_list->whereIn($attr_code,$filter);
                        }else{
                            $order_list->where($attr_code, "LIKE", "%$filter%");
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
                        $order_list->where($alias.'.value','>=',$filter['from'] );
                    }
                    if($filter['to']){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $order_list->where($alias.'.value','<=',$filter['to'] );
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'select'){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $order_list->whereIn($alias.'.value',$filter);
                    }

                }

                if($attribute_properties[$attr_code]['attribute_type'] == 'multiselect'){

                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $fill = implode('|', $filter);
                        $order_list->whereRaw('CONCAT(",", '.$alias.'.value, ",") REGEXP ",('.$fill.'),"');
                    }

                }

                if(in_array($attribute_properties[$attr_code]['attribute_type'],['text','text_area','link'])){
                    if($filter){
                        $alias = $attribute['attribute_code'].'_table_value';
                        $order_list->where($alias.'.value', "LIKE", "%$filter%");
                    }
                }
            }
        }

         if($filter_tracking){


            $collection = clone  $order_list;

            $select_raw = 'SUM(main_table.pick_money) as total_cod';
            $collection->addSelect(DB::raw($select_raw));

            $select_raw = 'COUNT(main_table.id) as total_order';
            $collection->addSelect(DB::raw($select_raw));


            $select_raw = 'SUM(main_table.cod_received) as success_cod';
            $collection->addSelect(DB::raw($select_raw));

            $select_raw = 'SUM(CASE WHEN main_table.cod_checked THEN 1 ELSE 0 END) as success_order';
            $collection->addSelect(DB::raw($select_raw));

            $select_raw = 'SUM(CASE WHEN main_table.cod_checked THEN 0 ELSE main_table.pick_money END) as on_tracking_cod';
            $collection->addSelect(DB::raw($select_raw));

            $select_raw = 'SUM(CASE WHEN main_table.cod_checked THEN 0 ELSE 1 END) as on_tracking_order';
            $collection->addSelect(DB::raw($select_raw));

            $select_raw = 'SUM(main_table.cod_missing) as money_missing';
            $collection->addSelect(DB::raw($select_raw));

            $returnstatus = '('.Order::ORDER_STATUS_RETURN.','. Order::ORDER_STATUS_RETURNCOMPLETE.')';



            $select_raw = "SUM(CASE WHEN main_table.order_status IN $returnstatus THEN main_table.pick_money - main_table.cod_received ELSE 0 END) as return_cod";
            $collection->addSelect(DB::raw($select_raw));

            $select_raw = "SUM(CASE WHEN main_table.order_status IN $returnstatus THEN 1 ELSE 0 END)  as return_order";
            $collection->addSelect(DB::raw($select_raw));


            $pathstt  = Order::ORDER_STATUS_COMPLETE_PATH;
            $select_raw = "SUM(CASE WHEN main_table.order_status = $pathstt THEN main_table.pick_money - main_table.cod_received ELSE 0 END)  as path_cod";
            $collection->addSelect(DB::raw($select_raw));

            $select_raw = "SUM(CASE WHEN main_table.order_status = $pathstt THEN 1 ELSE 0 END)  as path_order";
            $collection->addSelect(DB::raw($select_raw));


            $select_raw = 'SUM(CASE WHEN main_table.cod_checked THEN main_table.shipping_real ELSE 0 END) as shipping_fee';
            $collection->addSelect(DB::raw($select_raw));

            $trackingstatus = Order::getTrackingStatus();

            $status_key_result = [];

            foreach($trackingstatus as $status){
                $totalstatus = "total_status_".$status;
                $status_key_result[] = $totalstatus;
                $select_raw = "SUM(CASE WHEN main_table.order_status = $status THEN 1 ELSE 0 END)  as $totalstatus";
                $collection->addSelect(DB::raw($select_raw));
            }

            $trackingstatus = '('.implode(',', $trackingstatus).')';

            $status_key_result[] = 'total_status_other' ;
            $select_raw = "SUM(CASE WHEN main_table.order_status NOT IN $trackingstatus THEN 1 ELSE 0 END)  as total_status_other";
            $collection->addSelect(DB::raw($select_raw));
            // other


            $counting =  $collection->get();
            $data_counting = [
                'counting'=> [],
                'total_order'=> []
            ];

            $counting = $counting[0];
            $data_counting['counting']  = [

                    'total_cod'=> $counting->total_cod ? $counting->total_cod : 0,
                    'total_order'=> $counting->total_order ? $counting->total_order : 0,
                    'success_cod'=> $counting->success_cod ? $counting->success_cod : 0,
                    'success_order'=> $counting->success_order ? $counting->success_order : 0,
                    'on_tracking_cod'=> $counting->on_tracking_cod ? $counting->on_tracking_cod : 0,
                    'on_tracking_order'=> $counting->on_tracking_order ? $counting->on_tracking_order  : 0 ,
                    'return_cod'=> $counting->return_cod ? $counting->return_cod : 0,
                    'return_order'=> $counting->return_order ? $counting->return_order : 0,
                    'shipping_fee'=> $counting->shipping_fee ?  $counting->shipping_fee : 0,
                    'path_order'=> $counting->path_order  ? $counting->path_order : 0,
                    'path_cod'=> $counting->path_cod ? $counting->path_cod : 0,
                    'money_missing'=> $counting->money_missing ?  $counting->money_missing : 0,
            ];


            $data_counting['counting']['sucesss_percent']  = $counting->total_cod > 0 ? round($counting->success_cod / $counting->total_cod * 100,2).'%' : 0;
            $data_counting['counting']['on_tracking_percent']  = $counting->total_cod > 0 ? round($counting->on_tracking_cod / $counting->total_cod * 100,2).'%' : 0;
            $data_counting['counting']['return_percent']  = $counting->success_cod + $counting->money_missing > 0 ? round($counting->return_cod / ($counting->success_cod + $counting->money_missing) * 100,2).'%' : 0;
            $data_counting['counting']['path_percent']  = $counting->success_cod + $counting->money_missing > 0 ? round($counting->path_cod / ($counting->success_cod + $counting->money_missing) * 100,2).'%' : 0;

            $data_counting['counting']['return_percent']  = $counting->total_cod  > 0 ? round($counting->return_cod / $counting->total_cod * 100,2).'%' : '0';
            $data_counting['counting']['shipping_fee_avg']  = $counting->success_order > 0 ? round($counting->shipping_fee / $counting->success_order) : 0;
            $data_counting['counting']['shipping_fee_percent']  = $counting->success_cod > 0 ? round($counting->shipping_fee / $counting->success_cod * 100,2).'%' : 0;
            $data_counting['counting']['money_missing_percent']  = $counting->total_cod > 0 ? round($counting->money_missing / $counting->total_cod * 100,2).'%' : 0;

            $data_counting['counting']['money_receive']  = $counting->success_cod  - $counting->shipping_fee;
            $data_counting['counting']['money_receive_percent']  = $counting->total_cod > 0 ? round($data_counting['counting']['money_receive'] / $counting->total_cod * 100,2).'%' : 0;


            foreach($status_key_result as $stt){
                $data_counting['total_order'][$stt] = $counting->$stt;
            }
            $data_counting['total_order']['total_status_other'] = $counting->total_status_other;
            $data_counting['total_order']['total_status_0'] = $counting->total_order;

            $data_counting['total_order']['checked'] = $counting->success_order;
            $data_counting['total_order']['not_checked'] = $counting->total_order - $counting->success_order;

        }

        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $order_list->orderBy($ord,$ordir);
            }
        }



        if($filter_order_status){
            $order_list->whereIn('main_table.order_status',$filter_status_value);
        }

        if($filter_cod_check){
            $order_list->whereIn('main_table.cod_checked',$filter_cod_check_value);
        }
        $order_list = $order_list->paginate($length);

        $datas =   $this->gridTableReturnData($order_list,$request);
        $datas = $this->addItems($datas);
        if($filter_tracking){

            $datas['counting'] = $data_counting;
        }
        return response()->json($datas, 200, [], JSON_NUMERIC_CHECK);

    }

     public function addItems($data_grid){
        $items = [];
        $all_phone = [];
        foreach($data_grid['items'] as $item){
            $all_phone[] = $item['customer_phone'];
        }

        $data_phone  = Order::select(DB::raw("CONCAT(COALESCE(customer_phone,''),COALESCE(order_item,'')) as phone_check"))->whereIn('customer_phone',$all_phone)->get();
        $data_phone = collect($data_phone->toArray())->flatten()->all();
        $data_phone = array_count_values($data_phone);
        $data_only_phone = DB::table($this->prefix.'order')->whereIn('customer_phone',$all_phone)->pluck('customer_phone')->toArray();
        $data_only_phone =  array_count_values($data_only_phone);

        foreach($data_grid['items'] as $item){
            if(isset($data_only_phone[$item['customer_phone']]) && $data_only_phone[$item['customer_phone']]  > 1){
                $item['phone_duplicate'] = true;
            }else{
                $item['phone_duplicate'] = false;
            }

            if(isset($data_phone[$item['customer_phone'].$item['order_item']]) && $data_phone[$item['customer_phone'].$item['order_item']] > 1){
                $item['order_duplicate'] = true;
            }else{
                $item['order_duplicate'] = false;
            }
            $item['order_item_data'] = json_encode(OrderItem::whereOrderId($item['id'])->get());
            $item['customer_phone'] = (string) $item['customer_phone'];
            $items[] = $item;
        }
        $data_grid['items'] = $items;
        return $data_grid;
    }
    protected $attribute_data = null;
    public function getAttributeAllowEdit(){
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
    protected $data_product;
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



    public function save(Request $request){
    	$data = $request->all();

    	$response = [];
    	try{

    		//$this->validatorOrder($data)->validate();

    		if(!$data['id']){
    		    $data_account = $this->getTotalOrderMonth();
    		    if($data_account['total_order'] > $data_account['max_order'] ){
    		        return   [
                        'error'=> true,
                        'message'=> ['Số lượng đơn trong tháng đã tới giới hạn']
                    ];
                }
                $data_input = $request->only('order_status','customer_name','customer_address','customer_phone','order_grand_total','order_sub_total','order_shipping','order_discount','district','province','ward','user_id');
                $date = Carbon::now('Asia/Ho_Chi_Minh');
                $data_input['order_date'] = $date->toDateTimeString();
                $data_input['order_code'] = 'HN'.str_replace('.','D',substr(gettimeofday(true), 0, -2));


		    	$order = Order::create($data_input);
                $log_des = 'Tạo đơn hàng';
                $this->createLogOrder($order->id,$log_des);
		    }else{
		    	$order =  Order::find($data['id']);
                $order->update($request->only('order_status','customer_name','customer_address','customer_phone','order_grand_total','order_sub_total','order_shipping','order_discount','district','province','ward','user_id','order_code'));

		    }
	    	$order->saveOrderAttribute($data);
	        $order->saveItemOrder($data);
            $order->saveConversionOrder($data);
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

