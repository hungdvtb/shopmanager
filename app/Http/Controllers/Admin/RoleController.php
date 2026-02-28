<?php

namespace App\Http\Controllers\Admin;

use Illuminate\Http\Request;
use App\Http\Controllers\Admin\AdminController as Controller;
use Spatie\Permission\Exceptions\PermissionAlreadyExists;
use DB;
use Spatie\Permission\Exceptions\RoleAlreadyExists;
use Spatie\Permission\Exceptions\PermissionDoesNotExist;
use App\UserAccount;
use Illuminate\Support\Facades\Hash;
use App\Model\Role;
use App\Model\Permission;
class RoleController extends Controller
{


    public function rolemanager(){
        $all_role = \App\Model\Role::with('permission')->all()->toArray();
    	return view('admin.role.rolemanager')->with(compact('all_role'));
    }

    public function roledata(Request $request){
        $id = $request->input('id');
        $rs = $this->getRoleData($id);
        $all_ruls = Permission::pluck('name')->toArray();
        return ['form'=>$rs,'rules_active'=>$all_ruls];
    }

    public function getRoleData($id){
         $role = Role::find($id);
        $rs = [];
        $rs['name']= $role->label;
        $rs['id'] = $role->id;
        $rs['data_rules'] = [];

        $permission = $role->getAllPermissions();

        foreach ($permission as $per) {
            $rs['data_rules'][] = $per->name;
        }
        return $rs;
    }

    public function saverole(Request $request){
        $label = $request->input('name');
        $name = $this->convertname($label);
        if($request->input('id')){
            $role = Role::find($request->input('id'));
            $old_data = $this->getRoleData($role->id);

            $role->update(['label'=> $label]);
            $old_permission = $old_data['data_rules'];
            $new_permission = $request->input('data_rules',[]);

            $add_permission  = array_diff($new_permission, $old_permission) ;
            $remove_permission = array_diff($old_permission, $new_permission);
            foreach($add_permission as $permission_name){
                $permission = Permission::findByName($permission_name);
                $role->givePermissionTo($permission);
            }
            foreach($remove_permission as $permission_name){
                $permission = Permission::findByName($permission_name);
                $role->revokePermissionTo($permission);
            }
            return [];
        }else{
            try{

                $role = Role::create(['name'=>$name,'label'=>$label]);



                $permissions = $request->input('data_rules',[]);
                foreach($permissions as $permission_name){
                    $permission = Permission::findByName($permission_name);
                    $role->givePermissionTo($permission);
                }


            }catch(RoleAlreadyExists $exception){
                return ['error'=>true,'message'=> $exception->getMessage()];
            }
        }
        return [];
    }

    public function addremoverule(Request $request){
        $is_add = $request->input('active');
        $rule_code =  $request->input('code');
        if($is_add){
            try{
                Permission::create(['name'=>$rule_code,'label'=> $rule_code]);
            }catch(PermissionAlreadyExists $exception){
                return ['error'=>true,'message'=> $exception->getMessage()];
            }
        }else{
            try{
                $perm = Permission::findByName($rule_code);
                $perm->delete();
            }catch(PermissionDoesNotExist $exception){
                return ['error'=>true,'message'=> $exception->getMessage()];
            }
        }


        return [];
    }

    public function adduser(Request $request){

        $data_account = $this->getTotalOrderMonth();
        if($data_account['total_order'] > $data_account['max_order'] ){
            return   [
                'error'=> true,
                'message'=> 'Số lượng user đã tới giới hạn'
            ];
        }
        $email = $request->input('email');
        if($request->input('is_new')){
            $data= $request->all();
            $user = \App\User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'password' => Hash::make($data['password']),
            ]);
            $userAccount = \App\UserAccount::create(['user_id'=> $user->id,'account_id'=>$this->account_id,'status'=> 1]);
            $user->assignRole($request->input('role'));
        }else{
            $user = \App\User::whereEmail($email)->first();
            if($user){
                $userAccount = \App\UserAccount::create(['user_id'=> $user->id,'account_id'=>$this->account_id,'status'=> 1]);
                $user->assignRole($request->input('role'));
            }else{
                return   [
                    'error'=> false,
                    'message'=> 'Lưu thành công'
                ];
            }
        }

          return   [
            'error'=> false,
            'message'=> 'Lưu thành  cong'
        ];;
    }

    public function checkuser(Request $request){

        $email = $request->input('email');
        $user = \App\User::whereEmail($email)->first();
        $all_role = \App\Model\Role::all()->toArray();

        if($user){
            $already_in_account = \App\UserAccount::whereUserId($user->id)->whereAccountId($this->account_id)->first();

            if($already_in_account){
                return ['status'=>1];
            }else{
                return ['status' => 2,'all_role'=> $all_role];
            }
        }else{
            return ['status'=>3,'all_role'=>$all_role];
        }
        return ['status'=>3,'all_role'=> $all_role];
    }


    public function rolelist(Request $request){

        $account_id = $this->account_id;
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy'); //Index
        $orderByDir = $request->input('sortDesc', 'asc');
        $quicksearch = $request->input('search');
        $list = DB::table($this->prefix.'roles as role_table')
                        ->select('*');
        if($quicksearch){
            $quicksearch = explode(',', $quicksearch);
            foreach($quicksearch as $qs){
                $list->where(function($query) use ($qs){
                    $query->where('role_table.label', "LIKE", "%$qs%");
                });
            }

        }
         if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $list->orderBy($ord,$ordir);
            }
        }
        $datas = $this->gridTableReturnData($list->paginate($length),$request) ;
        return response()->json($datas, 200, [], JSON_NUMERIC_CHECK);
    }


    public function roleuser(Request $request){

    	$length = $request->input('length');
        $orderBy = $request->input('column'); //Index
        $orderByDir = $request->input('dir', 'asc');
        $searchValue = $request->input('search');
     	$role_id = $request->input('role_id');
        $datas = DB::table($this->prefix.'model_has_roles as role_user')
                        ->select('*')
                       	->join('users as users', 'users.id', '=', 'role_user.model_id')
                        ->where( 'users.name', "LIKE", "%$searchValue%")
                        ->where('role_user.role_id',$role_id)
                        ->orderBy($orderBy, $orderByDir)
                        ->paginate($length);

        return $this->dataTableReturnData($datas,$request);

    }

    public function changestatus(Request $request){
        $data_account = $this->getTotalOrderMonth();
        if(($data_account['total_order'] > $data_account['max_order']) && $request->input('status') ){
            return   [
                'error'=> true,
                'message'=> 'Số lượng user đã tới giới hạn'
            ];
        }

        $el = UserAccount::whereUserId($request->input('user_id'))->whereAccountId($this->account_id)->first();
        $el->status  = $request->input('status');
        $el->save();
        return  [
            'error'=> false,
            'message'=> 'Thành '
        ];

    }
    public function changeroleuser(Request $request){
        $user_id = $request->input('user_id');
        $role = $request->input('role');
        $user = \App\User::find($user_id);
        $user->syncRoles($role);
        return $user;
    }

    public function accountuser2(Request $request){
    	$account_id = $this->account_id;
    	$length = $request->input('length');
        $orderBy = $request->input('column'); //Index
        $orderByDir = $request->input('dir', 'asc');
        $searchValue = $request->input('search');
     	$role_id = $request->input('role_id');
        $datas = DB::table('user_accounts as user_accounts')
        				->select('users.name as name','user_accounts.*','roles.name as role_name','users.email as email','user_accounts.status as status')
                       	->join('users as users', 'user_accounts.user_id', '=', 'users.id')
                        ->leftJoin($this->prefix.'model_has_roles as role_user','user_accounts.user_id','=','role_user.model_id')
                        ->leftJoin($this->prefix.'roles as roles','roles.id','=','role_user.role_id')
                        ->where( 'users.name', "LIKE", "%$searchValue%")
                        ->where('user_accounts.account_id',$account_id)

                        ->orderBy($orderBy, $orderByDir)
                        ->paginate($length);

        return $this->dataTableReturnData($datas,$request);
    }

    public function accountuser(Request $request){
        $account_id = $this->account_id;
        $length = $request->input('itemsPerPage');
        $orderBy = $request->input('sortBy'); //Index
        $orderByDir = $request->input('sortDesc', 'asc');
        $quicksearch = $request->input('search');
        $list = DB::table('user_accounts as user_accounts')
                        ->select('users.name as name','user_accounts.*','roles.name as role_code','roles.label as role_name','users.email as email','user_accounts.status as status')
                        ->join('users as users', 'user_accounts.user_id', '=', 'users.id')
                        ->leftJoin($this->prefix.'model_has_roles as role_user','user_accounts.user_id','=','role_user.model_id')
                        ->leftJoin($this->prefix.'roles as roles','roles.id','=','role_user.role_id')
                        ->where('user_accounts.account_id',$account_id);
        if($quicksearch){
            $quicksearch = explode(',', $quicksearch);
            foreach($quicksearch as $qs){
                $list->where(function($query) use ($qs){
                    $query->where('users.name', "LIKE", "%$qs%")->orWhere('users.email',"LIKE","%$qs%");
                });
            }

        }
         if(count($orderBy)){
            foreach ($orderBy as $key => $ord) {
                $ordir = $orderByDir[$key] ? 'desc' : 'asc';
                $list->orderBy($ord,$ordir);
            }
        }
        $datas = $this->gridTableReturnData($list->paginate($length),$request) ;
        $datas['allRoles'] =   \App\Model\Role::all()->toArray();
        return response()->json($datas, 200, [], JSON_NUMERIC_CHECK);
    }


    public function addremovepermission(Request $request){
        $role_id = $request->input('role_id');
        $permission_name = $request->input('permission');
        $permission = Permission::findByName($permission_name);
        $add = $request->input('add');
        $role = Role::findById($role_id);
        if($add){
            $role->givePermissionTo($permission);
        }else{
            $role->revokePermissionTo($permission);
        }
        return [];
    }


    public function rulelist(){
        $all_ruls = Permission::pluck('name')->toArray();
        return $all_ruls;
    }

    public function permissionrole(Request $request){

        $account_id = $this->account_id;
        $length = $request->input('length');
        $orderBy = $request->input('column'); //Index
        $orderByDir = $request->input('dir', 'asc');
        $searchValue = $request->input('search');
        $role_id = $request->input('role_id');
        $datas = DB::table($this->prefix.'permissions as permissions')
                        ->select('permissions.*',DB::raw($role_id.' as role_id') ,DB::raw('(CASE WHEN role_has_permissions.role_id THEN 1 ELSE 0 END) as has_role'))
                        ->leftJoin($this->prefix.'role_has_permissions as role_has_permissions',function($join) use ($role_id){
                            $join->on('role_has_permissions.permission_id','=','permissions.id');
                            $join->where('role_has_permissions.role_id','=',  $role_id);
                        })
                        ->where( 'permissions.label', "LIKE", "%$searchValue%")

                        ->orderBy($orderBy, $orderByDir)
                        ->paginate($length);

        return $this->dataTableReturnData($datas,$request);
    }
}
