<?php

namespace App\Services;
 
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Schema;
use App\Model\Role;
use App\Model\Permission;
use DB;
use App\Model\ObjectAttribute;  
use App\Model\AttributeOption;
use App\Model\Order;

class CreateAccountTable
{

    protected $table_accounts = [
        'eav_attribute',
        'eav_attribute_option',
        'product',
        'order',
        'order_item',
        'object_entity_datetime',
        'object_entity_decimal',
        'object_entity_int',
        'object_entity_text',
        'object_entity_varchar',
        'generated_sku_code',
        'account_setting',
        'conversion_order_data',
        'conversion_link_data',
        'transport_list',
        'import_data',
        'product_form_purchase',
        'product_form_purchase_item',
        'budget_ads_data' 

    ];
    protected $default_order_attribute = [
        'order_source'=> [
            'attribute_code'=> 'order_source',
            'attribute_label'=> 'Nguồn đơn',
            'attribute_type'=> 'select',   
            'options'=> [
                [
                    'value'=> 'Nguồn 1',
                    'sort_order'=> 0
                ],
                [
                    'value'=> 'Nguồn 2',
                    'sort_order'=> 1
                ]
            ],         
        ],
        'tracking_status'=> [
            'attribute_code'=>'tracking_status',
            'attribute_label'=>'Trạng thái vận đơn',
            'attribute_type'=> 'select',
            'show_on_list'=> 1,
            'show_on_filter'=> 1,
            'options'=>[
                [
                    'value'=> 'Không nghe máy',
                    'sort_order'=> 0
                ],
                [
                    'value'=> 'Từ chối nhận',
                    'sort_order'=> 1
                ],
                [
                    'value'=> 'Huỷ đơn',
                    'sort_order'=> 2
                ],

            ]
        ],
        'note'=> [
            'attribute_code'=> 'note',
            'attribute_label'=> 'Ghi chú',
            'attribute_type'=> 'textarea',            
        ],
    ];

    protected $default_product_attribute = [

        'closet'=>[
            'size'=> [
                'attribute_code'=> 'size',
                'attribute_label'=> 'Size',
                'attribute_type'=> 'multiselect',   
                'options'=> [
                    [
                        'value'=> 'S',
                        'sort_order'=> 0
                    ],
                    [
                        'value'=> 'M',
                        'sort_order'=> 1
                    ],
                    [
                        'value'=> 'L',
                        'sort_order'=>2
                    ],
                    [
                        'value'=> 'XL',
                        'sort_order'=> 3
                    ],
                    [
                        'value'=> 'SM',
                        'sort_order'=> 4
                    ]
                     
                ],          
            ],
            'color'=> [
                'attribute_code'=> 'color',
                'attribute_label'=> 'Màu',
                'attribute_type'=> 'multiselect',   
                'options'=> [
                    [
                        'value'=> 'Đỏ',
                        'sort_order'=> 0
                    ],
                    [
                        'value'=> 'Vàng',
                        'sort_order'=> 1
                    ],[
                        'value'=> 'Xanh',
                        'sort_order'=> 2
                    ],
                    [
                        'value'=> 'Tím',
                        'sort_order'=> 3
                    ]
                ],         
            ],
            'description'=> [
                'attribute_code'=> 'description',
                'attribute_label'=> 'Mô tả sản phẩm',
                'attribute_type'=> 'textarea',            
            ] 
        ],
        'mart'=>[
             
        ]

    ];


    protected $default_permission = [
        'edit_role'=> 'Chỉnh sửa phân quyền', 
        'manager_attribute_product'=> 'Quản lý thuộc tính sản phẩm',
        'product_list'=> 'Danh sách sản phẩm',
        'manager_code_product'=> 'Quản lý mã tạo sp'
    ];

    public function createAccountTable($account_id,$default_shop = '')
    {
        $prefix = $account_id.'_';

      
        // import table
        $table_name = $prefix.'import_data';

        Schema::create($table_name, function (Blueprint $table) {
            $table->id();
            $table->string('type')->nullable();
            $table->longText('data')->nullable(); 
            $table->timestamps();
        }); 
         // eav attribute object
        $table_name = $prefix.'product_form_purchase';

        Schema::create($table_name, function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->integer('user_id')->nullable()->index();
            $table->integer('type')->nullable()->index();
            $table->string('warehouse')->nullable(); 
            $table->decimal('shipping_fee',12,0);
            $table->decimal('grand_total',12,0);
            $table->date('created_date')->nullable();
            $table->text('data_item')->nullable();
            $table->text('items')->nullable();
            $table->text('note')->nullable();
            $table->integer('qty_total');
             $table->integer('status')->nullable();
            $table->timestamps(); 
        }); 

         // eav attribute object
        $table_name = $prefix.'product_form_purchase_item';

        Schema::create($table_name, function (Blueprint $table) use ($prefix) {
            $table->bigIncrements('id');
            $table->string('sku')->index();
            $table->unsignedBigInteger('purchase_id');
            $table->string('name');
            $table->decimal('price',12,0);
            $table->integer('qty');
            $table->integer('qty_success')->default(0);
            $table->string('parent_sku')->nullable()->index();
            $table->decimal('sub_total',12,0);   
            $table->decimal('shipping_fee',12,0)->default(0);          
            $table->integer('status')->nullable();
            $table->string('item_note')->nullable();
            $table->timestamps(); 
            $table->foreign('purchase_id')
                ->references('id')
                ->on($prefix.'product_form_purchase')
                ->onDelete('cascade');
        }); 



        // eav attribute object
        $table_name = $prefix.'account_setting';

        Schema::create($table_name, function (Blueprint $table) {
            $table->id();
            $table->string('path');
            $table->text('value'); 
            $table->string('type')->nullable();
            $table->timestamps();
        }); 
         // eav attribute object
        $table_name = $prefix.'transport_list';

        Schema::create($table_name, function (Blueprint $table) {
            $table->id();
            $table->string('trans_name');
            $table->string('trans_type');
            $table->text('connect_setting');             
            $table->timestamps();
        }); 

        // eav attribute object
        $table_name = $prefix.'eav_attribute';

        Schema::create($table_name, function (Blueprint $table) {
            $table->bigIncrements('id'); 
            $table->string('object_type');
            $table->string('attribute_code');
            $table->string('attribute_type');//decimal,varchar,...
            $table->string('attribute_frontend_input')->nullable();
            $table->string('attribute_label');
            $table->integer('show_on_filter')->default(1);
            $table->integer('show_on_list')->default(1);
            $table->integer('order')->default(0); 
            $table->integer('enable')->default(0); 

            $table->timestamps();
        }); 

        $table_name = $prefix.'generated_sku_code';
        Schema::create($table_name, function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('code');            
            $table->string('start')->default(0);//decimal, 
            $table->timestamps();
        }); 

        // eav attribute options
        $table_name = $prefix.'eav_attribute_option';

        Schema::create($table_name, function (Blueprint $table) use ($prefix){
            $table->id();
            $table->unsignedBigInteger('attribute_id');
            $table->string('value');
            $table->integer('sort_order'); 
            $table->timestamps();
            $table->index(['attribute_id']);
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade');
        }); 

        // product table
        $table_name = $prefix.'product';

        Schema::create($table_name, function (Blueprint $table) {
           $table->bigIncrements('id'); 
            $table->string('type_product');
            $table->string('sku')->index(); 
            $table->string('image')->nullable();
            $table->integer('sale_price')->nullable();
            $table->integer('base_price')->nullable();
            $table->integer('weight')->default(0);
            $table->integer('parent_id')->default(0);
            $table->string('parent_sku')->nullable()->index();
            $table->text('link_source')->nullable();
            $table->string('name'); 
            $table->timestamps(); 
        }); 

        // order table
        $table_name = $prefix.'order';

        Schema::create($table_name, function (Blueprint $table) {
            $table->bigIncrements('id'); 
            $table->string('order_code',32)->nullable()->index();
            $table->string('order_status')->nullable()->index();
            $table->string('customer_name')->nullable();
            $table->string('customer_address')->nullable();
            $table->string('customer_phone')->nullable()->index();
            $table->datetime('order_date')->nullable(); 
            $table->text('order_item_data')->nullable();
            $table->text('order_item')->nullable();
            $table->string('province')->nullable();
            $table->string('district')->nullable();
            $table->string('ward')->nullable(); 
            $table->integer('user_id')->nullable()->index();
            $table->decimal('order_grand_total',12,0)->nullable();
            $table->decimal('order_sub_total',12,0)->nullable();
            $table->decimal('order_shipping',12,0)->nullable();
            $table->decimal('order_discount',12,0)->nullable();
            $table->datetime('time_deleted')->nullable();
            //tracking
            $table->unsignedBigInteger('form_purchase_id')->nullable()->index();
            $table->integer('is_created_form_purchase')->default(0);
            $table->boolean('is_send_tracking')->default(0);
            $table->string('tracking_api_token');
            $table->string('tracking_type');
            $table->string('tracking_number')->nullable(); 
            $table->decimal('shipping_real',12,0)->default(0);
            $table->text('tracking_note')->nullable();
            $table->string('tracking_status_text')->nullable();
            $table->datetime('tracking_created')->nullable();
            $table->integer('tracking_status')->nullable();
            $table->decimal('pick_money',12,0)->default(0);
            $table->date('pick_date')->nullable();
            $table->date('deliver_date')->nullable();
            $table->text('user_note')->nullable();
            $table->boolean('cod_checked')->default(0);
            $table->decimal('cod_received',12,0)->default(0);
            $table->decimal('cod_missing',12,0)->default(0);
            $table->integer('is_deleted')->default(0);
            $table->timestamps();

 
        }); 


        // order item table
        $table_name = $prefix.'order_item';
        Schema::create($table_name, function (Blueprint $table) use ($prefix){
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('order_id')->index();
            $table->unsignedBigInteger('product_id')->index(); 
            $table->unsignedBigInteger('parent_id')->index(); 
            $table->string('sku');
            $table->string('parent_sku')->nullable();
            $table->string('name')->nullable();
            $table->integer('qty');
            $table->integer('weight')->default(0);
            $table->decimal('base_price',12,0);
            $table->decimal('sale_price',12,0); 
            $table->decimal('shipping_price',12,0);
            $table->decimal('final_price',12,0);
            $table->decimal('discount_price',12,0);
            $table->decimal('sub_total',12,0);
            $table->timestamps(); 
            $table->foreign('order_id')
                ->references('id')
                ->on($prefix.'order')
                ->onDelete('cascade');
            
        }); 
 
        //object  attribute datetime
        $table_name = $prefix.'product_entity_datetime';

        Schema::create($table_name, function (Blueprint $table) use ($prefix) {
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->dateTime('value')->nullable(); 
            $table->timestamps();
            $table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'product')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade'); 
            $table->unique(['attribute_id','entity_id']);
        });

        $table_name = $prefix.'order_entity_datetime';

        Schema::create($table_name, function (Blueprint $table) use ($prefix) {
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->dateTime('value')->nullable(); 
            $table->timestamps();
            $table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'order')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade'); $table->unique(['attribute_id','entity_id']);
        });


        //object  attribute decimal
        $table_name = $prefix.'product_entity_decimal';

        Schema::create($table_name, function (Blueprint $table)  use ($prefix){
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->decimal('value',20,6)->nullable(); 
            $table->timestamps();
            $table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'product')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade'); $table->unique(['attribute_id','entity_id']);
        });

        $table_name = $prefix.'order_entity_decimal';

        Schema::create($table_name, function (Blueprint $table) use ($prefix) {
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->decimal('value',20,6)->nullable(); 
            $table->timestamps();
            $table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'order')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade'); $table->unique(['attribute_id','entity_id']);
        });

        //object  attribute integer
        $table_name = $prefix.'product_entity_int';

        Schema::create($table_name, function (Blueprint $table) use ($prefix){
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->integer('value')->nullable(); 
            $table->timestamps();
            $table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'product')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade');
           $table->unique(['attribute_id','entity_id']);
        });

        //object  attribute integer
        $table_name = $prefix.'order_entity_int';

        Schema::create($table_name, function (Blueprint $table)use ($prefix) {
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->integer('value')->nullable(); 
            $table->timestamps();$table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'order')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade'); $table->unique(['attribute_id','entity_id']);
        });
        //object  attribute text
        $table_name = $prefix.'product_entity_text';

        Schema::create($table_name, function (Blueprint $table) use ($prefix){
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->text('value')->nullable(); 
            $table->timestamps();$table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'product')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade'); $table->unique(['attribute_id','entity_id']);
        });

        $table_name = $prefix.'order_entity_text';

        Schema::create($table_name, function (Blueprint $table) use ($prefix) {
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->text('value')->nullable(); 
            $table->timestamps();$table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'order')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade'); $table->unique(['attribute_id','entity_id']);
        });
        //object  attribute varchar
        $table_name = $prefix.'product_entity_varchar';

        Schema::create($table_name, function (Blueprint $table) use ($prefix){
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->string('value',255)->nullable(); 
            $table->timestamps();$table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'product')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade'); $table->unique(['attribute_id','entity_id']);
        });
        $table_name = $prefix.'order_entity_varchar';

        Schema::create($table_name, function (Blueprint $table) use ($prefix){
            $table->bigIncrements('id'); 
            $table->unsignedBigInteger('attribute_id'); 
            $table->unsignedBigInteger('entity_id'); 
            $table->string('value',255)->nullable();  
            $table->timestamps();$table->index(['entity_id', 'attribute_id']);
            $table->foreign('entity_id')
                ->references('id')
                ->on($prefix.'order')
                ->onDelete('cascade');
            $table->foreign('attribute_id')
                ->references('id')
                ->on($prefix.'eav_attribute')
                ->onDelete('cascade'); $table->unique(['attribute_id','entity_id']);
        });
        $table_name = $prefix.'log';
        if (!Schema::hasTable($table_name)) {
            Schema::create($table_name, function (Blueprint $table) {
                $table->id();
                $table->string('description');
                $table->unsignedBigInteger('object_id');
                $table->integer('user_id')->nullable()->index();
                $table->string('type')->index();
                $table->timestamps();
            });
        }

        $table_name = $prefix.'ads_camp_data';

        Schema::create($table_name, function (Blueprint $table) use ($prefix){
            $table->id();
            $table->string('id_camp')->index(); 
            $table->string('sku')->index();
            $table->text('name'); 
            $table->foreign('sku')
                ->references('parent_sku')
                ->on($prefix.'product');
            $table->timestamps(); 
        });

        // data ads
        $table_name = $prefix.'budget_ads_data';

        Schema::create($table_name, function (Blueprint $table) use ($prefix){
            $table->id();
            $table->string('id_camp')->nullable(); 
            $table->text('name')->nullable(); 
            $table->decimal('budget',12,0)->nullable();
            $table->text('data_budget');
            $table->date('date'); 
            $table->timestamps();
            $table->index(['id_camp']); 
            $table->foreign('id_camp')
                ->references('id_camp')
                ->on($prefix.'ads_camp_data');
        }); 


        // Permission table

        $tableNames = config('permission.table_names');
        $columnNames = config('permission.column_names');
        foreach ($tableNames as $key => $value) {
            $tableNames[$key] = $prefix.$value;
        } 

        Schema::create($tableNames['permissions'], function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('name');
            $table->string('label');
            $table->string('guard_name');
            $table->timestamps();
        });

        Schema::create($tableNames['roles'], function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->string('name');
            $table->string('label');
            $table->string('guard_name');
            $table->timestamps();
        });

        Schema::create($tableNames['model_has_permissions'], function (Blueprint $table) use ($tableNames, $columnNames) {
            $table->unsignedBigInteger('permission_id');

            $table->string('model_type');
            $table->unsignedBigInteger($columnNames['model_morph_key']);
            $table->index([$columnNames['model_morph_key'], 'model_type'], 'model_has_permissions_model_id_model_type_index');

            $table->foreign('permission_id')
                ->references('id')
                ->on($tableNames['permissions'])
                ->onDelete('cascade');

            $table->primary(['permission_id', $columnNames['model_morph_key'], 'model_type'],
                    'model_has_permissions_permission_model_type_primary');
        });

        Schema::create($tableNames['model_has_roles'], function (Blueprint $table) use ($tableNames, $columnNames) {
            $table->unsignedBigInteger('role_id');

            $table->string('model_type');
            $table->unsignedBigInteger($columnNames['model_morph_key']);
            $table->index([$columnNames['model_morph_key'], 'model_type'], 'model_has_roles_model_id_model_type_index');

            $table->foreign('role_id')
                ->references('id')
                ->on($tableNames['roles'])
                ->onDelete('cascade');

            $table->primary(['role_id', $columnNames['model_morph_key'], 'model_type'],
                    'model_has_roles_role_model_type_primary');
        });

        Schema::create($tableNames['role_has_permissions'], function (Blueprint $table) use ($tableNames) {
            $table->unsignedBigInteger('permission_id');
            $table->unsignedBigInteger('role_id');

            $table->foreign('permission_id')
                ->references('id')
                ->on($tableNames['permissions'])
                ->onDelete('cascade');

            $table->foreign('role_id')
                ->references('id')
                ->on($tableNames['roles'])
                ->onDelete('cascade');

            $table->primary(['permission_id', 'role_id'], 'role_has_permissions_permission_id_role_id_primary');
        });

        // create table conversion_order_data


        $table_name = $prefix.'conversion_order_data';

        Schema::create($table_name, function (Blueprint $table) {
            $table->id(); 
            $table->string('status')->nullable()->index();
            $table->integer('order_id')->nullable()->index();
            $table->string('customer_name')->nullable();
            $table->text('customer_address')->nullable();
            $table->string('customer_phone')->nullable()->index();
            $table->text('link')->nullable();
            $table->text('data')->nullable();
            $table->string('sku')->nullable()->index();
            $table->text('order_note')->nullable();
            $table->string('tag')->nullable()->index();
            $table->string('employ')->nullable();
            $table->datetime('order_date')->nullable(); 
            $table->timestamps(); 
        });


        //

        $table_name = $prefix.'conversion_link_data';

        Schema::create($table_name, function (Blueprint $table) {
            $table->id(); 
            $table->string('link')->nullable();
            $table->string('sku')->nullable();
            $table->string('tag')->nullable(); 
            $table->timestamps();
        });

        // Create permission

        $permission_data =[]; 
        session(['account_id' => $account_id]); 

        $role = Role::create(['name'=>'super_admin','label'=>'Super Admin']);
        $rules_default = Role::ROLE_AVAIABLE;
        foreach($rules_default as   $permission){
            $permission =   Permission::create(['name'=> $permission['code'],'label'=> $permission['label']]); 
            $permission->assignRole($role);
        }

        $user_id = auth()->user()->id; 
        $user = \App\User::find($user_id);
        $user->assignRole('super_admin');

        // create attribute
        if($default_shop){

            $attributes = $this->default_product_attribute[$default_shop];
            $order= 0;
            foreach($attributes as $data){
                $new_attribute = ObjectAttribute::create([
                    'attribute_code' => $data['attribute_code'],
                    'attribute_label' => $data['attribute_label'],
                    'attribute_type' => $data['attribute_type'],
                    'object_type' => ObjectAttribute::PRODUCT_ATTRIBUTE_TYPE_CODE,
                    'order'=> $order,
                    'enable'=> 1
                ]);
                $order++; 
                if(isset($data['options']) && count($data['options'])){
                    $new_attribute->options()->createMany($data['options']);
                }
            }
            
           
        }

        // create order attribute 
        $attributes = $this->default_order_attribute;
        $order= 0;
        foreach($attributes as $data){
            $new_attribute = ObjectAttribute::create([
                'attribute_code' => $data['attribute_code'],
                'attribute_label' => $data['attribute_label'],
                'attribute_type' => $data['attribute_type'],
                'object_type' => ObjectAttribute::ORDER_ATTRIBUTE_TYPE_CODE,
                'show_on_filter'=> isset($data['show_on_filter']) ? $data['show_on_filter'] : 1,
                'show_on_list'=> isset($data['show_on_list']) ? $data['show_on_list'] : 1,
                'order'=> $order,
                'enable'=> 1
            ]);
            $order++; 
            if(isset($data['options']) && count($data['options'])){
                $new_attribute->options()->createMany($data['options']);
            }
        }
        

        // create account setting
        $order_status = [
            [
                'value'=> Order::ORDER_STATUS_NEW,
                'label'=> 'Đơn mới',
                'is_new'=> false,
                'enable'=> 1,
                'color'=> '#66BB6A'
            ],
        
            [
                'value'=> Order::ORDER_STATUS_TRACKING_PROCESSING,
                'label'=> 'Đang giao hàng',
                'is_new'=> false,
                'enable'=> 1,
                'color'=> '#D4E157'
            ],
            [
                'value'=> Order::ORDER_TRACKING_COMPLETE,
                'label'=> 'Giao hàng thành công',
                'is_new'=> false,
                'enable'=> 1,
                'color'=> '#3D5AFE'
            ],
            [
                'value'=> Order::ORDER_STATUS_RETURN,
                'label'=> 'Chờ hoàn',
                'is_new'=> false,
                'enable'=> 1,
                'color'=> '#F50057'
            ],
            [
                'value'=> Order::ORDER_STATUS_RETURNCOMPLETE,
                'label'=> 'Đã Hoàn',
                'is_new'=> false,
                'enable'=> 1,
                'color'=> '#EC407A'
            ],
             [
                'value'=> Order::ORDER_STATUS_CANCELED,
                'label'=> 'Huỷ',
                'is_new'=> false,
                'enable'=> 1,
                'color'=> '#EC407A'
            ],
            [
                'value'=> Order::ORDER_STATUS_COMPLETE_PATH,
                'label'=> 'Giao hàng 1 phần',
                'is_new'=> false,
                'enable'=> 1,
                'color'=> '#EC407B'
            ]  


        ];


        \App\Model\AccountSetting::create(['path'=>'order_status_options','value'=> json_encode($order_status)]);

        $main_attribute_product_setting = [
           
            'sku'=>[
                'label'=>'Mã sản phẩm',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ],
            'name'=>[
                'label'=>'Tên sản phẩm',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ], 
            'sale_price'=>[
                'label'=>'Giá bán',
                'show_on_list'=> 1,
                'show_on_filter'=> 0
            ],
            'base_price'=>[
                'label'=>'Giá nhập',
                'show_on_list'=> 0,
                'show_on_filter'=> 0
            ],
            'weight'=>[
                'label'=>'Trọng lượng',
                'show_on_list'=> 0,
                'show_on_filter'=> 0
            ],
          
             'type_product'=>[
                'label'=>'Kiểu sản phẩm',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ],
        ];
        \App\Model\AccountSetting::create(['path'=>'main_attribute_product_setting','value'=> json_encode($main_attribute_product_setting)]);

         $main_attribute_order_setting = [
            'order_code'=>[
                'label'=>'Mã đơn hàng',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ],
            'order_status'=>[
                'label'=>'Trạng thái đơn',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ],
            'customer_name'=>[
                'label'=>'Tên khách hàng',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ],
            'customer_address'=>[
                'label'=>'Địa chỉ',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ],
            'customer_phone'=>[
                'label'=>'Số điện thoại',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ],
            'user_id'=>[
                'label'=>'Nhân viên',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ],
            'order_date'=>[
                'label'=>'Ngày tạo đơn',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ], 
            'tracking_number'=>[
                'label'=>'Mã vận chuyển',
                'show_on_list'=> 1,
                'show_on_filter'=> 1
            ],
            'order_grand_total'=>[
                'label'=>'Tổng tiền đơn',
                'show_on_list'=> 1,
                'show_on_filter'=> 0
            ],
            'order_sub_total'=>[
                'label'=>'Tổng tiền hàng',
                'show_on_list'=> 0,
                'show_on_filter'=> 0
            ],
            'order_shipping'=>[
                'label'=>'Tiền ship',
                'show_on_list'=> 0,
                'show_on_filter'=> 0
            ],
            'order_discount'=>[
                'label'=>'Tiền điều chỉnh',
                'show_on_list'=> 0,
                'show_on_filter'=> 0
            ],
        ];
        \App\Model\AccountSetting::create(['path'=>'main_attribute_order_setting','value'=> json_encode($main_attribute_order_setting)]);


        
        //convéion statú setting
        $status = [
            [

                'label'=> 'Đơn mới',
                'value'=> 1,
                'is_main'=> 1
            ],
            [

                'label'=> 'Đã tạo đơn',
                'value'=> 2,
                'is_main'=> 1
            ]

        ];

        \App\Model\AccountSetting::create(['path'=>'conversion_status_setting','value'=> json_encode($status)]);
        \App\Model\AccountSetting::create(['path'=>'conversion_employ','value'=> json_encode([])]);
        \App\Model\AccountSetting::create(['path'=>'shipping_default','value'=> '30000']);

        // conversion input setting


        $conversion_input_setting = [
            [
                'label'=> 'Tên khách hàng',
                'name'=> 'customer_name',
                'input_code'=> 'customer_name',
                'is_main'=> 1,
            ],
            [
                'label'=> 'Số điện thoại',
                'name'=> 'customer_phone',
                'input_code'=> 'customer_phone',
                'is_main'=> 1,
            ],
            [
                'label'=> 'Địa chỉ',
                'name'=> 'customer_address',
                'input_code'=> 'customer_address',
                'is_main'=> 1,
            ],
            [
                'label'=> 'Số lượng',
                'name'=> 'qty',
                'input_code'=> 'qty',
                'is_main'=> 0,
            ],
            [
                'label'=> 'Ghi chú',
                'name'=> 'note',
                'input_code'=> 'note',
                'is_main'=> 0,

            ],
 
        ];
        \App\Model\AccountSetting::create(['path'=>'conversion_input_setting','value'=> json_encode($conversion_input_setting)]);

 
        \App\Model\AccountSetting::create(['path'=>'conversion_tag','value'=> '[]']);
        \App\Model\AccountSetting::create(['path'=>'warehouse_list','value'=> '[]']);
        session(['account_id' => '']); 


    }

    public function dropAccountTable($account_id){

        $prefix = $account_id.'_';
        $table_permission =   config('permission.table_names');
        foreach($this->table_accounts as $tb){
            Schema::dropIfExists($prefix.$tb);

        }
        $tableNames = config('permission.table_names');
    

        Schema::dropIfExists($prefix.$tableNames['role_has_permissions']);
        Schema::dropIfExists($prefix.$tableNames['model_has_roles']);
        Schema::dropIfExists($prefix.$tableNames['model_has_permissions']);
        Schema::dropIfExists($prefix.$tableNames['roles']);
        Schema::dropIfExists($prefix.$tableNames['permissions']);
        
        
    }
}  
