<?php

namespace App\Http\Controllers\Admin;

use App\Account;
use App\UserAccount;
use Carbon\Carbon;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Traits\GetOptions;
use App\Model\ObjectAttribute;
use App\Model\Transport;
use App\Model\Order;
use App\Model\Product;
use DB;
use App\Model\AccountSetting;
class AdminController extends Controller
{
    use GetOptions;

	protected $prefix = '';
	protected $account_id;
    protected $trans_type_name = [
        'ghtk'=> 'Giao hàng tiết kiệm',
        'spx'=> 'SPX'
    ];
    protected $stock_status_options = [
        1=> [
            'value'=> 1,
            'text'=> 'Mới',
            'color'=> '#00a2ae'

        ],
        2=> [
            'value'=> 2,
            'text'=> 'Đã xác nhận',
            'color'=> '#108ee9'

        ],
        3=> [
            'value'=> 3,
            'text'=> 'Hoàn thành một phần',
            'color'=> '#73c0ff'

        ],
        4=> [
            'value'=> 4,
            'text'=> 'Hoàn thành',
            'color'=> '#3dbd7d'

        ],
        5=> [
            'value'=> 5,
            'text'=> 'Huỷ',
            'color'=> '#f04134'

        ],
         6=> [
            'value'=> 6,
            'text'=> 'Chưa gửi mã ',
            'color'=> '#a02100'

        ],

    ];
	public function __construct()
    {

        $this->middleware(function ($request, $next) {
            $this->prefix = session('account_id').'_';
            $this->account_id = session('account_id');
            return $next($request);
        });
    }


    public function getCurrentTime(){
        $date = Carbon::now('Asia/Ho_Chi_Minh');
        return $date->toDateTimeString();
    }
    public  function getTotalOrderMonth(){
        $account_id = \Session::get('account_id');
        $account = Account::find($account_id);
        $max_order = $account->max_order;
        $max_user = $account->max_user;
        $user_created  = UserAccount::where('account_id',$account_id)->where('status',1)->count();
        $order_created_month = Order::where('order_date','>=',date('Y-m-01 00:00:00'))->where('order_date','<=',date('Y-m-t 23:59:59'))->where('is_deleted',0)->count();
        return [
            'max_user'=> $max_user,
            'max_order'=> $max_order,
            'total_user'=> $user_created,
            'total_order'=> $order_created_month
        ];

	}

    protected function getSetting(){
        $account_setting = [];
        $list_warehouse   =   AccountSetting::wherePath('warehouse_list')->first();
        if($list_warehouse){
             $list_warehouse = json_decode($list_warehouse->value,true);
         }else{
            $list_warehouse = [];
         }
        $account_setting['data_account'] = $this->getTotalOrderMonth();
        $account_setting['list_warehouse'] = $list_warehouse;
        $account_setting['stock_status_options'] = array_values($this->stock_status_options);
        $account_setting['stock_status_options_key'] = $this->stock_status_options;
        return $account_setting;
    }

    public function getdatadistrict(){

        $data_district = DB::table('district as district_table')
                            ->select('district_table.*')
                            ->leftJoin('province as province_table','district_table._province_id','=','province_table.id')
                            ->addSelect('province_table._name as province_name')
                            ->get()->toArray();
        $data_ward = DB::table('ward as ward_table')->select('*')->get()->toArray();

        return [

            'data_district'=> $data_district,
            'data_ward'=> $data_ward
        ];
    }
    public function getAllProduct(){
        $products = Product::with('child')->where('type_product','!=',2)->get();
        $all_product = [
            'options_array' => [],
            'for_autocomplete'=>$products
        ];
        foreach($products as $product){
            $all_product['options_array'][]= [
                'value'=> $product->sku,
                'text'=> $product->sku.' - '.$product->name
            ];

        }
        return $all_product;
    }
     protected function getListtrans(){
        $list_trans = Transport::get()->toArray();
        foreach($list_trans as &$trans){
            $trans['trans_type_name'] = $this->trans_type_name[$trans['trans_type']];
            $trans['connect_setting'] = json_decode($trans['connect_setting'],true);
        }
        return $list_trans;
    }

    public function getProductForOrder(){



    }

    protected function getConversionSetting(){

        $conversion_setting  =[];

        $input_setting  =   AccountSetting::wherePath('conversion_input_setting')->first();
        $input_setting = json_decode($input_setting->value,true);
        $keys_main_info = [];
        $keys_custom_info = [];
        foreach($input_setting as $input){
            if(in_array($input['name'], ['customer_name','customer_phone','customer_address'])){
                $keys_main_info[$input['name']] = $input;
            }else{
                $keys_custom_info[$input['input_code']] = $input;
            }
        }
        $left_class = '';
        $conversion_detail_header = [
            'sku'=> 'Sản phẩm',
            'customer_name'=>$keys_main_info['customer_name']['label'],
            'customer_phone'=>$keys_main_info['customer_phone']['label'],
            'customer_address'=>$keys_main_info['customer_address']['label']
        ];
        $conversion_setting_header = [

            [
                'text'=> 'Ngày đặt',
                'value'=>'order_date',
                'class'=> $left_class,
                'width'=> '100'
            ],
            [
                'text'=> 'Chi tiết',
                'value'=>'detail_order',
                'width'=> 100,
                'sortable'=> false
            ],
            [
                'text'=> 'Sản phẩm',
                'value'=>'sku',
                'class'=> $left_class
            ],
            [
                'text'=> 'Link',
                'value'=>'link',
                'class'=> $left_class
            ],
            [
                'text'=> $keys_main_info['customer_name']['label'],
                'value'=>'customer_name',
                'class'=>$left_class
            ],
            [
                'text'=> $keys_main_info['customer_phone']['label'],
                'value'=>'customer_phone',
                'class'=> $left_class
            ],
            [
                'text'=> $keys_main_info['customer_address']['label'],
                'value'=>'customer_address',
                'class'=> $left_class,
                'width'=>'300'
            ],
        ];
        $conversion_setting['details_item'] = [

            [
                'text'=> 'Ngày đặt',
                'value'=>'order_date',

            ],
            [
                'text'=> 'Sản phẩm',
                'value'=>'sku',
            ],
            [
                'text'=> 'Link',
                'value'=>'link',
            ],
            [
                'text'=> $keys_main_info['customer_name']['label'],
                'value'=>'customer_name',
            ],
            [
                'text'=> $keys_main_info['customer_phone']['label'],
                'value'=>'customer_phone',
            ],
            [
                'text'=> $keys_main_info['customer_address']['label'],
                'value'=>'customer_address',
                'width'=>'300'
            ],


        ];

        foreach ($keys_custom_info as $key => $value) {
            $conversion_setting_header[] = [

                'text'=> $value['label'],
                'value'=> $value['input_code'],
                'class'=> $left_class,
                'sortable'=> false
            ];
             $conversion_detail_header[$value['input_code']] = $value['label'];
             $conversion_setting['details_item'][] = [
                'text'=> $value['label'],
                'value'=> $value['input_code'],
             ];
        }
        $conversion_setting_header[] = [
            'text'=> 'Tag',
            'value'=> 'tag',
            'class'=> $left_class,
            'sortable'=> false
        ];
        // customer action

        $right_class = '';
        $conversion_setting_header[] = [
            'text'=> 'Đơn hàng',
            'value'=>'order_code',

            'class'=> $right_class,
            'sortable'=> true
        ];
        $conversion_setting_header[] = [
            'text'=> 'Trạng thái',
            'value'=>'status',
            'width'=> 100,
            'class'=> $right_class,
            'sortable'=> true
        ];

        $conversion_setting_header[] = [
            'text'=> 'Ghi chú',
            'value'=>'order_note',
            'width'=> 200,
            'class'=> $right_class,
            'sortable'=> false
        ];


        $conversion_setting_header[] = [
            'text'=> 'Nhân viên',
            'value'=>'employ',
            'width'=> 100,
            'class'=> $right_class,
            'sortable'=> false
        ];


        $conversion_setting['conversion_setting_header'] = $conversion_setting_header;
        $conversion_setting['conversion_detail_header'] = $conversion_detail_header;

        // setting input select
        // status setting
        foreach(['conversion_status_setting','conversion_employ'] as $setting_code){

            $setting  =   AccountSetting::wherePath($setting_code)->first();
            $setting = json_decode($setting->value,true);
            $stg = [];
            foreach($setting as $st){
                $stg[] = [
                    'value'=> $st['value'],
                    'text'=> $st['label']
                ];
            }
            $conversion_setting[$setting_code] = $stg;
        }



        $account_info  = [
            'account_id'=> $this->account_id,
            'text'=> 'fukkkkk'
        ];
        $token = base64_encode(json_encode($account_info));

        $api_url = url('/api/websiteconversion/store/'.$token);

        $conversion_setting['conversion_url'] = $api_url;
        //conversion input setting

        $cv_setting = AccountSetting::wherePath('conversion_input_setting')->first();
        $conversion_setting['conversion_input_setting']   = json_decode($cv_setting->value,true);

        //status
        $cv_setting = AccountSetting::wherePath('conversion_status_setting')->first();
        $conversion_setting['conversion_status_setting']   = json_decode($cv_setting->value,true);

        $cv_setting = AccountSetting::wherePath('conversion_employ')->first();
        $conversion_setting['conversion_employ']   = json_decode($cv_setting->value,true);


        $conversion_setting['all_tag'] = json_decode(AccountSetting::wherePath('conversion_tag')->first()->value,true);


        return $conversion_setting;

    }




    public function getAccountSetting($controller = ''){
        $account_setting = [];
        $account_setting['account_id']  = \Session::get('account_id');
        $all_user  = DB::table('user_accounts as user_accounts')
                        ->select('users.name as name','user_accounts.*', 'users.email as email','user_accounts.status as status')
                        ->join('users as users', 'user_accounts.user_id', '=', 'users.id')
                        ->where('user_accounts.status','=','1')
                        ->where('user_accounts.account_id',$this->account_id)->get()->toArray();


        $user_options = [];
        $user_options_select = [];
        foreach($all_user as $user){
            $user_options[$user->user_id] = $user->name;
            $user_options_select[] = [
                'value'=> $user->user_id,
                'text'=> $user->name
            ];
        }
        $account_setting['all_user'] = $user_options_select;
        $account_setting['type_attribute']  = $this->getAttributeType();
        // attribute_product

        $all_attribute = ObjectAttribute::with('options')->where('object_type',ObjectAttribute::PRODUCT_ATTRIBUTE_TYPE_CODE)->where('enable',1)->orderBy('order')->get()->toArray();
        $account_setting['product_attributes_filter_with_key'] = [];
        $account_setting['attribute_generate_sku'] = [];
        $attribute_base_setting = AccountSetting::where('path','main_attribute_product_setting')->first();

        $attribute_settings = json_decode($attribute_base_setting->value,true);
        $account_setting['product_attributes_filter_with_key'] = [
            'sku'=>[
                'attribute_code'=> 'sku',
                'attribute_type'=> 'text',
                'attribute_label'=> "Mã sản phẩm"
            ],
            'name'=>[
                'attribute_code'=> 'name',
                'attribute_type'=> 'text',
                'attribute_label'=> "Tên sản phẩm"
            ],
            'base_price'=>[
                'attribute_code'=> 'base_price',
                'attribute_type'=> 'number',
                'attribute_label'=> "Giá nhập"
            ],
            'sale_price'=>[
                'attribute_code'=> 'sale_price',
                'attribute_type'=> 'number',
                'attribute_label'=> "Giá bán"
            ],
            'weight'=>[
                'attribute_code'=> 'weight',
                'attribute_type'=> 'number',
                'attribute_label'=> "Trọng lượng"
            ],
            'type_product'=>[
                'attribute_code'=> 'type_product',
                'attribute_type'=> 'select',
                'attribute_label'=> "Kiểu sản phẩm",
                'options'=>[

                  '0' =>'Đơn' ,
                    '1' =>'Có mã phụ'
                ]
            ],
            'link_source'=>[
                'attribute_code'=> 'link_source',
                'attribute_type'=> 'text',
                'attribute_label'=> "Nguồn hàng"
            ],
        ];

        foreach($all_attribute as $key=>$attribute){
            $options = [ ];
            $options_with_key = [];
            foreach($attribute['options'] as $opt){
                $options_with_key[$opt['id']]  = $opt['value'];
                $options[] = [
                    'value'=> $opt['id'],
                    'text'=> $opt['value']
                ];
            }
            if($attribute['attribute_type'] == 'boolean'){
                $options = [

                    ['value'=> '1','text'=>'Yes'],
                    ['value'=> '0','text'=>'No']

                ];
            }
            $all_attribute[$key]['options'] = $options;

            $account_setting['product_attributes_filter_with_key'][$attribute['attribute_code']] = $attribute;
            $account_setting['product_attributes_filter_with_key'][$attribute['attribute_code']]['options'] = $options_with_key;



        }
        $account_setting['product_attributes'] = $all_attribute;

        $account_setting['default_data_product'] = [
            'sku'=>'',
            'id'=> '',
            'base_price'=> '',
            'sale_price'=> '',
            'weight'=> '',
            'name'=>'',
            'child_sku_data'=> [],
            'type_product'=> 0,
            'link_source'=> ''
        ];

        $product_attributes_filter = [
            'sku'=>[
                'attribute_code'=> 'sku',
                'attribute_type'=> 'text',
                'attribute_label'=> "Mã sản phẩm"
            ],
            'name'=>[
                'attribute_code'=> 'name',
                'attribute_type'=> 'text',
                'attribute_label'=> "Tên sản phẩm"
            ],
            'base_price'=>[
                'attribute_code'=> 'base_price',
                'attribute_type'=> 'number',
                'attribute_label'=> "Giá nhập"
            ],
            'sale_price'=>[
                'attribute_code'=> 'sale_price',
                'attribute_type'=> 'number',
                'attribute_label'=> "Giá bán"
            ],
            'weight'=>[
                'attribute_code'=> 'weight',
                'attribute_type'=> 'number',
                'attribute_label'=> "Trọng lượng"
            ],
            'link_source'=>[
                'attribute_code'=> 'link_source',
                'attribute_type'=> 'text',
                'attribute_label'=> "Nguồn nhập"
            ],

            'type_product'=>[
                'attribute_code'=> 'type_product',
                'attribute_type'=> 'select',
                'attribute_label'=> "Kiểu sản phẩm",
                'options'=>[

                    ['value'=> '0','text'=>'Đơn'],
                    ['value'=> '1','text'=>'Có mã phụ']

                ]
            ],
        ];

        $product_header_default_with_key = [

            'sku'=>[
                'value'=> 'sku',
                'text'=> "Mã sản phẩm"
            ],
            'name'=>[
                'value'=> 'name',
                'text'=> "Tên sản phẩm"
            ],
            'image'=>[
                'value'=> 'image',
                'text'=> 'Ảnh sản phẩm'
            ],
            'type_product'=>[
                'value'=> 'type_product',
                'text'=> "Kiểu sản phẩm"
            ],
             'base_price'=>[
                'value'=> 'base_price',
                'text'=> "Giá nhập"
            ],
             'sale_price'=>[
                'value'=> 'sale_price',
                'text'=> "Giá bán"
            ],
            'weight'=>[
                'value'=> 'weight',
                'text'=> "Trọng lượng"
            ],
            'link_source'=>[
                'value'=> 'link_source',
                'text'=> "Nguồn nhập"
            ],
            'links'=>[
                'value'=> 'links',
                'text'=> "Link SP",
                'sortablegit'=> false
            ],


        ];
        $filter_default = [
            'sku'=>null,
            'name'=>null,
            'type_product'=> null,
            'sale_price'=> ['from'=>null,'to'=> null],
            'base_price'=> ['from'=>null,'to'=> null],
            'weight'=> ['from'=>null,'to'=> null],
            'link_source'=> null

        ];
        $attribute_link = [];
        foreach ($all_attribute as $attribute) {
            if($attribute['attribute_type'] == 'link'){
                $attribute_link[] = $attribute;
            }
            $account_setting['default_data_product'][$attribute['attribute_code']] = '';
            if($attribute['attribute_type'] == 'multiselect'){
                $account_setting['default_data_product'][$attribute['attribute_code']] = [];
            }
            if($attribute['show_on_filter']){
                $product_attributes_filter[$attribute['attribute_code']] = $attribute;
            }
            if($attribute['show_on_filter']){
                $filter_default[$attribute['attribute_code']] = null;

                if($attribute['attribute_type'] == 'date'){
                    $filter_default[$attribute['attribute_code']] = ['from'=>null,'to'=>null];
                }
                if($attribute['attribute_type'] == 'number'){
                    $filter_default[$attribute['attribute_code']] = ['from'=>null,'to'=>null];
                }
            }
            if($attribute['show_on_list']){
                $product_header_default_with_key[$attribute['attribute_code']]= [
                    'value'=> $attribute['attribute_code'],
                    'text'=> $attribute['attribute_label']
                ];
            }
            if($attribute['attribute_type'] == 'select' || $attribute['attribute_type'] == 'multiselect'){
                $account_setting['attribute_generate_sku'][] = $attribute;
            }

        }

        $product_header_default_with_key['action'] =  [
                'value'=> 'action',
                'text'=>'Actions'
        ];

        foreach($attribute_settings as $key=> $stt){
            if(isset($product_attributes_filter[$key])){
                $product_attributes_filter[$key]['attribute_label'] = $stt['label'];
            }
            if(isset($product_header_default_with_key[$key])){
                $product_header_default_with_key[$key]['text'] = $stt['label'];
            }
            if(!$stt['show_on_filter']){
                unset($product_attributes_filter[$key]);
            }

            if(!$stt['show_on_list']){
                unset($product_header_default_with_key[$key]);
            }
        }

        $account_setting['attribute_link_product'] = $attribute_link;


        $account_setting['product_attributes_filter'] = array_values($product_attributes_filter);
        $account_setting['filter_default'] = $filter_default;

        $account_setting['product_header_default'] = array_values($product_header_default_with_key);
        $account_setting['product_header_default_with_key']  = $product_header_default_with_key;

        $account_setting['attribute_product_default'] = $attribute_settings;

        // Attribute order
        // shipping default
        $shipping_default   =   AccountSetting::wherePath('shipping_default')->first();
        $shipping_default = $shipping_default->value;
        $account_setting['shipping_default'] = $shipping_default;
        $all_attribute = ObjectAttribute::with('options')->where('object_type',ObjectAttribute::ORDER_ATTRIBUTE_TYPE_CODE)->where('enable',1)->orderBy('order')->get()->toArray();
        $account_setting['order_attributes_filter_with_key'] = [];
        $order_status_options_setting =   AccountSetting::wherePath('order_status_options')->first();

        $order_status_options = json_decode($order_status_options_setting->value,true);
        $account_setting['order_status_options_setting'] =[];
        $account_setting['order_status_options'] = [];
        $order_opt = [];
        $opt_stt_filter = [];
        $attribute_base_setting = AccountSetting::wherePath('main_attribute_order_setting')->first();
        $attribute_settings = json_decode($attribute_base_setting->value,true);
        $account_setting['quick_filter_status_tracking'] = [
            ['value'=> 0,'label'=>'Tất cả','color'=>'#fff']
        ];
        foreach($order_status_options as $opt){
            if($opt['enable']){
                $order_opt[$opt['value']] = $opt['label'];

                $account_setting['order_status_options'][] = ['value'=> $opt['value'],'text'=> $opt['label']];
                $opt_stt_filter[] = [
                    'value'=> $opt['value'],
                    'text'=> $opt['label']

                ];
                if(in_array($opt['value'], Order::getTrackingStatus())){
                    $account_setting['quick_filter_status_tracking'][] = $opt;
                }
            }
            $account_setting['order_status_options_setting'][$opt['value']] = $opt;
        }
        $account_setting['quick_filter_status_tracking'][] =    ['value'=> 'other','label'=>'Khác','color'=>'#fff'] ;
        $account_setting['order_attributes_filter_with_key'] = [
            'customer_name'=>[
                'attribute_code'=> 'customer_name',
                'attribute_type'=> 'text',
                'attribute_label'=> "Tên khách hàng"
            ],
            'customer_phone'=>[
                'attribute_code'=> 'customer_phone',
                'attribute_type'=> 'text',
                'attribute_label'=> "Số điện thoại"
            ],
            'customer_address'=>[
                'attribute_code'=> 'customer_address',
                'attribute_type'=> 'text',
                'attribute_label'=> "Địa chỉ"
            ],
            'order_code'=>[
                'attribute_code'=> 'order_code',
                'attribute_type'=> 'text',
                'attribute_label'=> "Mã đơn hàng"
            ],
            'order_status'=>[
                'attribute_code'=> 'order_status',
                'attribute_type'=> 'select',
                'attribute_label'=> "Trạng thái đơn",
                'options'=>$order_opt
            ],
            'user_id'=>[
                'attribute_code'=> 'user_id',
                'attribute_type'=> 'select',
                'attribute_label'=> "Nhân viên",
                'options'=>$user_options
            ],
            'order_date'=>[
                'attribute_code'=> 'order_date',
                'attribute_type'=> 'date',
                'attribute_label'=> "Ngày tạo đơn"
            ],
            'customer_address'=>[
                'attribute_code'=> 'customer_address',
                'attribute_type'=> 'text',
                'attribute_label'=> "Địa chỉ"
            ],
            'tracking_number'=>[
                'attribute_code'=> 'tracking_number',
                'attribute_type'=> 'text',
                'attribute_label'=> "Mã vận đơn"
            ],
            'form_purchase_id'=>[
                'attribute_code'=> 'form_purchase_id',
                'attribute_type'=> 'text',
                'attribute_label'=> "Phiếu xuất"
            ],
             'is_created_form_purchase'=>[
                'attribute_code'=> 'is_created_form_purchase',
                'attribute_type'=> 'select',
                'attribute_label'=> "Tạo phiếu xuất",
                'options'=> [0=> "No",1=> 'Yes']
            ],

            'tracking_created'=>[
                'attribute_code'=> 'tracking_created',
                'attribute_type'=> 'date',
                'attribute_label'=> "Ngày gửi vận chuyển"
            ],
            'order_grand_total'=>[
                'attribute_code'=> 'order_grand_total',
                'attribute_type'=> 'number',
                'attribute_label'=> "Tổng thanh toán"
            ],
            'order_sub_total'=>[
                'attribute_code'=> 'order_sub_total',
                'attribute_type'=> 'number',
                'attribute_label'=> "Tiền hàng"
            ],

            'order_shipping'=>[
                'attribute_code'=> 'order_shipping',
                'attribute_type'=> 'number',
                'attribute_label'=> "Tiền ship"
            ],
            'order_discount'=>[
                'attribute_code'=> 'order_discount',
                'attribute_type'=> 'number',
                'attribute_label'=> "Tiền điều chỉnh"
            ],

        ];

        if($controller == 'tracking'){
            $list_trans_option = [

            ];
            $list_trans_opt = [];
            foreach($this->getListtrans() as $trans){
                $list_trans_option[$trans['id']] = $trans['trans_name'];
                $list_trans_opt[]  = [
                    'value'=> $trans['id'],
                    'text'=> $trans['trans_name']
                ];
            }

            $addition  = [
                'tracking_type'=>[
                    'attribute_code'=> 'tracking_type',
                    'attribute_type'=> 'select',
                    'attribute_label'=> "Tài khoản vận chuyển",
                    'options'=> $list_trans_option
                ],
                'cod_checked'=>[
                    'attribute_code'=> 'cod_checked',
                    'attribute_type'=> 'select',
                    'attribute_label'=> "Đối soát",
                    'options'=> [
                        '0'=> 'Chưa đối soát',
                        '1'=> 'Đã đối soát'
                    ]
                ],
                'shipping_real'=>[
                    'attribute_code'=> 'shipping_real',
                    'attribute_type'=> 'number',
                    'attribute_label'=> "Phí vận chuyển"
                ],

                'pick_money'=>[
                    'attribute_code'=> 'pick_money',
                    'attribute_type'=> 'number',
                    'attribute_label'=> "COD"
                ],
                'cod_received'=>[
                    'attribute_code'=> 'cod_received',
                    'attribute_type'=> 'number',
                    'attribute_label'=> "Tiền đối soát"
                ],
            ];
            $account_setting['order_attributes_filter_with_key'] = array_merge($account_setting['order_attributes_filter_with_key'],$addition);
        }

        foreach($all_attribute as $key=>$attribute){
            $options = [ ];
            $options_with_key = [];
            foreach($attribute['options'] as $opt){
                $options_with_key[$opt['id']]  = $opt['value'];
                $options[] = [
                    'value'=> $opt['id'],
                    'text'=> $opt['value']
                ];
            }
            if($attribute['attribute_type'] == 'boolean'){
                $options = [

                    ['value'=> '1','text'=>'Yes'],
                    ['value'=> '0','text'=>'No']

                ];
            }
            $all_attribute[$key]['options'] = $options;
            if($attribute['show_on_filter']){
                $account_setting['order_attributes_filter_with_key'][$attribute['attribute_code']] = $attribute;
                $account_setting['order_attributes_filter_with_key'][$attribute['attribute_code']]['options'] =$options_with_key;
            }
            if($attribute['attribute_code'] == 'tracking_status'){
                $account_setting['tracking_status_options'] = $options;

            }
        }
        $account_setting['order_attributes'] = $all_attribute;

        $account_setting['default_data_order'] = [
            'order_code'=>'',
            'id'=> '',
            'order_status'=> Order::ORDER_STATUS_NEW,
            'customer_name'=> '',
            'customer_address'=>'',
            'user_id'=> auth()->user()->id,
            'district'=>'',
            'province'=>'',
            'ward'=> '',
            'customer_phone'=> [],
            'order_date'=> '',
            'tracking_number'=>'',
            'form_purchase_id'=>  '',
            'is_created_form_purchase'=> 0,
            'order_grand_total'=> $shipping_default,
            'order_sub_total'=> 0,
            'order_shipping'=> $shipping_default,
            'order_discount'=>0
        ];

        $order_attributes_filter = [
            'customer_name'=>[
                'attribute_code'=> 'customer_name',
                'attribute_type'=> 'text',
                'attribute_label'=> "Tên khách hàng"
            ],
            'customer_phone'=>[
                'attribute_code'=> 'customer_phone',
                'attribute_type'=> 'text',
                'attribute_label'=> "Số điện thoại"
            ],
            'customer_address'=>[
                'attribute_code'=> 'customer_address',
                'attribute_type'=> 'text',
                'attribute_label'=> "Địa chỉ"
            ],
            'order_code'=>[
                'attribute_code'=> 'order_code',
                'attribute_type'=> 'text',
                'attribute_label'=> "Mã đơn hàng"
            ],
             'user_id'=>[
                'attribute_code'=> 'user_id',
                'attribute_type'=> 'select',
                'attribute_label'=> "Nhân viên",
                'options'=>$user_options_select
            ],
            'order_status'=>[
                'attribute_code'=> 'order_status',
                'attribute_type'=> 'select',
                'attribute_label'=> "Trạng thái đơn",
                'options'=>$opt_stt_filter
            ],
            'order_date'=>[
                'attribute_code'=> 'order_date',
                'attribute_type'=> 'date',
                'attribute_label'=> "Ngày tạo đơn"
            ],

            'tracking_number'=>[
                'attribute_code'=> 'tracking_number',
                'attribute_type'=> 'text',
                'attribute_label'=> "Mã vận đơn"
            ],
            'is_created_form_purchase'=>[
                'attribute_code'=> 'is_created_form_purchase',
                'attribute_type'=> 'select',
                'attribute_label'=> "Tạo phiếu xuất",
                'options'=> [
                    ['value'=> 0,'text'=> 'No'],['value'=> 1,'text'=> "Yes"]
                ]
            ],
            'order_grand_total'=>[
                'attribute_code'=> 'order_grand_total',
                'attribute_type'=> 'number',
                'attribute_label'=> "Tổng thanh toán"
            ],
             'order_sub_total'=>[
                 'attribute_code'=> 'order_sub_total',
                 'attribute_type'=> 'number',
                 'attribute_label'=> "Tiền hàng"
             ],

             'order_shipping'=>[
                'attribute_code'=> 'order_shipping',
                'attribute_type'=> 'number',
                 'attribute_label'=> "Tiền ship"
             ],
             'order_discount'=>[
                 'attribute_code'=> 'order_discount',
                 'attribute_type'=> 'number',
                 'attribute_label'=> "Tiền điều chỉnh"
             ],
              'tracking_created'=>[
                    'attribute_code'=> 'tracking_created',
                    'attribute_type'=> 'date',
                    'attribute_label'=> "Ngày gửi vận chuyển"
                ]
        ];
        if($controller == 'tracking'){
            $addition  = [
                'tracking_type'=>[
                    'attribute_code'=> 'tracking_type',
                    'attribute_type'=> 'select',
                    'attribute_label'=> "Tài khoản vận chuyển",
                    'options'=>$list_trans_opt
                ],
                'cod_checked'=>[
                    'attribute_code'=>'cod_checked',
                    'attribute_type'=>'select',
                    'attribute_label'=>'Đối soát',
                    'options'=> [
                        [
                            'value'=> 1,
                            'text'=> 'Đã đối soát',
                        ],
                        [
                            'value'=> 0,
                            'text'=> 'Chưa đối soát',
                        ]
                    ]
                ],



            ];
            $order_attributes_filter = array_merge($order_attributes_filter,$addition);
        }

        $order_header_default_with_key = [

            'order_code'=>[
                'value'=> 'order_code',
                'text'=> "Mã đơn hàng",
                'width'=> 150
            ],
            'order_status'=>[
                'value'=> 'order_status',
                'text'=> "Trạng thái đơn hàng"    ,
                'width'=> 150
            ],
            'customer_name'=>[
                'value'=> 'customer_name',
                'text'=> 'Tên khách hàng',
                'width'=> 150
            ],
            'customer_address'=>[
                'value'=> 'customer_address',
                'text'=> "Địa chỉ"    ,
                'width'=> 500
            ],
             'customer_phone'=>[
                'value'=> 'customer_phone',
                'text'=> "Số ĐT"    ,
                'width'=> 150
            ],
             'order_date'=>[
                'value'=> 'order_date',
                'text'=> "Ngày tạo đơn"    ,
                'width'=> 150
            ],
            'user_id'=>[
                'value'=> 'user_id',
                'text'=> "Nhân viên",
                'width'=> 100
            ],
             'tracking_number'=>[
                'value'=> 'tracking_number',
                'text'=> "Mã vận đơn"    ,
                'width'=> 150
            ],
            'form_purchase_id'=>[
                'value'=> 'form_purchase_id',
                'text'=> 'Phiếu xuất',
                'width'=> 150
            ],
            'is_created_form_purchase'=>[
                'value'=> 'is_created_form_purchase',
                'text'=> 'Tạo phiếu xuất',
                'width'=> 150
            ],

             'order_grand_total'=>[
                'value'=> 'order_grand_total',
                'text'=> "Tổng thanh toán"   ,
                'width'=> 150
            ],
            'qty_total'=>[
                'value'=> 'qty_total',
                'text'=> "Số lượng"    ,
                'width'=> 100
            ],
            'weight_total'=>[
                'value'=> 'weight_total',
                'text'=> "Trọng lượng"    ,
                'width'=> 100
            ],
            'trans_address'=>[
                'value'=> 'trans_address',
                'text'=> "Xã/Huyện/Tỉnh"    ,
                'width'=> 200
            ],
             'order_sub_total'=>[
                'value'=> 'order_sub_total',
                'text'=> "Tiền hàng"    ,
                'width'=> 150
            ],
             'order_shipping'=>[
                'value'=> 'order_shipping',
                'text'=> "Phí vận chuyển"    ,
                'width'=> 150
            ],
             'order_discount'=>[
                'value'=> 'order_discount',
                'text'=> "Chiết khấu"    ,
                'width'=> 150
            ],
            'tracking_created'=>[
                     'value'=> 'tracking_created',
                    'text'=> 'Ngày gửi vận chuyển',
                'width'=> 150
                ],

        ];
        if($controller == 'tracking'){
            $addition  = [
                'tracking_type'=>[
                        'value'=> 'tracking_type',
                        'text'=> 'Tài khoản vận chuyển',
                'width'=> 150
                ],

                'shipping_real'=>[
                    'value'=> 'shipping_real',
                    'text'=> 'Phí vận chuyển',
                'width'=> 150
                ],

                'cod_checked'=>[
                        'value'=> 'cod_checked',
                        'text'=> 'Đối soát',
                'width'=> 100
                ],

                'pick_money'=>[
                     'value'=> 'pick_money',
                    'text'=> 'COD',
                'width'=> 150
                ],
                'cod_received'=>[
                     'value'=> 'cod_received',
                    'text'=> 'Tiền đối soát',
                'width'=> 150
                ],
                'cod_missing'=>[
                    'value'=> 'cod_missing',
                    'text'=> 'Lệch đối soát',
                    'width'=> 150
                ],

                'user_note'=>[
                     'value'=> 'user_note',
                    'text'=> 'Ghi chú NV',
                'width'=> 100
                ],
                'fulladdress'=>[
                    'value'=> 'fulladdress',
                    'text'=>'Thông tin KH',
                    'width'=> 150,
                    'sortable'=> false
                ]

            ];
            $order_header_default_with_key = array_merge($order_header_default_with_key,$addition);
        }
        $filter_default = [
            'order_code'=>null,
            'order_status'=>null,
            'customer_name'=> null,
            'customer_address'=> null,
            'user_id'=> null,
            'customer_phone'=> null,
            'order_date'=> ['from'=>null,'to'=>null],
            'tracking_number'=> null,
            'form_purchase_id'=> null,
            'is_created_form_purchase'=> null,
            'order_grand_total'=> ['from'=>null,'to'=> null],
            'order_sub_total'=> ['from'=>null,'to'=> null],
            'order_shipping'=> ['from'=>null,'to'=> null],
            'tracking_created'=>['from'=>null,'to'=> null],
            'order_discount'=> ['from'=>null,'to'=> null]


        ];
        if($controller == 'tracking'){
            $addition  = [
                'tracking_type'=>null,
                'shipping_real'=>['from'=>null,'to'=> null],

                'pick_money'=>['from'=>null,'to'=> null],
                'cod_received'=>['from'=>null,'to'=> null],
                'cod_checked'=> null

            ];
            $filter_default = array_merge($filter_default,$addition);
        }
        foreach ($all_attribute as $attribute) {
            $account_setting['default_data_order'][$attribute['attribute_code']] = '';
            if($attribute['attribute_type'] == 'multiselect'){
                $account_setting['default_data_order'][$attribute['attribute_code']] = [];
            }
            if($attribute['show_on_filter']){
                $order_attributes_filter[] = $attribute;
                $filter_default[$attribute['attribute_code']] = null;
                if($attribute['attribute_type'] == 'date'){
                    $filter_default[$attribute['attribute_code']] = ['from'=>null,'to'=>null];
                }
                if($attribute['attribute_type'] == 'number'){
                    $filter_default[$attribute['attribute_code']] = ['from'=>null,'to'=>null];
                }
            }
            if($attribute['show_on_list']){
                $order_header_default_with_key[$attribute['attribute_code']]= [
                    'value'=> $attribute['attribute_code'],
                    'text'=> $attribute['attribute_label'],
                    'width'=> '150'
                ];
            }
        }
        $order_header_default_with_key['order_item'] =  [
                 'value'=> 'order_item',
                'text'=>'Sản phẩm'
        ];
        foreach($attribute_settings as $key=> $stt){
            if(isset($order_attributes_filter[$key])){
                $order_attributes_filter[$key]['attribute_label'] = $stt['label'];
            }
            if(isset($order_header_default_with_key[$key])){
                $order_header_default_with_key[$key]['text'] = $stt['label'];
            }
            if(!$stt['show_on_filter']){
                unset($order_attributes_filter[$key]);
            }

            if(!$stt['show_on_list']){
                unset($order_header_default_with_key[$key]);
            }
        }

        $account_setting['order_attributes_filter'] = array_values($order_attributes_filter);
        $account_setting['order_filter_default'] = $filter_default;

        $account_setting['order_header_default'] = array_values($order_header_default_with_key);
        $account_setting['order_header_default_with_key']  = $order_header_default_with_key;
        $account_setting['attribute_order_default'] = $attribute_settings;


        // List shippment

        $account_setting['list_trans'] = $this->getListtrans();
        // list warehouse
        $list_warehouse   =   AccountSetting::wherePath('warehouse_list')->first();
        if($list_warehouse){
             $list_warehouse = json_decode($list_warehouse->value,true);
         }else{
            $list_warehouse = [];
         }

        $account_setting['list_warehouse'] = $list_warehouse;



        return $account_setting;

    }
    public   function convertname($str) {
        $str = preg_replace("/(à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ)/", 'a', $str);
        $str = preg_replace("/(è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ)/", 'e', $str);
        $str = preg_replace("/(ì|í|ị|ỉ|ĩ)/", 'i', $str);
        $str = preg_replace("/(ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ)/", 'o', $str);
        $str = preg_replace("/(ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ)/", 'u', $str);
        $str = preg_replace("/(ỳ|ý|ỵ|ỷ|ỹ)/", 'y', $str);
        $str = preg_replace("/(đ)/", 'd', $str);
        $str = preg_replace("/(À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ)/", 'A', $str);
        $str = preg_replace("/(È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ)/", 'E', $str);
        $str = preg_replace("/(Ì|Í|Ị|Ỉ|Ĩ)/", 'I', $str);
        $str = preg_replace("/(Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ)/", 'O', $str);
        $str = preg_replace("/(Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ)/", 'U', $str);
        $str = preg_replace("/(Ỳ|Ý|Ỵ|Ỷ|Ỹ)/", 'Y', $str);
        $str = preg_replace("/(Đ)/", 'D', $str);
        $str = preg_replace("/(\“|\”|\‘|\’|\,|\!|\&|\;|\@|\#|\%|\~|\`|\=|\_|\'|\]|\[|\}|\{|\)|\(|\+|\^)/", '_', $str);
        $str = preg_replace("/( )/", '_', $str);
        $str = strtolower($str);
        return $str;
    }
}
