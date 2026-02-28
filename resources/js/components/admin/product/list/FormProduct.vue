<template>
    <div>
        <loading :active.sync="isLoading"  
                        :is-full-page="true"></loading>
        <v-dialog v-model="dialog" :fullscreen="zoomfull"  max-width="800px">
            <v-img v-if="image_zoom"    :src="image_zoom" ></v-img>
        </v-dialog>
        <v-dialog v-model="show_form" fullscreen hide-overlay   >
            <v-card> 
                
                <v-toolbar dark color="primary">
                  <v-btn icon dark @click="show_form = false">
                    <v-icon>mdi-close</v-icon>
                  </v-btn>
                  <v-toolbar-title>Tạo/sửa sản phẩm</v-toolbar-title>
                  <v-spacer></v-spacer>
                  <v-toolbar-items>
                    <v-btn dark text :disabled="!valid" text @click="save" >Save</v-btn>
                  </v-toolbar-items>
                </v-toolbar>
                <v-card-text> 
                    <v-form
                        ref="form"
                        v-model="valid"
                        lazy-validation
                      >
                       
                        <input type="hidden" v-model="data_product['id']"/>

                        <v-row>
                            <v-col cols="6">
                                <v-text-field
                                    v-model="data_product['sku']" 
                                    :label="attribute_default.sku.label"
                                    :rules="rules"
                                    required dense
                                    outlined
                                    :placeholder="attribute_default.sku.label"
                                  ></v-text-field>
                            </v-col>
                            <v-col cols="6">
                                <v-text-field
                                    v-model="data_product['name']" 
                                    :label="attribute_default.name.label"
                                    required :rules="rules"
                                    outlined dense
                                    :placeholder="attribute_default.name.label"
                                  ></v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-text-field
                                    v-model="data_product['base_price']"  type="number"
                                    :label="attribute_default.base_price.label" suffix="đ"
                                    required :rules="rules"
                                    outlined dense
                                    :placeholder="attribute_default.base_price.label"
                                  ></v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-text-field
                                v-model="data_product['sale_price']"  type="number"
                                :label="attribute_default.sale_price.label" suffix="đ"
                                required :rules="rules" dense
                                outlined
                                    :placeholder="attribute_default.sale_price.label"
                              ></v-text-field>
                            </v-col>
                            <v-col cols="6">
                                <v-text-field
                                v-model="data_product['weight']"  type="number"
                                :label="attribute_default.weight.label" suffix="g"
                                 dense required :rules="rules"
                                outlined
                                    :placeholder="attribute_default.weight.label"
                              ></v-text-field>
                            </v-col>
                            <v-col cols="3">
                                <v-file-input outlined dense show-size label="Ảnh sản phẩm" v-model="data_product['image_product']" accept="image/png, image/jpeg, image/bmp" ></v-file-input>
                                <v-img v-if="data_product.image" @click="viewImage(data_product.image)"  max-width="200" max-height="200" :src="data_product.image"></v-img>
                            </v-col>
                            <v-col cols="3">
                                <v-select dense outlined
                                    v-model="data_product['type_product']"
                                    :items="options_product_type"
                                    :disabled="data_product['id'] != ''"
                                    :label="attribute_default.type_product.label"
                                    required
                                  ></v-select>
                            </v-col>
                            <v-col cols="6">
                                <v-text-field dense outlined
                                    
                                    v-model="data_product['link_source']"
                                    outlined

                                    append-icon="mdi-link"
                                     @click:append="openlink(data_product['link_source'])"
                                     placeholder="Link nhập"
                                    label="Link nhập" 
                                  ></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row v-if="data_product['type_product'] == 1  ">
                            <v-col cols="12">
                                <h4>Tạo sản phẩm con</h4>
                                <div v-if="sku_generated == false">
                                    <v-card-text>
                                        <h2 class="title mb-2">Chọn thuộc tính</h2>

                                        <v-chip-group
                                            v-model="attribute_generated_selected"
                                            column
                                            multiple
                                        >
                                            <v-chip v-for="attr in attribute_generate_sku" :key="attr.attribute_code" :value="attr" filter outlined>{{attr.attribute_label}}</v-chip>
                                     
                                        </v-chip-group>
                                    </v-card-text>  

                                    <v-card-text v-if="attribute_generated_selected.length > 0">
                                        <h2 class="title mb-2">Chọn options</h2>
                                        <v-card-text 
                                            v-for="attr_selected in attribute_generated_selected" :key="attr_selected.attribute_code"
                                        >
                                            <h4 class="title mb-2">{{attr_selected.attribute_label}}</h4>
                                            <v-chip-group
                                                v-model="attribute_generated_option_selected[attr_selected.attribute_code]['option_selected']"
                                                column 
                                                multiple
                                              >
                                                <v-chip v-for="opt in attr_selected.options" :key="opt.id" :value="opt" filter outlined>{{opt.text}}</v-chip>
                                                 
                                            </v-chip-group>
                                        </v-card-text>  
                                        
                                    </v-card-text>  
                                    <v-card-text><v-btn @click="generatedSub()" color="primary"  dark >Tạo mã</v-btn></v-card-text>
                                </div>
                                <div v-if="sku_generated == true">
                                    <v-col cols="11">
                                    <v-simple-table fixed-header height="300px">
                                        <template v-slot:default>
                                          <thead>
                                            <tr>
                                              <th class="text-left">Tên sản phẩm</th>
                                              <th class="text-left">Mã sản phẩm</th>
                                              <th class="text-left">Giá nhập</th>
                                              <th class="text-left">Giá bán</th>
                                              <th></th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            <tr v-for="(item,key) in child_sku_data" :key="key">
                                              <td><input v-model="item.name" style="width: 100%" /></td>
                                              <td><input v-model="item.sku"  style="width: 100%" /></td>
                                              <td><input v-model="item.base_price" type="number" style="width: 100%" /></td>
                                              <td><input v-model="item.sale_price"  type="number" style="width: 100%"/></td>
                                              <td><v-icon
                                                    small
                                                    @click="removeGenerated(key)"
                                                  >
                                                    mdi-delete
                                                </v-icon>
                                                </td>
                                            </tr>
                                          </tbody>
                                        </template>
                                      </v-simple-table>
                                      <v-btn @click="addGenerated()">
                                            Thêm
                                      </v-btn>
                                      <v-btn @click="backtogenerate()" v-if="!data_product['id']">
                                            Tạo lại
                                      </v-btn> 
                                  </v-col>
                                </div>
                            </v-col> 
                        </v-row>
                               
                   
                        <h4>Thông tin thêm</h4>
                         
                        <v-row>
                            <v-col cols="6"   v-for="attribute_data in attributes" :key="attribute_data.attribute_code" >
                            
                                <v-text-field dense outlined
                                     v-if="attribute_data.attribute_type == 'text' || attribute_data.attribute_type == 'date'"
                                    v-model="data_product[attribute_data.attribute_code]"
                                
                                    :label="attribute_data.attribute_label"
                                    :type="attribute_data.attribute_type"
                                    outlined
                                    :placeholder="attribute_data.attribute_label"
                                  ></v-text-field>
                                <v-text-field dense outlined
                                     v-if="attribute_data.attribute_type == 'link'" 
                                    v-model="data_product[attribute_data.attribute_code]"
                                    outlined

                                    append-icon="mdi-link"
                                     @click:append="openlink(data_product[attribute_data.attribute_code])"
                                    :placeholder="attribute_data.attribute_label"
                                    :label="attribute_data.attribute_label" 
                                  ></v-text-field>

                                <v-textarea dense outlined
                                   v-if="attribute_data.attribute_type == 'textarea'"
                                   v-model="data_product[attribute_data.attribute_code]"
                                    outlined
                                    :placeholder="attribute_data.attribute_label"
                                    dense
                                    :label="attribute_data.attribute_label"
                                    :type="attribute_data.attribute_type"
                                ></v-textarea>

                                <v-switch
                                dense outlined
                                 v-if="attribute_data.attribute_type == 'boolean'"
                                  v-model="data_product[attribute_data.attribute_code]"
                                  :label="attribute_data.attribute_label"
                                ></v-switch>
                                  <v-autocomplete dense outlined
                                    v-if="attribute_data.attribute_type == 'select' || attribute_data.attribute_type == 'multiselect'" 
                                    v-model="data_product[attribute_data.attribute_code]"
                                   :items="attribute_data.options"
                                     
                                    chips
                                    small-chips
                                   :label="attribute_data.attribute_label"
                                    :multiple="attribute_data.attribute_type == 'multiselect'"
                                     
                                  ></v-autocomplete> 
                                

                                <v-file-input outlined dense v-if="attribute_data.attribute_type == 'image'" v-model="data_product[attribute_data.attribute_code]"  :label="attribute_data.attribute_label" ></v-file-input> 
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
    import {_} from 'vue-underscore';
    export default { 
        data(){
            return {
                attributes: window.account_setting.product_attributes,
                attribute_default: window.account_setting.attribute_product_default,
                data_product: {},
                valid_before: false,
                attribute_generate_sku: window.account_setting.attribute_generate_sku,
                show_form: false,
                isLoading: false,
                valid: true,
                rules: [
                  v => !!v || 'Trường bắt buộc'
                ],
                lazy: true,
                sku_generated: false,
                image_zoom: '',
                attribute_generated_selected: [],
                attribute_generated_option_selected: [],
                zoomfull: false,
                dialog: false,
                child_sku_data: [],
                items: ['Foo', 'Bar', 'Fizz', 'Buzz'],
                fullPage: true, 
                options_product_type: [
                    {value:0,text:'Đơn'},
                    {value: 1,text:'Có mã phụ'}

                ],  
            }
        },
        computed: {
            
        }, 
        components:{
            Loading,
             
        },
        methods:{
            backtogenerate: function(){
                this.sku_generated = false;
                this.child_sku_data = [];
            },
            convertSku: function(){
                var self = this;
                $.each(this.child_sku_data,function(i,e){
                    e.sku = self.removeAccents(e.sku).toUpperCase();
                });
            },
            addGenerated: function(){
                this.child_sku_data.push({
                    sku:this.data_product['sku'],
                    name:this.data_product['name'],
                    sale_price: this.data_product['sale_price'],
                    base_price: this.data_product['base_price'],
                    id:''
                });
            },
            removeGenerated: function(idx){
                this.child_sku_data.splice(idx, 1);
            },
            openlink: function(link){
                var win = window.open(link, '_blank');
                 win.focus();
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
            generatedSub: function(){
                var self = this;
                this.$refs.form.validate();
                this.valid_before = true;
                setTimeout(function(){
                    if(self.valid){


                    self.child_sku_data = [];
                    let attributes = self.generateVariation(JSON.parse(JSON.stringify(self.attribute_generated_option_selected)));

                    let sku_generated = [];
                    _.each(attributes, function (options) {
                        var  sku, name, base_price, sale_price, variation;

                      
                        sku = self.data_product['sku'] + _.reduce(options, function (memo, option) {
                            return memo + '-' + option.text;
                        }, '');
                        sku = self.removeAccents(sku).toUpperCase();
                        name = self.data_product['name'] + _.reduce(options, function (memo, option) {
                            return memo + ' ' + option.text;
                        }, '');
                         
     
                        sale_price = self.data_product['sale_price'];
                        base_price = self.data_product['base_price']; 

                       
                        variation = {
                            sku: sku,
                            name: name,
                            sale_price: sale_price,
                            base_price: base_price,
                            id: ''
                            
                        };
                        
                        self.child_sku_data.push(variation); 
                    }, self);
                    self.sku_generated = true;}
                },100);
                
                
            },
            generateVariation: function (attributes) {
         
                return _.reduce(attributes, function (matrix, attribute) {
                    var tmp = [];

                    _.each(matrix, function (variations) {
                        _.each(attribute.option_selected, function (option) { 
                            tmp.push(_.union(variations, [option]));
                        });
                    });

                    if (!tmp.length) {
                        return _.map(attribute.option_selected, function (option) { 
                            return [option];
                        });
                    }

                    return tmp;
                }, []); 
              

            },
            changezoom: function(){
                if(this.zoomfull == false){
                    this.zoomfull = true
                }else{
                    this.zoomfull = false;
                }
            },
            viewImage: function(url){
                this.image_zoom = url;
                this.dialog = true;
            },
            save: function(){ 
                this.$refs.form.validate();
                this.valid_before = true;
                var self = this;
                setTimeout(function(){
                    if(self.valid == false){
                        return false;
                    }
                    self.isLoading = true;
                    var data_product = self.data_product;
                    
                    var data = new FormData();
                    $.each(data_product,function(key,value){
                        data.append(key,value);
                    });
                    
                    data.append('child_product_data',JSON.stringify( self.child_sku_data));
                    self.axios.post('/admin/product/save',data,{headers: {
                        'Content-Type': 'multipart/form-data'
                    }})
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
                            $('body').trigger('drawTable');
                            self.hide() 
                         
                        }
                        self.isLoading = false
                    }); 
                },100);
               
            },
         
            setData: function(data){  
                this.data_product = data; 
                this.sku_generated = data.child_sku_data.length > 0;
                this.child_sku_data = data.child_sku_data;
            },
            show: function(){
                this.show_form = true;
                if(this.valid_before){
                    this.$refs.form.resetValidation();
                }
               
            },
            hide: function(){
                this.show_form = false;
                 
            }
        },
        watch: {
            attribute_generated_selected: function(newValue){
                let dt = JSON.parse(JSON.stringify(newValue));
                var dtt = {};
                var self = this;
                $.each(dt,function(i,v){
                    v.option_selected = [];
                    if(typeof self.attribute_generated_option_selected[v.attribute_code] != 'undefined'){
                        v.option_selected = self.attribute_generated_option_selected[v.attribute_code]['option_selected'];
                    }
                    dtt[v.attribute_code] = v;
                });
                this.attribute_generated_option_selected = dtt; 
            }
        }, 
        created: function(){
             this.data_product = JSON.parse(JSON.stringify(window.account_setting.default_data_product));

        }
    }
</script>
<style scoped>
.ps {
  height: calc(100vh - 160px)
}
.v-text-field{
    padding: 0;
}
.v-text-field__details{
    min-height: 0
}
.col-6,.col-3{
    padding: 0 12px;
}
.v-card__text{
    padding: 2px 10px;
}
</style>