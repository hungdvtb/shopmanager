<template>
    <v-dialog v-model="edit_inventory_dialog" persistent  max-width="90%">

        <v-card>
            <v-card-title class="headline">Phiếu xuất/nhập hàng</v-card-title>
            <v-divider></v-divider>
            <v-card-text>
                <v-form ref="form" v-model="valid">
                    <v-row>
                        <v-col cols="3">
                                <v-select
                                    :items="type_form"
                                    v-model="data_form.type"
                                    outlined dense :rules="rules"
                                    label="Loại phiếu"
                                    ></v-select>
                               <v-select
                                    v-model="data_form.status"
                                    :items="stock_status_options"    dark
                                    dense
                                    :background-color="data_form.status ? stock_status_options_key[data_form.status].color : '#fff' "
                                    label="Trạng thái"
                                    outlined
                                  ></v-select>
                                <v-select
                                    :items="list_warehouse"
                                    item-text="name" outlined
                                    item-value="name"
                                    dense
                                    placeholder="Kho hàng"
                                    v-model="data_form.warehouse"

                                    label="Kho hàng"
                                    ></v-select>

                                <v-text-field type="date" dense v-model="data_form.created_date" outlined label="Ngày tạo" ></v-text-field>
                                <v-textarea label="Ghi chú" outlined placeholder="Ghi chú" dense v-model="data_form.note"></v-textarea>
                        </v-col>
                        <v-col cols="9">
                             <v-card-text color="blue-grey darken-1">
                                    <v-autocomplete
                                        v-model="item_select"
                                        :items="items"
                                        :loading="isLoading"
                                        :search-input.sync="searchproduct"
                                        color="primary"
                                        hide-no-data
                                        hide-selected
                                        item-text="sku"

                                        item-value="sku"
                                        @change="updateTotal"
                                        label="Chọn sản phẩm"
                                        placeholder="chọn sản phẩm"
                                        prepend-icon="mdi-database-search"
                                        return-object
                                        multiple
                                      >
                                        <template v-slot:selection="data">
                                            <v-chip
                                              v-bind="data.attrs"
                                              :input-value="data.selected"
                                              close
                                              @click="data.select"
                                              @click:close="remove(data.item)"
                                            >
                                              {{ data.item.sku }}
                                            </v-chip>
                                        </template>
                                        <template v-slot:item="data">
                                            <v-list-item-content>
                                                <v-list-item-title v-html="data.item.sku"></v-list-item-title>
                                                <v-list-item-subtitle >{{data.item.base_price ? data.item.base_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}</v-list-item-subtitle>
                                            </v-list-item-content>
                                        </template>

                                    </v-autocomplete>
                                </v-card-text>
                                <v-card-text>
                                    <v-simple-table fixed-header height="300px">
                                        <template v-slot:default>
                                            <thead>
                                                <tr>
                                                    <th class="text-left">STT</th> <th class="text-left">Trạng thái</th>
                                                    <th class="text-left">Mã sản phẩm</th>

                                                    <th class="text-left">Tên sản phẩm</th>
                                                    <th class="text-left">Ghi chú</th>
                                                    <th class="text-left" style="width:100px">Số lương</th>
                                                    <th class="text-left" style="width:100px">Số lượng đã {{prefix_name[data_form.type]}}</th>
                                                    <th class="text-left">Đơn giá</th>
                                                    <th class="text-left">Phí ship</th>
                                                    <th class="text-left">Thành tiền</th>

                                                    <th class="text-left">Xoá</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr v-for="(item,key) in order_items" :key="item.sku">
                                                    <td>{{ key+1 }}</td>
                                                     <td><v-select
                                                        v-model="item.status"
                                                        :items="stock_status_options"
                                                        dense
                                                        hide-details
                                                        dark
                                                        :background-color="item.status ? stock_status_options_key[item.status].color : '#fff' "
                                                         @change="updateTotal"
                                                        outlined
                                                      ></v-select></td>
                                                    <td>{{ item.sku }}</td>

                                                    <td>{{ item.name }}</td>
                                                    <td>
                                                        <v-menu  min-width="800px"       max-height="400px"      :close-on-content-click="false" offset-y>
                                                            <template v-slot:activator="{ on, attrs }">

                                                                <v-icon dark  color="primary" v-bind="attrs" v-on="on">mdi-eye</v-icon>

                                                            </template>
                                                            <v-card light>
                                                                <v-card-title>Ghi chú</v-card-title>
                                                                <v-card-text>
                                                                    <v-textarea
                                                                         rows="2"
                                                                        v-model="item.item_note"
                                                                        dense
                                                                      >

                                                                      </v-textarea>
                                                                </v-card-text>
                                                            </v-card>
                                                        </v-menu>
                                                    </td>
                                                    <td><input v-model="item.qty" type="number" @change="caltotal()"></td>
                                                    <td><input v-model="item.qty_success" type="number" @change="caltotal()"></td>
                                                    <td><input v-model="item.price" @change="caltotal()" type="number"></td>
                                                        <td><input v-model="item.shipping_fee" @change="caltotal()" type="number"></td>
                                                    <td>{{ item.sub_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' }}</td>

                                                    <td><v-icon
                                                        small
                                                        @click="remove(item)"
                                                      >
                                                        mdi-delete
                                                    </v-icon></td>
                                                </tr>
                                            </tbody>
                                        </template>
                                    </v-simple-table>
                                    <v-divider></v-divider>
                                    <div>
                                        Tổng tiền: <strong>{{data_form.grand_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ'}}</strong>
                                        Phí vận chuyển: <strong>{{data_form.shipping_fee.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ'}}</strong> Tổng số lượng: <strong>{{data_form.qty_total}}</strong> Tổng {{prefix_name[data_form.type]}} thành công: <strong>{{data_form.qty_total_success}}</strong> Tổng tiền {{prefix_name[data_form.type]}} thành công: <strong>{{ data_form.grand_total_success.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ'}}</strong>
                                    </div>
                                </v-card-text>

                        </v-col>
                    </v-row>
                </v-form>
            </v-card-text>
            <v-divider></v-divider>

            <v-card-actions>
                <v-btn color="primary darken-1" text @click="makeitemallcomplate">Tất cả hoàn thành</v-btn>
              <v-spacer></v-spacer>
              <v-btn color="primary darken-1" text @click="edit_inventory_dialog = false">Đóng</v-btn>
              <v-btn color="primary darken-1" text @click="save">Lưu</v-btn>
            </v-card-actions>
        </v-card>

    </v-dialog>
</template>
<script>

    import {_} from 'vue-underscore';
    export default {
        data(){
            return {
                is_new: true,
                list_warehouse: window.account_setting.list_warehouse,
                data_district: [], 
                stock_status_options: window.account_setting.stock_status_options,
                stock_status_options_key: window.account_setting.stock_status_options_key,
                district_select_item: {},
                data_ward: [],
                data_ward_all:[],
                prefix_name: {
                    1:'về',
                    2:'xuất',
                    3:'hoàn',
                    4: 'hỏng',
                    5: 'điều chỉnh',
                    6: 'điều chỉnh',
                    7: 'điều chỉnh',
                },
                type_form: [
                    {
                        value: 1,
                        text: 'Phiếu nhập'
                    },
                    {
                        value: 2,
                        text: 'Phiếu xuất'
                    },
                    {
                        value: 3,
                        text: 'Phiếu hoàn'
                    },
                    {
                        value: 4,
                        text: 'Phiếu báo hỏng'
                    },
                    {
                        value: 5,
                        text: 'Phiếu điều chỉnh tồn kho'
                    },
                    {
                        value: 6,
                        text: 'Phiếu điều chỉnh có thể bán'
                    },
                    {
                        value: 7,
                        text: 'Phiếu điều chỉnh tồn bán  '
                    },

                ],
                isLoading: false,
                order_items: [],
                searchproduct:'',
                data_search:[],
                item_select: [],
                edit_inventory_dialog: false,
                data_form_default: {
                    id: null,
                    warehouse: null,
                    shipping_fee: 0,
                    qty_total_success: 0,
                    grand_total_success: 0,
                    grand_total: 0,
                    qty_total: 0,
                    note:'',
                    type: null,
                    status: 1,
                    order_ids: [],
                    created_date:  null
                },
                data_form: {
                    id: null,
                    warehouse: null,
                    shipping_fee: 0,
                    qty_total_success: 0,
                    grand_total_success: 0,
                    grand_total: 0,
                    qty_total: 0,
                    note:'',
                    type: null,
                    order_ids: [],
                    status: 1,
                    created_date:  null
                },
                valid: true,
                rules: [
                  v => !!v || 'Trường bắt buộc'
                ],

            }
        },
        computed: {
            items () {
                var dt = [];
                _.each(this.data_search,function(item){
                    if(item.type_product == 0){
                        item.parent_id = 0;
                        item.parent_sku = item.sku;
                        item.sub_total = item.qty*item.base_price;
                        dt.push(item);
                    }else{

                        _.each(item.child,function(child){
                            child.image = item.image;
                            child.parent_id = item.id;
                            child.parent_sku = item.sku;
                            child.link_source =   item.link_source  ;
                            child.sub_total = child.qty*child.base_price;

                            dt.push(child);
                        });
                    }
                })
                return dt;

            },
        },
        watch: {

            item_select(val){
                var self = this;
                var dts = JSON.parse(JSON.stringify(val));
                var old_data = {};

                _.each(JSON.parse(JSON.stringify(this.order_items)),function(item){
                    old_data[item.sku] = item;
                });
                this.order_items = [];

                _.each(dts,function(it){
                    if(typeof old_data[it.sku] != 'undefined'){
                        self.order_items.push(old_data[it.sku]);
                    }else{
                        var itm =  {
                            id: '',
                            purchase_id: '',
                            sku: it.sku,
                            parent_sku: it.parent_sku,
                            price: it.base_price,
                            qty: 1,
                            qty_success: 0,
                            name: it.name,
                            sub_total: 0,
                            shipping_fee: 0,
                            status: 1,

                        }
                        itm.item_note = typeof it.link_source != 'undefined' ? it.link_source : '';
                        itm.sub_total = itm.qty * itm.price;
                        self.order_items.push(itm);
                    }
                });
                this.caltotal();


            },
            searchproduct (val) {


            },
        },

        methods:{
            makeitemallcomplate: function(){
                _.each(this.order_items,function(item){
                    item.qty_success = (parseInt(item.qty) || 0)
                    item.status = 4
                });
                this.data_form.status = 4
            },
            caltotal(){

                _.each(this.order_items,function(item){
                    item.sub_total = item.qty * item.price;
                });
                this.updateTotal();
            },
            updateTotal: function(){
                let self =this;
                let sub_total = 0;
                let qty_total = 0;
                let qty_total_success = 0;
                let grand_total_success = 0;
                let shipping_fee_total = 0;
                _.each(self.order_items,function(item){
                    if(item.status != 5){
                        sub_total -= -item.sub_total;
                        qty_total -= -item.qty;
                        qty_total_success -= -item.qty_success;
                        grand_total_success -= - item.qty_success*item.price;
                        shipping_fee_total -= - item.shipping_fee;
                    }

                });
                this.data_form.grand_total =  shipping_fee_total + parseInt(sub_total);
                this.data_form.qty_total = qty_total;
                this.data_form.qty_total_success = qty_total_success;
                this.data_form.grand_total_success = grand_total_success;
                this.data_form.shipping_fee = shipping_fee_total;

            },
            formatPrice: function(value){
                return value ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : 0;
            },
            totalItem: function(item){
                let total =  item.qty * item.price;

                total = total ? total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : 0;

                return total;
            },

            remove (item) {

                // const index = this.order_items.indexOf(item) // ko cần thiết
                // if (index >= 0) this.item_select.splice(index, 1)

                // remove item_select

                var sku = item.sku;

                var idx = _.filter(this.item_select,function(it){
                    return it.sku == sku;
                });

                if(idx.length){
                    const index = this.item_select.indexOf(idx[0]) // ko cần thiết
                    if (index >= 0) this.item_select.splice(index, 1)
                }

            },
            setIsNew(status){
                this.is_new  = status;
            },
            save: function(){
                this.$refs.form.validate();
                var self = this;
                setTimeout(function(){
                    if(self.valid == false){
                        return false;
                    }
                    var data_order = JSON.parse(JSON.stringify(self.data_form));

                    data_order.order_items = JSON.parse(JSON.stringify(self.order_items));
                    self.axios.post('/admin/inventory/save',data_order)
                    .then(function(response){
                        if(response.data.error){
                            $.each(response.data.message,function(idx,message){

                                self.$toastr.w(
                                    message
                                );
                            });

                        }else{
                            self.$toastr.s(
                                    response.data.message

                                );
                            self.hide()

                        }
                        $('body').trigger('drawTable');
                    });
                },100);

            },

            setData: function(data){
               if(!data){
                    this.item_select = [];
                    this.data_form = JSON.parse(JSON.stringify(this.data_form_default));
                }else{

                    if(!data.data_item){
                        data.data_item = '[]';
                    }
                    var items = JSON.parse(data.data_item);
                    _.each(items,function(item){
                        item.status = parseInt(item.status);
                    });
                    this.order_items = items;

                    data.order_items = items;
                    data.qty_total_success = 0;
                    data.grand_total_success = 0;
                    this.data_form = data;

                    var it_sl = _.map(data.order_items,function(it){
                        return it.sku;
                    });

                    this.item_select =  _.filter(this.items,function(item){
                        return it_sl.includes(item.sku);
                    })
                    this.updateTotal();

                }

            },
            show: function(){
                this.edit_inventory_dialog = true;

            },
            hide: function(){
                this.edit_inventory_dialog = false;
            },

        },


        created: function(){
               var self = this;
                if (this.data_search.length == 0) {
                // Lazily load input items

                    var item_product = window.account_setting.all_product_data;
                    item_product.forEach((item)=>{
                        item.qty = 1;
                        item.sub_total = item.qty * item.base_price;
                        item.child.forEach((child)=>{
                            child.qty = 1;
                            child.sub_total = child.qty * child.base_price;
                        });
                        self.data_search.push(item);
                    });
                }
                var today = new Date();
                var dd = String(today.getDate()).padStart(2, '0');
                var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
                var yyyy = today.getFullYear();

                today = yyyy+'-'+mm+'-'+dd;
                this.data_form_default.created_date = today;


        }
    }
</script>
