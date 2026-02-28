
<template>   
	<v-container>
		<div class="card card-primary"> 
		    <v-dialog v-model="dialog_delelte" persistent max-width="290"> 
			      <v-card>
			        <v-card-title class="headline">Xác nhận</v-card-title>
			        
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="green darken-1" text @click="dialog_delelte = false">Huỷ</v-btn>
			          <v-btn color="green darken-1"  text @click="removeSelected()">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
	        <form-order  ref="order_form" ></form-order>  
			<v-card> 
				<v-data-table
				      :headers="headers"
				      v-model="selected"
				      :items="desserts"
				      :options.sync="options"
				      item-key="id" 
				      show-select
				      :calculate-widths="true"
				      :search="search"
				      :sort-by.sync="sortBy"
     				  :sort-desc.sync="sortDesc"
				      :server-items-length="totalDesserts"
				      :loading="loading"
				      @dblclick:row="dbclickEvent"
				      fixed-header
				      height="calc(100vh - 300px)"
				      class="elevation-1"
				      :footer-props="{
					       itemsPerPageOptions: [
					       	50,100,500
					       ]
					    }"


			    > 
		 		<template v-slot:item.detail_order="{ item }">
	       				<v-menu  min-width="300px"  	 max-height="500px"   	 :close-on-content-click="false" offset-y>
							<template v-slot:activator="{ on, attrs }">
						        <v-btn
						          color="primary darken-1"  
						          small
						          text
						           
						          v-bind="attrs"
						          v-on="on" >
						           	 Chi tiết
						        </v-btn>
						  	</template> 
						  	<v-card light>
						  		 <v-list dense>
						  		 	<v-subheader>Thông tin đơn hàng</v-subheader> 
						  		 	<v-list-item v-for="(dt,k) in details_item" :key="k">  
							          	<v-list-item-content> 
							          		<v-list-item-title>{{dt.text}}</v-list-item-title>
								            <v-list-item-subtitle>{{item[dt.value]}}</v-list-item-subtitle>
							          	</v-list-item-content>
						  		 	</v-list-item>
						  		 </v-list>
						  	</v-card>
					    </v-menu>  
	      			</template> 
			    <template v-slot:item.action="{ item }">
       				 
				   
			      	<v-icon
				         
				        class="mr-2"
				        v-if="!item.order_id"
				        @click="createOrder(item)"
				      >
				       mdi-share-outline
				      </v-icon>
      			</template>
			    <template v-slot:item.customer_phone="{ item }">
       				<span :class="phone_data[item.customer_phone]  > 1 ? 'red--text' : ''">{{item.customer_phone}}</span>
      			</template>
      			<template v-slot:item.status="{ item }">
       				 <v-select
			          :items="order_status_list"
			          item-text="label"
			          dense hide-details
			          v-model="item.status"
			          @change="quickupdate(item,'status')"
			          outlined
			        ></v-select>
      			</template>
      			<template v-slot:item.link="{ item }">
       				 <a v-bind:href="item.link" v-show="item.link" target="_blank">Link</a>
      			</template>
      			<template v-slot:item.order_note="{ item }">
	       				<v-menu  min-width="800px"  	 max-height="400px"   	 :close-on-content-click="false" offset-y>
							<template v-slot:activator="{ on, attrs }">
						       
						      	<v-btn
						          color="primary darken-1"  
						          small
						          text
						           
						          v-bind="attrs"
						          v-on="on" >
						           	 Chi tiết
						        </v-btn>
												   
						  	</template> 
						  	<v-card light>
						  		<v-card-title>Ghi chú</v-card-title>
						  		<v-card-text>
						  			<v-form @submit.prevent="addComment(item)">
							  			<v-text-field v-model="item.new_comment"  />
							      </v-form>
							    </v-card-text>
							    <v-card-text>
							    	<v-timeline
								         v-show="item.order_note.length > 0"
								    >
								      <v-timeline-item 
								        v-for="(note,key) in item.order_note"
								        :key="key" 
								         small 
								         right
								      > 
								        <span slot="opposite">{{ note.user_name + ' ' + note.created }}</span>
								        <v-card class="elevation-2"  >
								          	 <v-card-text class="padding" v-html="note.content"></v-card-text>
								           
								        </v-card>
								      </v-timeline-item>
								    </v-timeline>
							    </v-card-text>
						  	</v-card>
					    </v-menu> 
      			</template>
      			 
      			<template v-slot:item.employ="{ item }">
       				<v-select
			          :items="order_employ_list"
			          label="Nhân viên"
			          item-text="label"
			          v-model="item.employ"
			          dense hide-details
			          @change="quickupdate(item,'employ')"
			          outlined
			        ></v-select>
      			</template>

		    	<template v-slot:top>
		    		<v-card-text>
		    			<v-btn-toggle borderless
				          v-model="order_status"
				          multiple
				        >
			        	 	<v-btn color="primary" dense  text v-for="stt in order_status_list"  :key="stt.value">
					             {{  stt.label + ' ('+ result_status['total_status_'+stt.value] +')'}}
				          	</v-btn>
				    	</v-btn-toggle>
	    			 	<!-- <v-tabs show-arrows v-model="order_status" background-color="transparent"  color="basil">	
      						<v-tabs-slider color="primary"></v-tabs-slider>
						   	<v-tab v-for="stt in order_status_list"  :key="stt.value" >
						   		  
						   		{{  stt.label + ' ('+ result_status['total_status_'+stt.value] +')'}}
						   	</v-tab>
					  	</v-tabs> -->
		    		</v-card-text>
		    		<v-card-title>
				      	<div class="btn-group text-right">  
					    	<v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="confirmRemove()" :disabled="!selected.length" >
						      	<v-icon dark>mdi-delete</v-icon>
						    </v-btn> 
						    <v-menu
							      	v-model="menu_filter"
							      	:close-on-content-click="false"
							      	 min-width="1100px"
							      	 max-height="500px" 
							      	offset-y>
									<template v-slot:activator="{ on, attrs }">
								        <v-btn
								          color="primary"
								          small
								          dark
								          fab
								          class="mx-2"
								          v-bind="attrs"
								          v-on="on" >
								           	<v-icon dark>mdi-filter</v-icon>
								        </v-btn>
								  	</template> 
								  	<v-card light>
								  		
								  		<v-card-text>
									  		<v-row>
									  			<v-col cols="4">
									  				<v-text-field
					                                  
					                                    v-model="filter_apply.order_date.from"					                                
					                                    label="Từ ngày"
					                                    type="date"
				                                  	></v-text-field>
				                                  	<v-text-field
					                                  
					                                    v-model="filter_apply.order_date.to"					                                
					                                    label="Đến ngày"
					                                    type="date"
				                                  	></v-text-field>
				                                </v-col>
				                                <v-col cols="4">
									  				<v-autocomplete
											            v-model="filter_apply.tag"
											            :items="all_tag"  
											            chips
											            small-chips
											            label="Tag" 
											            multiple
											          ></v-autocomplete>
				                                </v-col>
				                                <v-col cols="4">
									  				<v-autocomplete
											            v-model="filter_apply.status"
											            :items="order_status_list"  
											            chips

											             item-text="label"
      													item-value="value"
											            small-chips
											            label="Trạng thái" 
											            multiple
											          ></v-autocomplete>
				                                </v-col>
				                                  	 
									  		</v-row> 
									  	</v-card-text>
								  	</v-card>
							    </v-menu>
							     <v-menu
							      	v-model="menu_column"
							      	:close-on-content-click="false"
							      	 min-width="600px" 
							      	offset-y>
									<template v-slot:activator="{ on, attrs }">
								        <v-btn
								          color="primary"
								          small
								          dark
								          fab
								          class="mx-2"
								          v-bind="attrs"
								          v-on="on" >
								           	<v-icon dark>mdi-format-columns</v-icon>
								        </v-btn>
								  	</template> 
								  	<v-card  max-width="600" color="#fff"> 
								  		<v-card-text>
									  		<v-row>
									  			<v-col cols="6">
									  				<v-list color="primary" dark> 
									  					<v-list-item-group >
									  						<draggable  :list="headers" group="columnheader">
										  						<v-list-item v-for="(item, i) in headers" :key="i" >
										  							<v-list-item-content v-text="item.text">
										  							</v-list-item-content>
										  						</v-list-item>
										  					</draggable>
									  					</v-list-item-group>
									  				</v-list>
									  			</v-col>
									  			<v-col cols="6">
									  				 <v-list color="secondary" dark> 
									  					<v-list-item-group  >
									  						<draggable  :list="hide_column" group="columnheader">
										  						<v-list-item v-for="(item, i) in hide_column" :key="i" >
										  							<v-list-item-content v-text="item.text">
										  							</v-list-item-content>
										  						</v-list-item>
										  					</draggable>
									  					</v-list-item-group>
									  				</v-list>
									  			</v-col>
									  		</v-row>
									  	</v-card-text>
									  	 
								  	</v-card>
							    </v-menu>
							<v-btn small  class="mx-2" fab  dark  color="primary" @click="drawTable()"  >
						      	<v-icon dark>mdi-reload</v-icon>
						    </v-btn>
						</div> 
						<v-spacer></v-spacer>
						<v-text-field
					        v-model="search"
					        append-icon="mdi-magnify"
					        label="Tìm kiếm nhanh(Mã đơn,Sản phẩm,Số ĐT,Tên khách hàng)"
					        single-line
					        hide-details
					      ></v-text-field>
					</v-card-title> 
					<v-card-text></v-card-text>
			    </template>
			    </v-data-table>
			</v-card> 
		</div> 
	</v-container>	 
</template>
<script>  
	import Loading from 'vue-loading-overlay'; 
 	import draggable from "vuedraggable";
 	import FormOrder from './FormOrderNew.vue'; 
 	import {_} from 'vue-underscore';
	export default {
	    data() {
		    return { 
		    	details_item: window.account_setting.conversion_setting.details_item,	 
		    	order_employ_list: window.account_setting.conversion_setting.conversion_employ,
		    	order_status_list: window.account_setting.conversion_setting.conversion_status_setting,
		    	filter_default : [],
		    	order_status: [],
		    	result_status: {},
		    	fullPage: true,
		    	all_tag:window.account_setting.conversion_setting.all_tag,
		     
		    	singleExpand:true,
		    	expanded:[],
		    	dialog_delelte: false,
		    	reason: '',
		    	filter_text:['text','textarea','link'],
		    	totalDesserts: 0,
		    	hide_column: [],
		    	image_zoom: '',
		    	new_comment: '',
		    	zoomfull: false,
		    	dialog: false,
		        desserts: [],
		        search: '',
		        sortBy: 'id',
		        draw: 0,
        		sortDesc: true,
        		filter_apply:{
        			order_date: {from:null,to:null},
        			tag:[],
        			status:[]
        		},
        		menu_filter:'',
        		menu_column: '',
		        loading: true,
		        searchTimeout: {},
		        filters: {},   
		        options: {},
		        selected: [],
		        headers: [ 
		          	
		        ],
		    } 
	  	},
	  	watch: { 
	  		order_status: function(newvl){
	  			var self = this;
	  			this.filter_apply.status  = _.map(newvl,function(vl){
	  				return self.order_status_list[vl].value;
	  			}); 
		  		 
	  		},
	  		headers: function(newValue){
	  			let savecookie = [];
	  	 
	  			$.each(newValue,function(i,h){ 
	  				savecookie.push(h.value);
	  			}); 
	  			localStorage[window.account_setting.account_id+'user_header_cookie_order_lead'] =  JSON.stringify(savecookie);

	  		}, 
	  		draw:{
	  			handler(){
	  				this.loadData()
		            .then(data => {
		             	this.phone_data = data.phone_data
		              	this.desserts = data.items
		              	this.totalDesserts = data.total
		            }) 
	  			},
	  			deep:true
	  		}, 
	  		search:{
	  			handler(){
	  				var self = this;
	  				clearTimeout(this.searchTimeout);
	  				this.searchTimeout = setTimeout(function(){
	  					self.drawTable();			           
	  				},500);
	  				
	  			},
	  			deep:true
	  		}, 
	  		filter_apply: {
		        handler () {
		        	var self = this;
		  			  
		        	this.drawTable();
		        },
	        	deep: true,
	      	},
	      	options: {
		        handler () {
		        	this.drawTable();
		        },
	        	deep: true,
	      	},
	    },
	    mounted () {
	      
	    },
	  	methods: {
	  		addComment: function(item){
	  			var content = item.new_comment; 
	  			if(content == ''){
	  				return false;
	  			}
	  			var self = this;
	  			this.axios.post('/admin/orderconversion/addcomment',{content: content,id: item.id})
                .then(function(response){
                	item.order_note = response.data;
                    item.new_comment = '';
                });
                return false;
	  		},
	  		quickupdate: function(item,type){
	  			var self = this;
	  			this.axios.post('/admin/orderconversion/quickupdate',{item: item,type:type})
                    .then(function(response){
                    	self.$toastr.s(
                             'Đã cập nhật'
                                    
                        ); 
                        self.drawTable();
                    });
	  		},
	  		dbclickEvent(event,{item}){ 
	  			if(!item.order_id){
	  				
	  			 this.createOrder(item);
	  			}
	  		},
	  		removeSelected:function(){
	  			var self = this;
	  			this.dialog_delelte = false;
	  			this.reason_delete = '';
	  			var selected_id_delete = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			this.axios.post('/admin/orderconversion/removemany',{deleted_ids: selected_id_delete})
                    .then(function(response){
                    	self.$toastr.s(
                                    'Xoá thành công'
                                    
                        ); 
                        self.drawTable();
                    });
	  		 
	  		},
	  		applyfilter: function(){
	  			this.drawTable();
	  		},
	  		 
	  		confirmRemove: function(){
	  			this.dialog_delelte = true;
	  		},
	  	  
	  		deleteItem(item){
	  			if(confirm('Xác nhận xoá')){
		  			let id = item.id;
	  				var self = this;
	  				this.axios.delete('/admin/orderconversion/remove/'+id)
                    .then(function(response){
                    	self.$toastr.s(
                                    'Xoá thành công'
                                    
                        );  
                        self.drawTable();
                    });
	  			}

	  		},
	  		createOrder(item){
	  			this.$refs.order_form.setData();
		  		this.$refs.order_form.show();
		  		this.$refs.order_form.setOrderConversionData(item);
	  		},
	  		editItem(item){ 
	  			item =JSON.parse(JSON.stringify(item)); 
	  			item = this.revertDataAttribute(item); 
	  			this.$refs.order_form.setData(item);
		  		this.$refs.order_form.show();
	  		},
		  	showFormEdit(){
		  		this.$refs.order_form.setData();
		  		this.$refs.order_form.show();
		  	},
		   
		  	drawTable: function(){
		  		this.draw = this.draw + 1;
		  	},
		  	isJson(str) {
			    try {
			        JSON.parse(str);
			    } catch (e) {
			        return false;
			    }
			    return true;
			},
		  	loadData () {
		        this.loading = true
		        var self = this;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options 
		          	var filter_apply = this.filter_apply;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['search'] = this.search;
		    
		          	localStorage[window.account_setting.account_id+'filter_save_cookie_lead'] = JSON.stringify(this.options);
		          	this.axios.post('/admin/orderconversion/list', this.options )
                    .then(function(response){
                        self.loading = false
                        let items = response.data.items;
                        let total = response.data.total;
                        let phone_data = response.data.phone_data;
                        self.result_status = response.data.result_status;
                       	_.each(items,function(item){
                       		item.customer_phone =  '0' + item.customer_phone;
                       		item.new_comment = ''; 
                       		item.order_note =  item.order_note == '' || item.order_note == null ? [] : (self.isJson(item.order_note) ?    JSON.parse(item.order_note) : [{content:item.order_note,user_name: '',created:''}]) ;
                       	});
			            resolve({
			              items,
			              total,
			              phone_data
			            })
                    }).catch(error => {
	                   // alert('Xảy ra lỗi  load lại page')
	                   
	                });
		           
		        })
	      	}, 
	  	},
	  	components:{ 
		  	'form-order': FormOrder,
		  	Loading
	  	},
	  	created: function(){ 
	  		 $('body').on('drawTable',function(){
                self.drawTable();
            });
	  		var self = this;
	  		this.headers = window.account_setting.conversion_setting.conversion_setting_header;
	  		var result_status = {}; 
	  		_.each(window.account_setting.conversion_setting.conversion_status_setting,function(status){
	  		 
	  			self.result_status['total_status_'+status.value] = 0;
	  		}); 

	        let savecookie = localStorage[window.account_setting.account_id+'user_header_cookie_order_lead'];
	  		if(savecookie != null && savecookie != '[]' ){
	  		  
	 
	  			savecookie = JSON.parse(savecookie);
	  			let header = []; 
	  			let hide_header = []; 
	  			$.each(this.headers,function(key,item){
	  				if(savecookie.includes(item.value)){
	  				  	header.push(item);
	  				}else{ 
	  					hide_header.push(item);
	  				} 
	  			});

	  			 
	  			this.headers = header;
	  			this.hide_column = hide_header; 
	  		}

	  		var filter_cookie = localStorage[window.account_setting.account_id+'filter_save_cookie_lead']
	  		 
	  		 if(filter_cookie){
	  		 	this.filter_apply = JSON.parse(filter_cookie).filter_apply; 
	  		 	this.search = JSON.parse(filter_cookie).search;
	  		}
	  	 
	  	} 	
		    
	}
 </script> 