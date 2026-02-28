<template>   
	<v-container>
		<v-dialog v-model="dialogform"   max-width="500"> 
	      	<v-card>
		        <v-card-title class="headline">Thêm/sửa kho hàng</v-card-title>
		        <v-card-text>
		        	<v-form  ref="form"  v-model="valid" lazy-validation>
		        		<v-text-field
	                        v-model="data.name"   
	                        label="Tên kho"   
	                        required :rules="rules"  
	                    ></v-text-field>
	                    <v-text-field
	                        v-model="data.address"   
	                        label="Địa chỉ"   
	                        required :rules="rules" dense
	                    ></v-text-field>
	                    <v-autocomplete
	                        v-model="district_select_item"
	                        :items="data_district" 
	                        item-text="description"
	                        item-value="select_value"
	                        label="Quận huyện"
	                         :filter="customFilter"
	                        placeholder="Tìm kiếm quận/huyện" 
	                        return-object
	                      ></v-autocomplete>

	                      <v-autocomplete
	                        v-model="data.ward"
	                        :items="data_ward" 
	                        item-text="description"
	                        item-value="description"
	                        label="Phường/Xã"
	                         :filter="customFilter"
	                        :disabled="data.district == ''"
	                        placeholder="Tìm kiếm phường/xã" 
	                      ></v-autocomplete>
	                      <v-text-field
	                        v-model="data.phone"   
	                        label="Số điện thoại"   
	                        required :rules="rules"  
	                    ></v-text-field>
                	</v-form>
		        </v-card-text>
	        	<v-card-actions>
		          	<v-spacer></v-spacer>
	         	 	<v-btn color="green darken-1" text @click="dialogform = false">Huỷ</v-btn>
		          	<v-btn color="green darken-1" :disabled="!valid" text @click="save()">Lưu</v-btn>
		        </v-card-actions>
		      </v-card>
	    </v-dialog>
		<v-card>
			<v-card-title>
		      	<div class="btn-group text-right">
		      		<v-btn small  class="mx-2" fab dark color="primary" @click="addItem()" >
				      	<v-icon dark>mdi-plus</v-icon>
				    </v-btn>
				</div>
			</v-card-title>
	 		<v-simple-table fixed-header height="500px"  >
		    	<template v-slot:default>
		      		<thead>
				        <tr>
				        	<th>STT</th>
				          	<th class="text-left">Tên kho</th>
				          	<th class="text-left">Địa chỉ</th>
				          	<th class="text-left">Số điện thoại</th>  
				          	<th></th>
				        </tr>
		      		</thead>
	      			<tbody>
		        		<tr v-for="(item,key) in list_warehouse" :key="key">
			          		<td>{{key+1}}</td>
			          		<td>{{item.name}}</td> 
			          		<td>{{item.address}}</td>
			          		<td>{{item.phone}}</td>
			          		<td> <v-icon  
						        small
						        @click="removeItem(key)"
						      >
						        mdi-delete
					      	</v-icon>
					      	<v-icon  
						        small
						        @click="editItem(key)"
						      >
						        mdi-pencil
					      	</v-icon>
					      </td>
	        			</tr>
		      		</tbody>
		    	</template>
		  	</v-simple-table> 
	  	</v-card>
	</v-container>	 
</template>
 <script>   
 	import {_} from 'vue-underscore';  
	export default {
	    data() {
		    return { 
		    	list_warehouse: window.account_setting.list_warehouse,
		    	rules: [
                  	v => !!v || 'Trường bắt buộc'
                ],
                data:{
                	name: '',
                	address: '',
                	province:'',
                	district: '',
                	ward: '',
                	phone: ''
                },
                valid: true,
                dialogform:false,
                data_district: [],
                district_select_item: {},
                data_ward: [],
                key:null,
                data_ward_all:[],
		    }
	  	},
	  	watch: {
	  		 district_select_item(val){
             
                if(val){
                    this.data_ward = _.filter(this.data_ward_all,function(dt){
                        return dt._district_id == val.id;
                    });
                    this.data.district = val.select_value;
                    this.data.province = val.province_name;

                }else{
                    this.data.district = '';
                    this.data.province = '';
                    this.data_ward = [];
                    this.data.ward = '';
                }
                
            },
	    },
	   
	 
	  	methods: {
	  		addItem: function(){ 
	  			this.dialogform = true;
	  			this.data = {
                	name: '',
                	address: '',
                	province:'',
                	district: '',
                	ward: '',
                	phone: ''
                };
                this.key = null;
                this.district_select_item = [];
	  		},
	  		editItem: function(key){
	  			this.dialogform = true;
	  			let item = this.list_warehouse[key];
	  			this.data = JSON.parse(JSON.stringify(item));
	  			let  district_select_item = _.filter(this.data_district,function(dst){
                        return dst.select_value == item.district;
                    });

                    if(district_select_item.length > 0){
                        this.district_select_item = district_select_item[0];
                    }
	  			this.key = key;
	  		},
	  		removeItem:function(key){
	  			if(confirm('Xác nhận xoá')){
		  			  this.list_warehouse.splice(key);
	  				this.axios.post('/admin/warehouse/savewarehouse',{data:this.list_warehouse})
		            .then(function(response){ 
		                self.$toastr.s(
                            'Xoá thành công'
                            
                        ); 
		            }).catch(error => {
		                 
		               
		            });
	  			}
	  		}, customFilter (item, queryText, itemText) {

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
	  		save: function(){
	  			var self = this;
	  			if(this.key == null){
	  				this.list_warehouse.push(JSON.parse(JSON.stringify(this.data)));
	  			}else{
	  				this.list_warehouse[this.key] = JSON.parse(JSON.stringify(this.data)); 
	  			}
	  			this.list_warehouse = JSON.parse(JSON.stringify(this.list_warehouse));
	  			this.axios.post('/admin/warehouse/savewarehouse',{data:this.list_warehouse})
		            .then(function(response){
		                self.dialogform = false;
		                self.$toastr.s(
                            'Lưu thành công'
                            
                        ); 
                        
		            }).catch(error => {
		                 
		               
		            });
	  		}
	  	},
	  	created: function() { 
			var self = this;
            this.axios.post('/admin/helper/datadistrict')
            .then(function(response){
                
                let data_district = response.data.data_district;
                _.each(data_district,function(item){
                    item.description  = item._prefix + ' ' + item._name + ' - ' + item.province_name;
                    item.select_value = item._prefix + ' ' + item._name;
                });
                self.data_district = data_district;
                let  data_ward_all = response.data.data_ward;
                _.each(data_ward_all,function(item){
                    item.description  = item._prefix + ' ' + item._name ;
                });
                self.data_ward_all = data_ward_all;
            }).catch(error => {
                 
               
            });
		}
	}
 </script>	  	
