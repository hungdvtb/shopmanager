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
use App\Model\Product;
use App\Model\Inventory;
use App\Model\AdsData;
use App\Model\Ads;
use Carbon\Carbon;
use Excel;
use App\Imports\DataImportFactory;
use Illuminate\Support\Facades\Storage;
use App\Model\ImportData;
use App\Model\AccountSetting;
class AdsController extends Controller
{


	protected $validate_import_header = [
		'bat_dau_bao_cao'=> 'Bắt đầu báo cáo',
         'id_chien_dich'=> 'Id chiến dịch',
        'ten_chien_dich'=> 'Tên chiến dịch'
	];
    public function datalist(){
        $all_product = $this->getAllProduct();
        return view('admin.ads.datalist')->with(compact('all_product'));
    }


    public function initproduct(Request $request){
        $ids = $request->input('ids',[]);
        $sku = $request->input('sku');
        Ads::whereIn('id_camp',$ids)->update(['sku'=> $sku]);
        return [];
    }

    public function list(Request $request){

        $type_list = $request->input('type_list');
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy','created_date'); //Index
        $orderByDir = $request->input('sortDesc', 'desc');
        $quicksearch = $request->input('search');
        $page = $request->input('page',1) - 1;


       if($type_list){
            $list = DB::table($this->prefix.'budget_ads_data as main_table')->select('main_table.*');

            //$list->addSelect('ads_camp_data_table.sku as sku');


            if($quicksearch){
                $quicksearch = explode(',', $quicksearch);
                foreach($quicksearch as $qs){
                    $list->where(function($query) use ($qs){
                        $query->orWhere('main_table.name',"LIKE","%$qs%")->orWhere('main_table.id_camp',"LIKE","%$qs%");;
                    });
                }

            }

            $filter = $request->input('filter_apply');
            foreach($filter as $key=> $fl){
                if($fl){
                    if($key == 'date'){
                        if($fl['from']){

                            $list->where('main_table.date','>=',$fl['from'].' 00:00:00' );

                        }
                        if($fl['to']){

                            $list->where('main_table.date','<=',$fl['from'].' 23:59:59' );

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




             if(count($orderBy)){
                foreach ($orderBy as $key => $ord) {
                    $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                    $list->orderBy($ord,$ordir);
                }
            }
            $list = $list->paginate($length);
            $data_grid =  $this->gridTableReturnData($list,$request);

            return  response()->json($data_grid, 200, [], JSON_NUMERIC_CHECK);

       }else{
            $list = DB::table($this->prefix.'ads_camp_data as main_table')->select('main_table.*')->leftJoin($this->prefix.'budget_ads_data as data_budget_table','main_table.id_camp','=','data_budget_table.id_camp');


       $select = "SUM(data_budget_table.budget) as budget_total ";
       $list->addSelect(DB::raw($select));


        if($quicksearch){
            $quicksearch = explode(',', $quicksearch);
            foreach($quicksearch as $qs){
                $list->where(function($query) use ($qs){
                    $query->where('main_table.sku', "LIKE", "%$qs%")->orWhere('main_table.name',"LIKE","%$qs%");
                });
            }

        }

        $filter = $request->input('filter_apply');
        foreach($filter as $key=> $fl){
            if($fl){
                if($key == 'date'){
                    if($fl['from']){


                        $list->where('data_budget_table.date','>=',$fl['from'].' 00:00:00' );

                    }
                    if($fl['to']){

                        $list->where('data_budget_table.date','<=',$fl['to'].' 23:59:59' );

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




        if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $list->orderBy($ord,$ordir);
            }
        }

        $list->groupBy('main_table.id_camp');


        $count =  count($list->get());
        $list =  $list->orderBy("created_at","DESC")->offset($page)->limit($length)->get();
        $list = json_encode($list);
        $list = json_decode($list,1);

        $data_grid = [

            'items'=> $list,
            'total'=> $count
        ];

       }



        return $data_grid;

    }

    public function removemany(Request $request){
        $ids = $request->input('deleted_ids',[]);
        if(count($ids)){
            AdsData::whereIn('id',$ids)->delete();
        }
        return [];
    }



    public function importdata(Request $request){
    	if($request->file('file')){
            $rate = $request->input('rate',1);
            $ads_exist = Ads::all();

            $ads_data = [];
            $ads_new = [];
            foreach($ads_exist as $ads){
                $ads_data[$ads['id_camp']] = $ads;
            }
            $data_create = [];
            foreach($request->file('file') as $file ){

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





                $exist_product = Product::all();
                $header_list = array_keys($datas[0]);
                $key_money = 'so_tien_da_chi_tieu_vnd';
                foreach($header_list as $hd){


                    if(strpos($hd,'so_tien_da_chi') !== false){
                        $key_money = $hd;
                    }
                }
                $data_product = [];
                foreach($exist_product as $product){
                	$data_product[$product['sku']] = $product;
                }
                foreach($datas as $data){
                	if(!$data['id_chien_dich']){
                		continue;
                	}
                    $data['id_chien_dich'] = (string) $data['id_chien_dich'];
                	if(!isset($ads_data[$data['id_chien_dich']])){

                		$camp_name = $data['ten_chien_dich'];

                		$camp_name = explode(' ', trim($camp_name));

                		$sku = $camp_name[0];
                		if(!isset($data_product[$sku])){
                			$sku = 'Chưa gán sản phẩm';
                		}

                		$ads_new[$data['id_chien_dich']] = [
                			'id_camp'=>(string) $data['id_chien_dich'],
                			'name'=> $data['ten_chien_dich'],
                			'sku'=> $sku
                		];
                	}
                	AdsData::where('id_camp',$data['id_chien_dich'])->where('date',$data['bat_dau_bao_cao'])->delete();
                    $data_create[$data['id_chien_dich'].$data['bat_dau_bao_cao']] = [
                    	'id_camp'=>$data['id_chien_dich'],
                    	'name'=> $data['ten_chien_dich'],
                    	'budget'=> $data[$key_money] * $rate,
                    	'date'=> $data['bat_dau_bao_cao'],
                    	'data_budget'=> json_encode($data)
                    ];

                }
            }
            Ads::insert(array_values($ads_new));
            AdsData::insert(array_values($data_create));
            return ['error'=>false,'message'=>'import thanh cong'];
        }


        return ['error'=> true,'message'=>'import ko thanh cong kiem tra lai'];
    }
}

