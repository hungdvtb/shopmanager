<?php

namespace App\Http\Controllers\Admin;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Model\AccountSetting;
use DB;
use App\Account;
use App\Model\Role;
class DashboardController extends AdminController
{




  public function index()
    {


      $account_setting = $this->getAccountSetting();
        $account_setting['current_user'] = auth()->user();
        $account_setting['account_info'] = Account::find(\Session::get('account_id'));
      $inventory_setting = $this->getSetting();
        $account_setting['menu_bar'] = $this->getMenuBar();
        $account_setting['all_rules'] = $this->getAllrule();
        $account_setting['rules_available'] = Role::ROLE_AVAIABLE;
        $account_setting = $account_setting + $inventory_setting;
        $account_setting['conversion_setting'] = $this->getConversionSetting();
        $all_product_data  = $this->getAllProduct();
        $account_setting['all_product'] = $all_product_data['options_array'];
        $account_setting['all_product_data'] = $all_product_data['for_autocomplete'];
        $account_setting['tracking_setting'] = $this->getAccountSetting('tracking');
        $account_setting['base_attribute'] = [];
        $account_setting['datadistrict'] = $this->getdatadistrict();
        foreach (['product','order'] as $type ) {
            $base_attribute = AccountSetting::wherePath('main_attribute_'.$type.'_setting')->first();
            $base_attribute = json_decode($base_attribute->value,true);
            $account_setting['base_attribute'][$type] = $base_attribute;
        }
        $order_status = AccountSetting::wherePath('order_status_options')->first();

        $account_setting['order_status'] = json_decode($order_status->value,true);



      return view('admin.dashboard')->with(compact('account_setting')); //
    }

    public function getAllrule(){
         $user  = auth()->user();
        $rules = [];
        foreach($user->getAllPermissions()->toArray() as $permission){

            $rules[] = $permission['name'];
        }
        return $rules;
    }
    public function getMenuBar(){
       $rules = $this->getAllrule();
        $default_menu =  array (



                              array (
                                'icon' => 'mdi-cog',
                                'title' => 'setting_title',
                                'group' => '',
                                'children' =>
                                array (

                                  array (
                                    'text' => true,
                                    'title' => 'Người dùng',
                                    'to' => 'setting/user',
                                  ),

                                  array (
                                    'text' => true,
                                    'title' => 'Thuộc tính sản phẩm/đơn hàng',
                                    'to' => 'setting/attribute',
                                  ),

                                  array (
                                    'text' => true,
                                    'title' => 'Lead',
                                    'to' => 'setting/lead',
                                  ),

                                  array (
                                    'text' => true,
                                    'title' => 'Vận chuyển',
                                    'to' => 'setting/tracking',
                                  ),

                                  array (
                                    'text' => true,
                                    'title' => 'Kho hàng',
                                    'to' => 'setting/warehouse',
                                  ),
                                ),
                              ),

                              array (
                                'icon' => 'mdi-clipboard-outline',
                                'title' => 'product',
                                'to' => '/product',
                              ),

                              array (
                                'icon' => 'mdi-cart',
                                'title' => 'order',
                                'group' => '',
                                'children' =>
                                array (

                                  array (
                                    'text' => true,
                                    'title' => 'ordermanager',
                                    'to' => 'order',
                                  ),
                                  1 =>
                                  array (
                                    'text' => true,
                                    'title' => 'orderlead',
                                    'to' => 'orderlead',
                                  ),

                                  array (
                                    'text' => true,
                                    'title' => 'ordertracking',
                                    'to' => 'ordertracking',
                                  ),
                                ),
                              ),

                              array (
                                'icon' => 'mdi-warehouse',
                                'title' => 'warehousetitle',
                                'to' => '/warehouse',
                              ),

                              array (
                                'icon' => 'mdi-chart-line',
                                'title' => 'Marketing',
                                'to' => '/marketing',
                              ),

                              array (
                                'icon' => 'mdi-chart-areaspline',
                                'title' => 'Báo cáo/Thống kê',
                                'group' => '',
                                'children' =>
                                array (

                                  // array (
                                  //   'text' => true,
                                  //   'title' => 'Thống kê doanh số',
                                  //   'to' => 'report/custom',
                                  // ),

                                  array (
                                    'text' => true,
                                    'title' => 'Hàng bán theo ngày',
                                    'to' => 'report/sale',
                                  ),

                                  array (
                                    'text' => true,
                                    'title' => 'Theo dõi đặt hàng',
                                    'to' => 'report/qty',
                                  ),

                                  array (
                                    'text' => true,
                                    'title' => 'Lãi lỗ sản phẩm theo ngày',
                                    'to' => 'report/saleproduct',
                                  ),

                                  array (
                                    'text' => true,
                                    'title' => 'Thống kê kho',
                                    'to' => 'report/stock',
                                  ),
                                ),
                              ),
                            );
        $draw_menu = [
             array (
                                'icon' => 'mdi-view-dashboard',
                                'title' => 'dashboard',
                                'to' => '/',
                              )
        ];
        foreach($default_menu as $key=> $menu){
            if(isset($menu['to']) && $menu['to']){
                $to  = substr($menu['to'], 0,1) == '/' ? ltrim($menu['to'],'/') : $menu['to'];
                if(in_array($to,$rules)){
                    $draw_menu[] = $menu;
                }
            }else{
                $child_menu = $menu['children'];
                $childs = [];

                $new_menu = $menu;
                $new_menu['children'] = [];
                foreach($child_menu as $key_child=> $child){
                    $to  = substr($child['to'], 0,1) == '/' ? ltrim($child['to'],'/') : $child['to'];
                     if(isset($child['to']) && $child['to']){
                        if(in_array($to,$rules)){
                            $new_menu['children'][] = $child;
                        }
                    }
                }
                if(count($new_menu['children'])){
                    $draw_menu[]  = $new_menu;
                }
            }
        }
        return $draw_menu;
    }

    public function salemonth(Request $request){
        $data_month = [];

        foreach(range(1,12) as $month){

            $month = $month > 9 ? $month : '0'.$month;
            $dt = [];
            $dt['key'] = 'month_'.$month;

            $dt['start'] = date("Y-$month-01 00:00:00");
            $dt['end'] = date("Y-m-t 23:59:59",strtotime($dt['start']));
            $data_month[] = $dt;
        }

        // get sale totol of month
        $list = DB::table($this->prefix.'order as order_table')->where('order_table.order_date','>=',date('Y-01-01 00:00:00'))->where('order_table.order_date','<=',date('Y-12-31 23:59:59'))->where('order_table.is_deleted',0);
        foreach($data_month as $month){
            $select = 'SUM(CASE WHEN order_table.order_date >= "'. $month['start'].'" AND order_table.order_date <= "'. $month['end'].'" THEN order_table.order_grand_total ELSE 0 END  ) as '.$month['key'];
            $list->addSelect(DB::raw($select));
        }
        $list =  $list->first();
        $list = json_decode(json_encode($list),true);
        $dt = [];
        foreach($data_month as $month){

            $dt[] = $list[$month['key']];
        }
        $datas['datamonth'] = $dt;


        // By day of month;

        $data_date = [];
        foreach(range(1,date('t')) as $day){
            $dt = [];
            $day  = $day > 9 ? $day : '0'.$day;
            $dt['key'] = 'day_'.$day;
            $dt['start'] = date("Y-m-$day 00:00:00");
            $dt['end'] = date("Y-m-$day 23:59:59");
            $data_date[] = $dt;

        }

        $list = DB::table($this->prefix.'order as order_table')->where('order_table.order_date','>=',date('Y-m-01 00:00:00'))->where('order_table.order_date','<=',date('Y-m-t 23:59:59'))->where('order_table.is_deleted',0);
        foreach($data_date as $date){
            $select = 'SUM(CASE WHEN order_table.order_date >= "'. $date['start'].'" AND order_table.order_date <= "'. $date['end'].'" THEN order_table.order_grand_total ELSE 0 END  ) as '.$date['key'];
            $list->addSelect(DB::raw($select));
        }
        $list =  $list->first();
        $list = json_decode(json_encode($list),true);
        $dt = [];
        foreach($data_date as $date){

            $dt[] = $list[$date['key']];
        }
        $datas['datadate'] = $dt;


        // Data today

        $list = DB::table($this->prefix.'order as order_table')->where('order_table.order_date','>=',date('Y-m-d 00:00:00'))->where('order_table.order_date','<=',date('Y-m-d 23:59:59'))->where('order_table.is_deleted',0);
        $select = 'COALESCE(SUM(order_table.order_grand_total),0) as sale_total';
        $list->addSelect(DB::raw($select));

        $select = 'COUNT(order_table.id) as order_total';
        $list->addSelect(DB::raw($select));
        $list =  $list->first();
        $list = json_decode(json_encode($list),true);
        $datas['data_today'] = $list;
        return response()->json($datas, 200, [], JSON_NUMERIC_CHECK);

    }
}
