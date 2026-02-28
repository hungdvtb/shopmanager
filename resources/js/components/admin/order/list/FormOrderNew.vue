<template>
    
    <div>
        <loading :active.sync="isLoading"  
                        :is-full-page="true"></loading>
        
        <v-dialog v-model="show_form" fullscreen hide-overlay     >
            <v-card> 
                
                <v-toolbar dark color="primary">
                    <v-btn icon dark @click="show_form = false">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                    <v-toolbar-title>Tạo/sửa đơn hàng</v-toolbar-title>
                    <v-spacer></v-spacer>
                    <v-toolbar-items>
                    <v-btn dark text :disabled="!valid" text @click="save" >Lưu</v-btn>
                  </v-toolbar-items>
                </v-toolbar>
                <v-card-text> 
                    <v-form
                        ref="form"
                        v-model="valid"
                        lazy-validation
                      >
                        <v-row>
                            <v-col cols="7">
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
                                              <v-avatar v-if="data.item.image" left>
                                                <v-img :src="data.item.image"></v-img>
                                              </v-avatar>
                                              {{ data.item.sku }}
                                            </v-chip>
                                        </template>
                                        <template v-slot:item="data">
                                            <v-list-item-content>
                                                <v-list-item-title v-html="data.item.sku"></v-list-item-title> 
                                                <v-list-item-subtitle >{{data.item.sale_price ? data.item.sale_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}</v-list-item-subtitle>
                                            </v-list-item-content>
                                        </template>

                                    </v-autocomplete>
                                </v-card-text>
                                <v-card-text>
                                    <v-simple-table fixed-header>
                                        <template v-slot:default>
                                            <thead>
                                                <tr>
                                                    <th class="text-left font-weight-bold text-h6">STT</th>
                                                    <th class="text-left font-weight-bold text-h6" @dblclick="() => { hideColumns.push('sku') }"
                                                        v-show="!hideColumns.includes('sku')">Mã sản phẩm</th>
                                                    <th class="text-left font-weight-bold text-h6">Tên sản phẩm</th>
                                                    <th class="text-left font-weight-bold text-h6">Số lượng</th>
                                                    <th class="text-left font-weight-bold text-h6" @dblclick="() => { hideColumns.push('qty') }"
                                                        v-show="!hideColumns.includes('qty')">Có thể bán</th>
                                                    <th class="text-left font-weight-bold text-h6" @dblclick="() => { hidePrice = !hidePrice }"
                                                        v-show="!hidePrice">Giá
                                                        nhập</th>
                                                    <th class="text-left font-weight-bold text-h6">Đơn giá</th>
                                                    <th class="text-left font-weight-bold text-h6">Thành tiền</th> 
                                                    <th class="text-left font-weight-bold text-h6">Xoá</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr v-for="(item,key) in order_items" :key="item.sku">
                                                    <td>{{ key+1 }}</td>
                                                    <td v-show="!hideColumns.includes('sku')">{{ item.sku }}</td>
                                                    <td>{{ item.name }}</td>
                                                    <td><input v-model="item.qty" type="number" @change="caltotal()"></td>
                                                    <td v-show="!hideColumns.includes('qty')">{{data_stock[item.sku]}}</td>
                                                    <td v-show="!hidePrice">{{
                                                        item.base_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                                                        + 'đ' }}</td>
                                                    <td><input v-model="item.sale_price" @change="caltotal()" type="number"></td>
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

                                </v-card-text>
                                 <v-divider></v-divider>
                                <v-row>
                                    <v-col cols="7">
                                        <v-row v-if="data_order['id']">
                                            <v-col cols="6"><v-text-field
                                            v-model="data_order['order_code']"   outlined width="50%"
                                            :label="attribute_default.order_code.label"  :append-icon="'mdi-pencil'" @click:append="allow_edit_order_code=false"
                                            :readonly="allow_edit_order_code"   dense  
                                        ></v-text-field></v-col>
                                        </v-row>
                                          
                                        <v-card  v-if="show_conversion">
                                            <v-card-title class="subheading font-weight-bold">Thông tin chuyển đổi</v-card-title>

                                            <v-divider></v-divider>
                                            <v-list dense>
                                                <v-list-item
                                                  v-for="(label, key) in conversion_header_detail"
                                                  :key="key"
                                                >
                                                    <v-list-item-content >{{ label }}:</v-list-item-content>
                                                    <v-list-item-content class="align-end" >{{ order_conversion_item[key.toLowerCase()] }}</v-list-item-content>
                                                </v-list-item>
                                            </v-list>
                                        </v-card>
                                        <v-card v-if="data_order['id']">
                                             <v-virtual-scroll 
                                                :items="order_history"
                                                :item-height="50"
                                                height="300" 
                                              >
                                                <template v-slot:default="{ item }">
                                                        <v-list-item>
                                                            <v-list-item-avatar>
                                                                 {{item.user_name}}
                                                            </v-list-item-avatar>

                                                          <v-list-item-content>
                                                            <v-list-item-title>{{ item.description }}</v-list-item-title>
                                                          </v-list-item-content>

                                                          <v-list-item-action>
                                                                {{item.created_at}}
                                                          </v-list-item-action>
                                                        </v-list-item>
                                                </template>
                                              </v-virtual-scroll>
                                        </v-card>
                                    </v-col>
                                    <v-col cols="5">
                                        <v-card-text class="mx-auto">
                                            <v-list>
                                                <v-list-item>
                                                    <v-list-item-content class="font-weight-bold"> {{attribute_default.order_sub_total.label}}:</v-list-item-content>
                                                    <v-list-item-content class="align-end">{{formatPrice(data_order.order_sub_total)}}</v-list-item-content>
                                                </v-list-item>
                                                <v-list-item>
                                                    <v-list-item-content class="font-weight-bold">{{attribute_default.order_shipping.label}}:</v-list-item-content>
                                                    <v-list-item-content class="align-end"><input class="form-control" type="number" @change="updateTotal" v-model="data_order.order_shipping"/><v-btn @click="freeship()" :color="color_freeship" dense>Freeship</v-btn></v-list-item-content>

                                                </v-list-item>
                                                
                                                <v-list-item>
                                                    <v-list-item-content class="font-weight-bold">{{attribute_default.order_discount.label}}:</v-list-item-content>
                                                    <v-list-item-content class="align-end"><input type="number" class="form-control" @change="updateTotal" v-model="data_order.order_discount"/>

                                                    </v-list-item-content>
                                                </v-list-item>

                                                <v-list-item>
                                                    <v-list-item-content class="font-weight-bold">{{attribute_default.order_grand_total.label}}:</v-list-item-content>
                                                    <v-list-item-content class="align-end">{{formatPrice(data_order.order_grand_total)}}</v-list-item-content>
                                                </v-list-item> 
                                                <v-list-item>
                                                    <v-list-item-content class="font-weight-bold">Giá nhập:</v-list-item-content>
                                                    <v-list-item-content class="align-end">{{formatPrice(data_order.base_price_total)}}</v-list-item-content>
                                                </v-list-item> 
                                            </v-list>
                                        </v-card-text>
                                    </v-col>
                                </v-row>
                            </v-col>
                            <v-col cols="5">
                                <perfect-scrollbar> 
                                    <v-card-text>
                                        <h4>Thông tin đơn hàng</h4>
                                        <input type="hidden" v-model="data_order.id"/>
                                        <v-select
                                            v-model="data_order['order_status']" outlined
                                            :items="order_status_options"
                                                :rules="rules" dense
                                            :label="attribute_default.order_status.label"  
                                            required
                                          ></v-select>

                                           <v-autocomplete
                                            v-model="data_order['user_id']" outlined
                                            :items="all_user" 
                                             dense
                                            :label="attribute_default.user_id.label"  
                                             
                                          ></v-autocomplete>
                                        <v-text-field
                                            v-model="data_order['customer_name']"   outlined
                                            :label="attribute_default.customer_name.label"  
                                            required :rules="rules" dense
                                        ></v-text-field>
                                        <v-text-field
                                            v-model="data_order['customer_phone']"   outlined
                                            :label="attribute_default.customer_phone.label"   
                                            required :rules="rules" dense
                                        ></v-text-field>
                                        <v-textarea
                                            v-model="data_order['customer_address']"   outlined
                                            :label="attribute_default.customer_address.label"    
                                            required :rules="rules" dense  rows="3"
                                        ></v-textarea>  
                                        
                                        <v-row>
                                             
                                            <v-col cols="6">
                                                   <v-autocomplete
                                                        v-model="district_select_item" outlined
                                                        :items="data_district" 
                                                        item-text="description"
                                                        item-value="key_value"
                                                        label="Quận huyện" clearable
                                                        dense
                                                        :filter="customFilter"
                                                        placeholder="Tìm kiếm quận/huyện" 
                                                        return-object
                                                      ></v-autocomplete>
                                            </v-col>
                                            <v-col cols="6">

                                                <v-autocomplete
                                                v-model="data_order.ward"
                                                :items="data_ward"  outlined
                                                item-text="description"
                                                item-value="description"
                                                label="Phường/Xã" clearable
                                                dense
                                                :filter="customFilter"
                                                :disabled="data_order.district == ''"
                                                placeholder="Tìm kiếm phường/xã" 
                                              ></v-autocomplete>
                                          </v-col>
                                      </v-row>
                                        <div  v-for="attribute_data in attributes" :key="attribute_data.attribute_code" >
                                            <v-text-field outlined
                                                 v-if="attribute_data.attribute_type == 'text' || attribute_data.attribute_type == 'date'"
                                                v-model="data_order[attribute_data.attribute_code]"
                                                dense
                                                :label="attribute_data.attribute_label"
                                                :type="attribute_data.attribute_type"
                                              ></v-text-field>
                                            <v-text-field outlined
                                                 v-if="attribute_data.attribute_type == 'link'" 
                                                v-model="data_order[attribute_data.attribute_code]"
                                                dense
                                                :label="attribute_data.attribute_label" 
                                              ></v-text-field>
                                            <v-textarea outlined
                                               v-if="attribute_data.attribute_type == 'textarea'"
                                               v-model="data_order[attribute_data.attribute_code]"
                                                dense
                                                :label="attribute_data.attribute_label"
                                                :type="attribute_data.attribute_type"
                                                 rows="4"
                                            ></v-textarea>

                                            <v-switch
                                            outlined
                                             v-if="attribute_data.attribute_type == 'boolean'"
                                              v-model="data_order[attribute_data.attribute_code]"
                                              :label="attribute_data.attribute_label"
                                            ></v-switch>
                                              <v-autocomplete outlined
                                                v-if="attribute_data.attribute_type == 'select' || attribute_data.attribute_type == 'multiselect'" 
                                                v-model="data_order[attribute_data.attribute_code]"
                                               :items="attribute_data.options"
                                                 dense
                                                chips
                                                small-chips
                                               :label="attribute_data.attribute_label"
                                                :multiple="attribute_data.attribute_type == 'multiselect'"
                                                 
                                              ></v-autocomplete> 
                                            

                                            <v-file-input outlined v-if="attribute_data.attribute_type == 'image'" v-model="data_order[attribute_data.attribute_code]"  :label="attribute_data.attribute_label" ></v-file-input>
                                        </div>
                                    </v-card-text>
                                </perfect-scrollbar>
                            </v-col>
                        </v-row>
                   
                    </v-form> 
                </v-card-text>
            </v-card>
        </v-dialog> 
    </div>
</template>
<script> 
    import Loading from 'vue-loading-overlay'; 
    import 'vue-loading-overlay/dist/vue-loading.css';  
    import {_} from 'vue-underscore';
    export default { 
        data(){
            return { 
                order_history:[],
                data_district: [],
                district_select_item: {},
                data_ward: [],
                data_ward_all:[],
                allow_edit_order_code: true,
                isLoading: false,
                is_freeship: false,
                hidePrice: false,
                hideColumns: [],
                color_freeship: '',
                data_order: {}, 
                order_items: [],
                searchproduct:'',
                all_user: window.account_setting.all_user,
                order_status_options: window.account_setting.order_status_options,
                attributes: window.account_setting.order_attributes,
                attribute_default: window.account_setting.attribute_order_default,
                data_search:[],
                data_stock: {},
                conversion_header_detail: {},
                item_select: [],
                show_form: false, 
                valid: true,
                show_conversion: false,
                order_conversion_item: {},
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
                        item.parent_id = item.id;
                        item.parent_sku = item.sku; 
                        item.sub_total = item.qty*item.sale_price;
                        item.stock = 0;
                        dt.push(item);
                    }else{
                        
                        _.each(item.child,function(child){
                            child.image = item.image;
                            child.parent_id = item.id;
                            child.parent_sku = item.sku;
                            child.sub_total = child.qty*child.sale_price;
                            item.stock = 0;
                            dt.push(child);
                        });
                    }
                }) 
                return dt; 

            },
        },
        watch: {
            district_select_item(val){
             
                if(val){
                    this.data_ward = _.filter(this.data_ward_all,function(dt){
                        return dt._district_id == val.id;
                    });
                    this.data_order.district = val.select_value;
                    this.data_order.province = val.province_name;

                }else{
                    this.data_order.district = '';
                    this.data_order.province = '';
                    this.data_ward = [];
                    this.data_order.ward = '';
                }
                
            },
           
            item_select(val){
                var self = this;
                var dts = JSON.parse(JSON.stringify(val));
                var old_data = {}; 
                this.data_stock = {};
                _.each(JSON.parse(JSON.stringify(this.order_items)),function(item){
                    old_data[item.sku] = item;
                    
                });
                this.order_items = [];
            
                _.each(dts,function(it){
                    self.data_stock[it.sku] = 0;
                    if(typeof old_data[it.sku] != 'undefined'){
                        self.order_items.push(old_data[it.sku]);
                    }else{
                        var itm =  {
                            id: '',
                            order_id: '',
                            product_id: it.id,
                            parent_id: it.parent_id,
                            sku: it.sku,
                            parent_sku: it.parent_sku,
                            base_price: it.base_price,
                            sale_price: it.sale_price,
                            weight: it.weight,
                            shipping_price: 0,
                            discount_price: 0,
                            final_price: 0,
                            qty: 1,
                            name: it.name,
                            sub_total: 0

                        } 

                        itm.sub_total = itm.qty * itm.sale_price;
                        self.order_items.push(itm);
                    }
                }); 
                this.caltotal();
                if(dts.length > 0){
                    this.axios.post('/admin/product/getstock',{data: this.data_stock})
                    .then(function(response){
                        self.data_stock = response.data;
                    });
                }
                
                
            },
            searchproduct (val) { 
                var self =this;
                
            },
        },
        components:{
            loading: Loading
        },
  
        methods:{
            caltotal(){
               
                _.each(this.order_items,function(item){
                    item.sub_total = item.qty * item.sale_price;
                });
                this.updateTotal();
            },
            freeship: function(){
                if(!this.is_freeship){
                    this.is_freeship = true;
                    this.color_freeship = 'primary';
                    this.data_order.order_discount =  this.data_order.order_discount - (parseInt( this.data_order.order_shipping) || 0);
                }else{
                    this.is_freeship = false; 
                     this.color_freeship = '';
                    this.data_order.order_discount -=  - (parseInt( this.data_order.order_shipping) || 0);
                }
                
                this.caltotal();
            },
            updateTotal: function(){
                var self =this;
                var sub_total = 0;
                var order_grand_total = 0;
                _.each(self.order_items,function(item){
                    sub_total += item.sub_total;
                });
                this.data_order.order_sub_total = sub_total;
                this.data_order.order_grand_total =  this.data_order.order_shipping - (- this.data_order.order_discount) -(- this.data_order.order_sub_total); 
                this.data_order.base_price_total = _.reduce(this.order_items,function(sum,item){
                    return sum + (item.base_price * item.qty);
                },0);
            },
            formatPrice: function(value){
                return value ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : 0;
            },
            totalItem: function(item){
                var total =  item.qty * item.sale_price;

                total = total ? total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : 0;

                return total;
            },
            setOrderConversionData: function(item){
                item = JSON.parse(JSON.stringify(item));  
             
                this.order_conversion_item = item;
                this.data_order.customer_address = item.customer_address;
                this.data_order.customer_phone = item.customer_phone;
                this.data_order.customer_name = item.customer_name;
                this.show_conversion = true;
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
            save: function(){ 

                this.$refs.form.validate();
                var self = this;
                
                setTimeout(function(){
                    if(self.valid == false){

                        return false;
                    }
                    self.isLoading = true;
                    var data_order = JSON.parse(JSON.stringify(self.data_order));  

                    data_order.order_items = JSON.parse(JSON.stringify(self.order_items));
                    data_order.order_conversion_item = self.order_conversion_item;
                    self.axios.post('/admin/order/save',data_order)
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
                         self.isLoading = false;
                    }); 
                },100);
               
            },
         
            setData: function(data){  
                this.allow_edit_order_code = true;
                if(!data){
                    this.item_select = []; 
                    this.is_freeship = false;
                    this.color_freeship = '';
                    this.data_order = JSON.parse(JSON.stringify(window.account_setting.default_data_order));
                    this.district_select_item = {};
                }else{

                    if(!data.order_item_data){
                        data.order_item_data = '[]';
                    }
                    var order_item_data =  JSON.parse(data.order_item_data);

                    if(data.id==null || data.id==''){

                        _.each(order_item_data,function(item){
                            item.id = null
                        });
                    }
                     
                    
                    this.order_items = order_item_data; 
                    
                    data.order_items =order_item_data;
                   
                    if(data.order_discount < 0){
                        this.is_freeship = true;
                        this.color_freeship = 'success';
                    }else{
                        this.is_freeship = false;
                        this.color_freeship = '';
                    }
                    this.data_order = data;
                    

                    var it_sl = _.map(data.order_items,function(it){
                        return it.sku;
                    });
                    var self = this;
                    let  district_select_item = _.filter(this.data_district,function(dst){
                                                    return dst.select_value.trim() == data.district.trim()  && data.province.trim() == dst.province_name.trim();
                                                });

                    if(district_select_item.length > 0){
                        this.district_select_item = district_select_item[0];
                    }else{
                        this.district_select_item = {};
                    }
                    
                    this.item_select =  _.filter(this.items,function(item){
                        return it_sl.includes(item.sku);
                    })

                }
                
            },
            show: function(){
                this.show_form = true;
                this.hidePrice = false;
                this.hideColumns = [];
                this.loadinghistory();
            },
            loadinghistory: function(){
                this.order_history = [];
                var self = this;
                if(this.data_order['id']){
                    self.axios.post('/admin/order/history',{id: this.data_order.id})
                        .then(function(response){
                             self.order_history = response.data;
                        });
                }
            },
            hide: function(){
                this.show_form = false;
                this.show_conversion = false;
            },
            customFilter (item, queryText, itemText) {

                const text =  this.removeAccents(itemText).toLowerCase();
                const searchText = this.removeAccents(queryText).toLowerCase()

                return text.indexOf(searchText) > -1 ;
            },
            removeAccents(str) {
                var AccentsMap = [
                    "aàảãáạăằẳẵắặâầẩẫấậ",
                    "AÀẢÃÁẠĂẰẲẴẮẶÂẦẨẪẤẬ",
                    "dđ", "DĐ",
                    "eèẻẽéẹêềểễếệ",
                    "EÈẺẼÉẸÊỀỂỄẾỆ",
                    "iìỉĩíị",
                    "IÌỈĨÍỊ",
                    "oòỏõóọôồổỗốộơờởỡớợ",
                    "OÒỎÕÓỌÔỒỔỖỐỘƠỜỞỠỚỢ",
                    "uùủũúụưừửữứự",
                    "UÙỦŨÚỤƯỪỬỮỨỰ",
                    "yỳỷỹýỵ",
                    "YỲỶỸÝỴ"    
                ];
                for (var i=0; i<AccentsMap.length; i++) {
                    var re = new RegExp('[' + AccentsMap[i].substr(1) + ']', 'g');
                    var char = AccentsMap[i][0];
                    str = str.replace(re, char);
                }
                return str;
            },
        },
        
         
        created: function(){
             var self = this;
            if (this.data_search.length == 0) { 
            var item_product = window.account_setting.all_product_data; 
            
                    item_product.forEach((item)=>{
                        item.qty = 1;
                        item.sub_total = item.qty * item.sale_price;
                        item.child.forEach((child)=>{
                            child.qty = 1;
                            child.sub_total = child.qty * child.sale_price;
                        });
                        self.data_search.push(item);
                    });  
            }     
            this.data_order = JSON.parse(JSON.stringify(window.account_setting.default_data_order)); 
            this.conversion_header_detail =   window.account_setting.conversion_setting.conversion_detail_header ;
      
            var self = this;
             
            let data_district = window.account_setting.datadistrict.data_district;
            _.each(data_district,function(item,key){
             
                item.description  = item._prefix + ' ' + item._name + ' - ' + item.province_name;
                item.key_value = item.id;
                item.select_value = item._prefix + ' ' + item._name;
            }); 
            self.data_district = data_district;
            let  data_ward_all = window.account_setting.datadistrict.data_ward;
            _.each(data_ward_all,function(item){
                item.description  = item._prefix + ' ' + item._name ;
            });
            self.data_ward_all = data_ward_all;
        }
    }
</script>
<style scoped>
.ps {
  height: calc(100vh - 160px)
}
 
 
.col-6{
    padding: 0 12px;
}
.v-card__text{
    padding: 2px 13px;
}
</style>