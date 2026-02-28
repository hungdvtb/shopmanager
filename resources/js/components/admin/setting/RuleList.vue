<template>   
	<div>
		<loading :active.sync="isLoading" :is-full-page="fullPage"></loading>
		<v-dialog v-model="form_roles"   max-width="700"> 
	        <v-card>
	            <v-card-title class="headline">Thêm quyền</v-card-title>
	            <v-divider></v-divider>
	            <v-card-text>
	                <v-form ref="form" v-model="valid"> 
                        <v-text-field
					      v-model="data_form.name" dense
					      :rules="rules.required"
					      label="Tên"
					      outlined 
					      required
					    ></v-text-field>
                  		<v-simple-table
						    fixed-header
						    height="300px" >
						    <template v-slot:default>
						      	<thead>
					        		<tr>
							          	<th class="text-left">
							            	Tên Quyền
							          	</th>
							          	<th class="text-left">
								            Lựa chọn
							          	</th>
							          	<th v-show="data_form.id==1">
							          		Kich hoạt
							          	</th>
						        	</tr>
						      	</thead>
						      	<tbody>
						         	<tr v-for="rule in rules_available" :key="rule.code">
						         		<td>
						         			{{rule.label}} 
						         		</td>
						         		<td>
					         			 	<v-switch
										      	v-model="data_form.data_rules"
										      	color="primary" 
										      	:disabled="!rules_active.includes(rule.code)"
										      	:value="rule.code"
										    ></v-switch>
						         		</td>
						         		<td v-show="data_form.id==1">
						         			<v-switch
										      	v-model="rules_active"
										      	color="primary"   
										      	:value="rule.code"
										      	@change="createRemoveRule(rule.code)"
										    ></v-switch>
						         		</td>
						         		
						         	</tr>
						      	</tbody>
						    </template>
						  </v-simple-table>
	                </v-form>
	            </v-card-text>
	            <v-divider></v-divider> 
	            <v-card-actions>
	              <v-spacer></v-spacer>
	              <v-btn color="primary darken-1" text @click="form_roles = false">Đóng</v-btn>
	              <v-btn color="primary darken-1" :disabled="!valid ||  data_form.id==1"  text @click="saveData">Lưu</v-btn>  
	            </v-card-actions>
	        </v-card> 
	    </v-dialog>  
 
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
	      	height="calc(100vh - 220px)"
	      	class="elevation-1"
	      	:footer-props="{
		       	itemsPerPageOptions: [
			       		 30,50
			       ] }"> 
	    	<template v-slot:top> 
	    	 
	    		<v-card-title>
			      	<div class="btn-group text-right"> 
				  		<v-tooltip bottom >
						      <template v-slot:activator="{ on, attrs }">
						      	  <v-btn small  class="mx-2" fab dark color="primary"  @click="newRole()"  v-bind="attrs"
						          v-on="on">
								      	<v-icon dark>mdi-plus</v-icon>
								    </v-btn>  
						      </template>
						      <span>Tạo quyền mới</span>
					    </v-tooltip>  
					    <v-btn small  class="mx-2" fab  dark  color="primary" @click="drawTable()"  >
							      	<v-icon dark>mdi-reload</v-icon>
							    </v-btn>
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
	  
	    </v-data-table>  
	</div>	 
</template>
<script>  
 	import draggable from "vuedraggable";
 	import Loading from 'vue-loading-overlay'; 
 	import {_} from 'vue-underscore';
	export default {
	    data() {
		    return {  
		    	current_user_id: window.account_setting.current_user.id,
		    	isLoading: false,
                fullPage: true, 
                isCheck :false,
                allRoles: [],
                valid: true,
                createNew: false,
                rules_available: window.account_setting.rules_available,
                rules_active: [],
		    	rules: {
		    		emailRules: [
				        v => !!v || 'Email là bắt buộc',
				        v => /.+@.+\..+/.test(v) || 'Email phải đúng định dạng',
				      ],
				    required: [
		                  v => !!v || 'Trường bắt buộc'
		                ],  
				   

		    	},
		     	form_roles: false, 
		    	data_form:{ 
		    		name: '',  
		    		id: '',
		    		data_rules: []
		    	}, 
		    	data_form_default: {
		    		name:'',
		    		id: '',
		    		data_rules: []
		    	},
		    	totalDesserts: 0,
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
		          		'text': 'Tên Quyền', 
		          		'value': 'label'
		          	} 

		        ],
		    } 
	  	},
	  	computed: {
            useOption: function(){
                return this.attribute_type == 'select' || this.attribute_type == 'multiselect';
            }
        },
	  	watch: { 
	  		 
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
	  		changeStatus: function(user){
	    		var self = this;  

	    		this.axios.post('/admin/role/changestatus',{user_id: user.user_id,status: user.status})
                    .then(function(response){ 
                    	var stt = user.status == 1 ? 'Kích hoạt' : 'Vô hiệu hóa';
                         self.$toastr.s(
                            "Trạng thái nguời dùng '" + user.name + "' được đổi thành : " +stt
                        );                        
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
	    	},
	  		 
	  		createRemoveRule: function(rule){
	  			var is_active = this.rules_active.includes(rule);
	  			this.axios.post('/admin/role/addremoverule',{code: rule,active: is_active})
	  			.then(function(){
	  				var stt = is_active ? 'Kích hoạt' : 'Vô hiệu hóa';
                         
	  			}).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
	  		},
	  		drawTable: function(){
		  		this.draw = this.draw + 1;
		  	},
	  		saveData: function(){ 
	  			this.$refs.form.validate();
                var self = this;
                
                setTimeout(function(){
                    if(self.valid == false){
                        return false;
                    }
                    self.isLoading = true; 

                    self.axios.post('/admin/role/saverole',self.data_form)
                    .then(function(response){ 
                      	self.drawTable();     
                      	self.isLoading = false; 
                      	self.form_roles  = false;                       
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
                    
                },100); 
                
            },
            editItem: function(item){
            	var self = this;
            	this.isLoading = true;
            	this.axios.post('/admin/role/roledata',{id: item.id})
                    .then(function(response){ 
                    	self.isLoading = false;
                    	self.data_form = response.data.form;                      
                    	self.rules_active = response.data.rules_active;
                    	self.form_roles = true;
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
            },
            dbclickEvent(event,{item}){ 
 				this.editItem(item);
	  		},
	  		needCheck: function(){
                this.isCheck = false;
                this.createNew = false;
            },
            newRole:function(){
            	var self = this;
            	this.axios.post('/admin/role/rulelist' )
                    .then(function(response){ 
                         var data_form = JSON.parse(JSON.stringify(self.data_form_default)); 
			  			self.data_form = data_form;
			  			self.form_roles = true;
			  			self.rules_active = response.data;
                    }).catch(error => {
	                    var data_form = JSON.parse(JSON.stringify(self.data_form_default)); 
			  			self.data_form = data_form;
			  			self.form_roles = true;
	                });
	  			
	  		},
		  	loadData () {
		        this.loading = true
		        var self = this; 
 
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options  
		          	this.options['search'] = this.search;
 
		          	this.axios.post('/admin/role/rolelist', this.options )
                    .then(function(response){ 
                        self.loading = false;
                        var data = response.data;
                        let items = response.data.items;
                        let total = response.data.total;   
			            resolve({
			              items,
			              total 
			            })
                    }).catch(error => {
	                   // alert('')
	                   self.$toastr.w(
                                    'Xảy ra lỗi  load lại page'
                                );
	                   self.loading = false;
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