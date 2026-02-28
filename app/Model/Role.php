<?php

namespace App\Model;
use Spatie\Permission\Guard; 
use Illuminate\Database\Eloquent\Relations\MorphToMany; 
use Illuminate\Database\Eloquent\Builder;  
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Spatie\Permission\Exceptions\PermissionAlreadyExists; 
class Role extends \Spatie\Permission\Models\Role 
{


    const ROLE_AVAIABLE = [
         [
            'code'=> 'setting/user',
            'label'=> 'Cài đặt người dùng'
        ],
        [
            'code'=> 'setting/attribute',
            'label'=> 'Cài đặt thuộc tính sản phẩm/đơn hàng'
        ],
        [
            'code'=> 'setting/lead',
            'label'=> 'Cài đặt lead'
        ],
        [
            'code'=> 'setting/tracking',
            'label'=> 'Cài đặt vận chuyển'
        ],
        [
            'code'=> 'setting/warehouse',
            'label'=> 'Cài đặt kho'
        ],
        [
            'code'=> 'product',
            'label'=> 'Quản lý sản phẩm'
            
        ],
        [
            'code'=> 'order',
            'label'=> 'Quản lý đơn hàng'
        ],
        [
            'code'=> 'orderlead',
            'label'=> 'Xử lý Lead'
        ],
        [
            'code'=> 'ordertracking',
            'label'=> 'Quản lý vận đơn'
        ],
        [
            'code'=> 'warehouse',
            'label'=> 'Quản lý kho'
        ],
        [
            'code'=> 'marketing',
            'label'=> 'Marketing'
        ],
        // [
        //     'code'=> 'report/custom',
        //     'label'=> 'Thống kê doanh số'
        // ],
        [
            'code'=> 'report/sale',
            'label'=> 'Hàng bán theo ngày'
        ],
        [
            'code'=> 'report/qty',
            'label'=> 'Theo dõi đặt hàng'
        ],
        [
            'code'=> 'report/saleproduct',
            'label'=> 'Lãi lỗ sản phẩm theo ngày'
        ],
        [
            'code'=> 'report/stock',
            'label'=> 'Thống kê kho'
        ] 
 
    ];
   
    protected $guarded = ['id'];

    protected $prefix = '';

    public function __construct(array $attributes = [])
    { 
        parent::__construct($attributes);
        $account_id = \Session::get('account_id');
        if($account_id){
            $this->prefix = $account_id.'_';
        }
        $this->setTable($this->prefix.config('permission.table_names.roles'));
    }

    public static function create(array $attributes = [])
    {
        $attributes['guard_name'] = $attributes['guard_name'] ?? Guard::getDefaultName(static::class);

        if (static::where('name', $attributes['name'])->where('guard_name', $attributes['guard_name'])->first()) {
            throw RoleAlreadyExists::create($attributes['name'], $attributes['guard_name']);
        }

        return static::query()->create($attributes);
    }

    /**
     * A role may be given various permissions.
     */
    public function permissions(): BelongsToMany
    {
        return $this->belongsToMany(
            config('permission.models.permission'),
            $this->prefix.config('permission.table_names.role_has_permissions'),
            'role_id',
            'permission_id'
        );
    }

    /**
     * A role belongs to some users of the model associated with its guard.
     */
    public function users(): MorphToMany
    {
        return $this->morphedByMany(
            getModelForGuard($this->attributes['guard_name']),
            'model',
            $this->prefix.config('permission.table_names.model_has_roles'),
            'role_id',
            config('permission.column_names.model_morph_key')
        );
    } 

    public function getPrefix(){

        $account_id = \Session::get('account_id');
        if($account_id){
            return $account_id.'_';
        }
        return '';
    }
 
    /**
     * Scope the model query to certain permissions only.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param string|array|\Spatie\Permission\Contracts\Permission|\Illuminate\Support\Collection $permissions
     *
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopePermission(Builder $query, $permissions): Builder
    {
        $prefix = $this->getPrefix();
        $permissions = $this->convertToPermissionModels($permissions);

        $rolesWithPermissions = array_unique(array_reduce($permissions, function ($result, $permission) {
            return array_merge($result, $permission->roles->all());
        }, []));

        return $query->where(function (Builder $query) use ($permissions,$prefix, $rolesWithPermissions) {
            $query->whereHas('permissions', function (Builder $subQuery) use ($permissions,$prefix) {
                $subQuery->whereIn($prefix.config('permission.table_names.permissions').'.id', \array_column($permissions, 'id'));
            });
            if (count($rolesWithPermissions) > 0) {
                $query->orWhereHas('roles', function (Builder $subQuery) use ($rolesWithPermissions,$prefix) {
                    $subQuery->whereIn($prefix.config('permission.table_names.roles').'.id', \array_column($rolesWithPermissions, 'id'));
                });
            }
        });
    } 
     
}
