
<template>   
	<v-app>
		<loading :active.sync="isLoading"  
                    :is-full-page="fullPage"></loading>
		 
	    <v-dialog v-model="dialog_delelte" persistent max-width="290"> 
		      <v-card>
		        <v-card-title class="headline">Xác nhận</v-card-title>
		        
		        <v-card-actions>
		          <v-spacer></v-spacer>
		          <v-btn color="primary darken-1" text @click="dialog_delelte = false">Huỷ</v-btn>
		          <v-btn color="primary darken-1"  text @click="removeSelected()">Xác nhận</v-btn>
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
			      height="calc(100vh - 200px)"
			      class="elevation-1"
			      :footer-props="{
				       itemsPerPageOptions: [
				       	10,30,50,100,500
				       ]
				    }"


		    > 
	 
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
		          label="Trạng thái"
		          
		          dense
		          v-model="item.status"
		          @change="quickupdate(item,'status')"
		          solo
		        ></v-select>
  			</template>
  			<template v-slot:item.link="{ item }">
   				 <a v-bind:href="item.link" target="_blank">Link</a>
  			</template>
  			<template v-slot:item.order_note="{ item }">
   				 <v-textarea  
		          dense
		          height="50"
		          v-model="item.order_note"
		          @change="quickupdate(item,'order_note')"
		          solo
		        ></v-textarea>
  			</template>
  			<template v-slot:item.employ="{ item }">
   				<v-select
		          :items="order_employ_list"
		          label="Nhân viên"
		          v-model="item.employ"
		          dense
		          @change="quickupdate(item,'employ')"
		          solo
		        ></v-select>
  			</template>
	    	<template v-slot:top>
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
				                                  
				                                    v-model="filter_apply.order_date"					                                
				                                    label="Ngày"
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
										            :items="all_status"  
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
		    </template>
		    </v-data-table>
		</v-card> 
		 
	</v-app>	 
</template>
<script>  
 	import draggable from "vuedraggable";
 	import FormOrder from './FormOrder.vue'; 
 	import {_} from 'vue-underscore';
	export default {
	    data() {
		    return {  
		    	order_employ_list: window.conversion_setting.conversion_employ,
		    	order_status_list: window.conversion_setting.conversion_status_setting,
		    	filter_default : [],
		    	fullPage: true,
		    	isLoading: false,
		    	all_tag:[],
		    	all_status:[],
		    	singleExpand:true,
		    	expanded:[],
		    	dialog_delelte: false,
		    	reason: '',
		    	filter_text:['text','textarea','link'],
		    	totalDesserts: 0,
		    	hide_column: [],
		    	image_zoom: '',
		    	zoomfull: false,
		    	dialog: false,
		        desserts: [],
		        search: '',
		        sortBy: 'id',
		        draw: 0,
        		sortDesc: true,
        		filter_apply:{
        			order_date: '',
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
	      	options: {
		        handler () {
		        	this.drawTable();
		        },
	        	deep: true,
	      	},
	    },
	    mounted () {
	      	this.loadData()
	        .then(data => { 
	          this.desserts = data.items
	          this.totalDesserts = data.total
	          this.phone_data = data.phone_data
	        })
	    },
	  	methods: {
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
	  			this.selected = []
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
		  	loadData () {
		        this.loading = true
		        var self = this;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options 
		          	var filter_apply = this.filter_apply;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['search'] = this.search;
		          	this.axios.post('/admin/orderconversion/list', this.options )
                    .then(function(response){
                        self.loading = false
                        let items = response.data.items;
                        let total = response.data.total;
                        let phone_data = response.data.phone_data;
                       	_.each(items,function(item){
                       		item.customer_phone =  '0' + item.customer_phone; 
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
		  	'form-order': FormOrder
	  	},
	  	created: function(){ 
	  		 $('body').on('drawTable',function(){
                self.drawTable();
            });
	  		var self = this;
	  		this.headers = window.conversion_setting.conversion_setting_header;
	  		this.axios.get('/admin/websiteconversion/loadsetting' )
	            .then(function(response){
	                self.all_tag = response.data.all_tag;
	                self.all_status  = response.data.all_status;
	               
	            }).catch(error => {
	              
	               
	            });
	  	 
	  	} 	
		    
	}
 </script>
 <style >
 
td .v-text-field__details{
    min-height: 0 !important;
    margin-bottom: 0px !important
}
td .v-messages
{
	min-height: 0 !important;
}

 </style>