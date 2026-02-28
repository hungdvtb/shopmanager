<template>   
	<v-container>
		<loading :active.sync="isLoading" :is-full-page="fullPage"></loading>
			<v-dialog v-model="form_attribute"   max-width="700"> 
	        <v-card>
	            <v-card-title class="headline">{{data_form.id ? 'Sửa' : 'Tạo mới'}} thuộc tính {{type_list == '0' ? 'sản phẩm': 'đơn hàng'}}</v-card-title>
	            <v-divider></v-divider>
	            <v-card-text>
	                <v-form ref="form" v-model="valid"> 
                        <v-text-field
                                v-model="data_form.attribute_label"   outlined
                                label="Tên thuộc tính"  
                                required   dense
                            ></v-text-field>
                        <v-text-field
                                v-model="data_form.attribute_code"   outlined
                               	label="Mã thuộc tính" :disabled="data_form.id != null"
                                required   dense
                            ></v-text-field>
                        <v-checkbox v-model="data_form.show_on_filter" dense  label="Hiển thị lọc"></v-checkbox>
						<v-checkbox v-model="data_form.show_on_list" dense  label="Hiển thị danh sách"></v-checkbox>
                      	<v-select :disabled="data_form.id != null" outlined :items="type_attribute" dense v-model="data_form.attribute_type" required label="Kiểu thuộc tính"></v-select>
                      	<v-card>
                          	<v-list   v-show="data_form.attribute_type == 'select' || data_form.attribute_type == 'multiselect'"> 
			  					 
		  						<v-subheader>Thuộc tính lựa chọn</v-subheader>
		  						<draggable  :list="data_form.options" handle=".handle">
			  						<v-list-item v-for="(item, i) in data_form.options" :key="i" >
			  							<v-list-item-content>
			  								<v-text-field
									            v-model="item.value"
									            outlined  dense
									            hide-details
									          

									        >
									        	<template v-slot:prepend>
										              <v-tooltip
										                bottom
										              >
										                <template v-slot:activator="{ on }">
										                  <v-icon class="handle" v-on="on">mdi-dots-vertical</v-icon>
										                </template>
										                Sắp xếp
										              </v-tooltip>
									            </template>
									            <template v-slot:append-outer>
										              <v-tooltip
										                bottom
										              >
										                <template v-slot:activator="{ on }">
										                  <v-icon @click="removeAt(i,data_form.options)" >mdi-close</v-icon>
										                </template>
										                Xoá
										              </v-tooltip>
									            </template>
									        </v-text-field>
			  							</v-list-item-content>
			  						</v-list-item>
			  					</draggable>
			  					<v-btn small  class="mx-2" fab dark color="primary" @click="addItem(data_form.options)" >
							      	<v-icon dark>mdi-plus</v-icon>
							    </v-btn> 
			  				</v-list>
			  			</v-card>
	                </v-form>
	            </v-card-text>
	            <v-divider></v-divider> 
	            <v-card-actions>
	              <v-spacer></v-spacer>
	              <v-btn color="primary darken-1" text @click="form_attribute = false">Đóng</v-btn>
	              <v-btn color="primary darken-1" text @click="saveData">Lưu</v-btn>  
	            </v-card-actions>
	        </v-card>
	        
	    </v-dialog> 
		<v-row>
			<v-col cols="5">
				<v-data-table
		      		:headers="headers"
			      	v-model="selected"
			      	:items="desserts"
			      	:options.sync="options"
			      	item-key="id" 
				  	 
			      	show-select
			      	:search="search"
			      	:sort-by.sync="sortBy"
					  	:sort-desc.sync="sortDesc"
			      	:server-items-length="totalDesserts"
			      	:loading="loading" 
			      	fixed-header
			      	@dblclick:row="dbclickEvent"
			      	height="calc(100vh - 300px)"
			      	class="elevation-1"
			      	:footer-props="{
				       	itemsPerPageOptions: [
					       		10,30,50
					       ] }"> 
			    	<template v-slot:top> 
			    		<v-card-text>
			    			<v-tabs v-model="type_list" background-color="transparent" color="basil">
			    				<v-tab>
			    					Sản phẩm
			    				</v-tab>
			    				<v-tab>
			    					Đơn hàng
			    				</v-tab>
			    			</v-tabs>
			    		</v-card-text>
			    		<v-card-title>
					      	<div class="btn-group text-right"> 
						  		<v-tooltip bottom >
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab dark color="primary"  @click="createAttribute()"  v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-plus</v-icon>
										    </v-btn>  
								      </template>
								      <span>Tạo thuộc tính</span>
							    </v-tooltip> 
							    <v-tooltip bottom>
							      	<template v-slot:activator="{ on, attrs }">
							      	  	<v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="confirmRemove()" :disabled="!selected.length" v-bind="attrs"
								          v-on="on">
									      	<v-icon dark>mdi-delete</v-icon>
									    </v-btn>  
							      	</template>
							      	<span>Xoá đơn</span>
							    </v-tooltip>
							</div>   
							<v-spacer></v-spacer>
							<v-text-field
						        v-model="search"
						        append-icon="mdi-magnify"
						        label="Tìm kiếm"
						        single-line
						        hide-details
						      ></v-text-field>
						</v-card-title>
						<v-card-text> 
						</v-card-text> 
				    </template> 
				    <template v-slot:item.status="{ enable }">
       				 	{{item.enable == 1 ? 'Kích hoạt' : 'Vô hiệu hoá'}}

      				</template>
			    </v-data-table>
			</v-col>
			<v-col cols="7">
				<base-material-card class="px-5 py-3" color="primary">
  					<template v-slot:heading>
            			<v-tabs
				          	v-model="tabs"
				          	background-color="transparent"
				          	slider-color="white"
				        >
			          		<span class="subheading font-weight-light mx-3" style="align-self: center" >Cài đặt khác</span>
      						<v-tab class="mr-3">
                				<v-icon class="mr-2">
                  					mdi-format-columns
                				</v-icon>
                				Săp xếp
              				</v-tab>
              				<v-tab class="mr-3">
                				<v-icon class="mr-2">
                  					mdi-cog-transfer-outline
                				</v-icon>
                				Thuộc tính cơ bản
              				</v-tab>  
              				<v-tab class="mr-3" v-show="type_list == 1">
                				<v-icon class="mr-2">
                  					mdi-truck
                				</v-icon>
                				Trạng thái vận đơn
              				</v-tab>
              				<v-tab class="mr-3" v-show="type_list == 1">
                				<v-icon class="mr-2">
                  					mdi-cart
                				</v-icon>
                				Khác
              				</v-tab>
              			</v-tabs>
      				</template>

      				<v-tabs-items
			            v-model="tabs"
			            class="transparent">
			            <v-tab-item>
          					<v-card-text>
						  		<v-row>
						  			<v-col cols="6">
						  				<v-list color="primary" dark class="full-height">
						  					<v-subheader>Hoạt động</v-subheader>
						  					<v-list-item-group class="full-height" >
						  						<draggable  @end="saveOrderAttribute" :list="enable_attributes" class="full-height" group="attribute">
							  						<v-list-item v-for="(item, i) in enable_attributes" :key="i" >
							  							<v-list-item-content v-text="item.attribute_label">
							  							</v-list-item-content>
							  						</v-list-item>
							  					</draggable>
						  					</v-list-item-group>
						  				</v-list>
						  			</v-col>
						  			<v-col cols="6">
						  				 <v-list color="secondary" dark class="full-height">
						  					<v-subheader>Không hoạt động</v-subheader>
						  					<v-list-item-group class="full-height" >
						  						<draggable  @end="saveOrderAttribute" :list="disable_attributes" class="full-height" group="attribute">
							  						<v-list-item v-for="(item, i) in disable_attributes" :key="i" >
							  							<v-list-item-content v-text="item.attribute_label">
							  							</v-list-item-content>
							  						</v-list-item>
							  					</draggable>
						  					</v-list-item-group>
						  				</v-list>
						  			</v-col>
						  		</v-row>
						  	</v-card-text>
        				</v-tab-item>
        				<v-tab-item>
          					<v-card-text>
          						<v-simple-table fixed-header height="calc(100vh - 285px)"  >
							    	<template v-slot:default>
							      		<thead>                  
						                    <tr>
						                      	<th>Tên</th>
						                      	<th>Hiện lọc</th>
						                      	<th>Hiện bảng</th> 
						                    </tr>
						              	</thead>
						      			<tbody>
							        		<tr v-for="(attr,code ) in base_attr" :key="code">
						                    	<td><v-text-field outlined hide-details dense v-model="attr.label"/></td>
						                    	<td><v-checkbox   v-model="attr.show_on_filter"/></td>
						                    	<td><v-checkbox   v-model="attr.show_on_list"/></td>
						                    </tr>
							      		</tbody>
							    	</template>
							  	</v-simple-table> 
							  	<br/>
							  	<v-btn small  class="mx-2" fab dark color="primary" @click="savebaseattribute" >
							      	<v-icon dark>mdi-content-save-all</v-icon>
							    </v-btn>
						  	</v-card-text>
        				</v-tab-item>
        				<v-tab-item v-show="type_list == 1">
          					<v-card-text>
      						 	<v-list>  
			  						<draggable  :list="order_status" handle=".handle">
				  						<v-list-item v-for="(item, i) in order_status" :key="i" >
				  							<v-list-item-content>
				  								<v-text-field
										            v-model="item.label"
										            outlined  dense
										            hide-details
										          	:color="item.color" 
										        >
										        	<template v-slot:prepend>
										              	<v-tooltip
											                bottom
										              	>
											                <template v-slot:activator="{ on }">
											                  <v-icon class="handle" v-on="on">mdi-dots-vertical</v-icon>
											                </template>
											                	Sắp xếp
										              	</v-tooltip>
										            </template>
										            <template v-slot:append> 
										                  	<v-menu 
														      	:close-on-content-click="false"
														      	 min-width="300px"
														      	 max-height="500px" 
														      	offset-y>
																<template v-slot:activator="{ on, attrs }">
															        <v-icon
													                    v-bind="attrs"
													                    :color="item.color"
													                    v-on="on"
													                  >mdi-palette</v-icon> 
													                   
															  	</template> 
															 
														  		<v-card-text>
															  		 <v-color-picker v-model="item.color"   hide-inputs ></v-color-picker>
															  	</v-card-text> 
														    </v-menu>
										          
										            </template>
										            <template v-slot:append-outer>
											            
										                  <v-icon v-if="item.is_new" @click="removestatus(i)" >mdi-close</v-icon>
										                  <v-switch v-if="!item.is_new" hide-details v-model="item.enable"></v-switch>
										                
										            </template>
										        </v-text-field>
				  							</v-list-item-content>
				  						</v-list-item>
				  					</draggable> 
				  					<br/>
							  		<v-btn small  class="mx-2" fab dark color="primary" @click="addstatus()" >
								      	<v-icon dark>mdi-plus</v-icon>
								    </v-btn> 
								    <v-btn small  class="mx-2" fab dark color="primary" @click="savestatus()" >
								      	<v-icon dark>mdi-content-save-all</v-icon>
								    </v-btn> 
				  				</v-list>
						  	</v-card-text>
        				</v-tab-item>
        				<v-tab-item v-show="type_list == 1">
        					<v-card-text>
        						<v-row>
        							<v-col cols="4">
        								<v-text-field label="Phí ship mặc định" type="number" v-model="shipping_default" @change="saveShippingDefault()"/>
        							</v-col>
        						</v-row>
        					</v-card-text>
        				</v-tab-item>
 	 				</v-tabs-items>
    			</base-material-card>
			</v-col> 
		</v-row>  
	</v-container>	 
</template>
<script>  
 	import draggable from "vuedraggable";
 	import Loading from 'vue-loading-overlay'; 
 	import {_} from 'vue-underscore';
	export default {
	    data() {
		    return {  
		    	isLoading: false,
                fullPage: true, 
		    	type_list: 0,
		    	type_attribute: window.account_setting.type_attribute,
		    	totalDesserts: 0,
		    	valid: true,
		    	shipping_default: window.account_setting.shipping_default,
		    	order_status : window.account_setting.order_status,
		    	tabs: 0,
		    	base_attr: window.account_setting.base_attribute.product,
		    	hide_column: [],
		    	disable_attributes: [ ],
	      		enable_attributes: [ ],
		    	image_zoom: '',
		    	form_attribute: false,
		    	data_form:{
		    		attribute_code: '',
		    		attribute_type: '',
		    		attribute_label:'',
		    		id:null,
		    		object_type: 'product',
		    		show_on_filter: true,
		    		show_on_list: true,
		    		remove_opt:[],
		    		options: [{value:'',id:''}]
		    	},
		    	data_form_default:{
		    		attribute_code: '',
		    		attribute_type: '',
		    		attribute_label:'',
		    		id:null,
		    		remove_opt:[],
		    		object_type: 'order',
		    		show_on_filter: true,
		    		show_on_list: true,
		    		options: [{value:'',id:''}]
		    	},

		    	zoomfull: false,
		    	dialog: false,
		        desserts: [],
		        search: null,
		        sortBy: 'id',
		        draw: 0,
        		sortDesc: true,  
		        loading: true,
		        searchTimeout: {},
		        filters: {},   
		        options: {},
		        selected: [],
		        headers: [ 
		          	{
		          		'text': 'ID',
		          		'value': 'id',
		          		'width': 50
		          	},
		          	{
		          		'text': 'Tên',
		          		'value': 'attribute_label'
		          	},
		          	{
		          		'text': 'Mã',
		          		'value': 'attribute_code'
		          	},
		          	{
		          		'text': 'Kiểu',
		          		'value': 'attribute_type'
		          	},
		          	{
		          		'text': 'Sắp xếp',
		          		'value': 'order'
		          	},
		          	{
		          		'text': 'Trạng thái',
		          		'value': 'enable'
		          	},

		        ],
		    } 
	  	},
	  	computed: {
            useOption: function(){
                return this.attribute_type == 'select' || this.attribute_type == 'multiselect';
            }
        },
	  	watch: { 
	  		type_list:{
	  			handler(){
	  				this.base_attr = this.type_list == 0 ?  window.account_setting.base_attribute.product : window.account_setting.base_attribute.order ;
	  				this.loadData()
		            .then(data => {
		             
		              this.desserts = data.items
		              this.totalDesserts = data.total
		            }); 
	  			},
	  			deep:true
	  		},
	  		draw:{
	  			handler(){
	  				 
	  				this.loadData()
		            .then(data => {
		             
		              this.desserts = data.items
		              this.totalDesserts = data.total
		            }); 
	  			},
	  			deep:true
	  		}, 
	  		search:{
	  			handler(){ 
	  				var self = this;
	  				clearTimeout(this.searchTimeout);
	  				this.searchTimeout = setTimeout(function(){
	  					self.loadData()
			            .then(data => {
			           
			              self.desserts = data.items
			              self.totalDesserts = data.total
			            }) 
	  				},500);
	  				
	  			},
	  			deep:true
	  		}, 
	      	options: {
		        handler () { 
		          this.loadData()
		            .then(data => {
		             
		              	this.desserts = data.items
		              	this.totalDesserts = data.total
		            })
		        },
	        	deep: true,
	      	},
	    },
	    mounted () {
	      
	    },
	  	methods: {
	  		saveShippingDefault: function(){
            	this.axios.post('/admin/setting/savesetting',{data:this.shipping_default,type:'shipping_default'})
                .then(function(response){
                     
                }); 
            },
	  		addstatus: function(){
	  			var self = this;
            	var biggest_value = self.order_status.length ?  Math.max.apply(Math, self.order_status.map(function(o) { return o.value; })) : 1;
             
            	var value = biggest_value ?  ++biggest_value : 1;
                this.order_status.push({value:value,label:'',is_new: true,enable: 1,color: '#f00'});
	  		},
	  		removestatus(idx) {
                this.order_status.splice(idx, 1);
            },
	  		savestatus: function(){
	  			var self = this;
                var data_post = this.order_status;
                this.axios.post('/admin/objectattribute/saveorderstatus',{data:data_post})
                .then(function(response){
                     self.order_status = response.data;
                    self.$toastr.s(
                                'Lưu thành công'
                                
                            );
                }); 
	  		},
	  		savebaseattribute(){
	    		var self = this;
	    		this.isLoading = true;
	    		var type = this.type_list == 0 ? 'product' : 'order';
	    		this.axios.post('/admin/objectattribute/savebaseattribute',{data:self.base_attr,type: type})
                .then(function(response){ 
                	self.$toastr.s(
                                'Lưu thành công'
                            );
                	self.isLoading = false;
                });
	    	},
	  		createAttribute:function(){
	  			var data_form = JSON.parse(JSON.stringify(this.data_form_default));
	  			data_form.object_type = this.type_list == 0 ? 'product' : 'order';
	  			this.data_form = data_form;
	  			this.form_attribute = true;
	  		},
	  		dbclickEvent(event,{item}){ 

	  			 this.editAttribute(item);
	  		},
	  		editAttribute: function(data){
	    		var self = this;
	    		self.isLoading  = true;
	    		var attribute_id = data.id; 
	    		this.axios.post('/admin/objectattribute/getdata',{'attribute_id': attribute_id})
	                .then(function(response){ 
	                	let attribute_detail = response.data;
	                 		attribute_detail.remove_opt = [];
	             		 self.data_form = attribute_detail;
	             		 self.isLoading = false;
	             		 self.form_attribute = true;                    
	                }).catch(error => { 
	                    self.isLoading = false;
	                    self.$toastr.w(
                                'Có lỗi kiểm tra lại'
                            );
	                });
	    		
	     
	    	},
		  	drawTable: function(){
		  		this.draw = this.draw + 1;
		  	},
		  	removeAt(idx,items) {
		  		if(items[idx].id !=''){
		  			this.data_form.remove_opt.push(items[idx].id);
		  		}
                items.splice(idx, 1);
            },
            addItem: function(items) { 
                items.push({value:'',id:''});
            },
            saveOrderAttribute: function(){
		        var self = this;
		        this.isLoading = true;
		        var type = this.type_list == 0 ? 'product' : 'order';
		        this.axios.post('/admin/objectattribute/saveattributeorder',{'object_type': type, 'disable_attributes':self.disable_attributes,'enable_attributes':this.enable_attributes})
		            .then(function(response){ 
		              self.drawTable();
		            }).catch(error => { 
		               
		            });
		    },
            saveData: function(){

                var self = this;
               
                var data_post  = this.data_form;
 				this.isLoading = true;
                this.axios.post('/admin/objectattribute/save',data_post)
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
                        self.drawTable();
                        self.form_attribute = false;
                     
                    }
                    self.isLoading = false;
                    
                }); 
            },
		  	loadData () {
		        this.loading = true
		        var self = this; 

		        self.isLoading = true;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options  
		          	this.options['search'] = this.search;

		          	this.options['type']  = this.type_list == 0 ? 'product': 'order';
		          	this.axios.post('/admin/objectattribute/list', this.options )
                    .then(function(response){
                        self.loading = false
                        self.isLoading = false;
                        var data = response.data;
                        let items = response.data.items;
                        let total = response.data.total;  
                        self.enable_attributes = data.enable_attributes;
                        self.disable_attributes = data.disable_attributes;
			            resolve({
			              items,
			              total 
			            })
                    }).catch(error => {
	                   // alert('Xảy ra lỗi  load lại page')
	                   
	                });
		           
		        })
	      	},
	      
	  	},
	  	components:{  
		  	Loading
	  	},
	  	created: function(){ 
	  		 
	  	} 	
		    
	}
 </script> 
 <style scoped>
 	.col-xl, .col-xl-auto, .col-xl-12, .col-xl-11, .col-xl-10, .col-xl-9, .col-xl-8, .col-xl-7, .col-xl-6, .col-xl-5, .col-xl-4, .col-xl-3, .col-xl-2, .col-xl-1, .col-lg, .col-lg-auto, .col-lg-12, .col-lg-11, .col-lg-10, .col-lg-9, .col-lg-8, .col-lg-7, .col-lg-6, .col-lg-5, .col-lg-4, .col-lg-3, .col-lg-2, .col-lg-1, .col-md, .col-md-auto, .col-md-12, .col-md-11, .col-md-10, .col-md-9, .col-md-8, .col-md-7, .col-md-6, .col-md-5, .col-md-4, .col-md-3, .col-md-2, .col-md-1, .col-sm, .col-sm-auto, .col-sm-12, .col-sm-11, .col-sm-10, .col-sm-9, .col-sm-8, .col-sm-7, .col-sm-6, .col-sm-5, .col-sm-4, .col-sm-3, .col-sm-2, .col-sm-1, .col, .col-auto, .col-12, .col-11, .col-10, .col-9, .col-8, .col-7, .col-6, .col-5, .col-4, .col-3, .col-2, .col-1{
	padding: 0 12px;
}
 	.v-input--selection-controls{
 		margin-top: 0;
 	}
 </style>