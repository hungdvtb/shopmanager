<template>    
	<v-dialog v-model="deletelistdialog"   max-width="1600"  >
		<loading :active.sync="isLoading"  
                    :is-full-page="fullPage"></loading>  

        <v-card>
        	<v-card-title class="headline">Đơn đã xóa</v-card-title>
        	<v-card-text> 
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
		      	height="calc(100vh - 300px)"
		      	class="elevation-1"
		      	:footer-props="{
			       	itemsPerPageOptions: [
				       		 30,50,100,500
				       ]
			    }">
			     
		    	<template v-slot:top>  
		    		<v-card-title>
				      	<div class="btn-group text-right">
			      		 	<v-btn small  class="mx-2" fab  dark  color="primary" @click="drawTable()"  >
						      	<v-icon dark>mdi-reload</v-icon>
						    </v-btn>  	 
						    
						</div>    
						<v-spacer></v-spacer>
						<v-text-field
					        v-model="search"
					        append-icon="mdi-magnify"
					        label="Tìm kiếm nhanh(Mã sản phẩm,tên camp)"
					        single-line
					        hide-details
					      ></v-text-field>
					</v-card-title> 
					<v-card-title>
						<v-chip v-show="selected.length > 0" close text-color="white"  @click:close="selected = []" color="teal">Đã chọn {{selected.length}}</span></v-chip>
					</v-card-title>
			    </template> 
			    <template v-slot:item.order_items="{ item }">
       				 {{orderItems(item)}}
      			</template>
      			<template v-slot:item.action="{ item }">
       				 <v-btn small    fab  dark  color="primary" @click="revertItem(item)"  >
							      	<v-icon dark>mdi-backup-restore</v-icon>
						    </v-btn>
      			</template>
		    </v-data-table>
		    </v-card-text>
		</v-card>
	</v-dialog>
</template>
 <script> 
 	import Loading from 'vue-loading-overlay'; 
 	import {_} from 'vue-underscore';
    import 'vue-loading-overlay/dist/vue-loading.css';  
	export default {
	    data() {
		    return {
		    	isLoading: false,  
		    	expanded:[], 
		    	fullPage: true,
		    	totalDesserts: 0,    
		        desserts: [], 
		        search: '',
		        sortBy: 'time_deleted',
		        draw: 0,
        		sortDesc: true,   
		        loading: false,
		        searchTimeout: {},   
		        deletelistdialog: false,
		        options: {},
		        selected: [],
		        headers:[
		        	{
		          		'text': 'Mã đơn hàng',
		          		'value': 'order_code',
		          		'width': 150
		          	},
		          	{
		          		'text': 'Sản phẩm',
		          		'value': 'order_items',  
		          	},
		          	{
		          		'text': 'Tên khách hàng',
		          		'value': 'customer_name', 
		          	},
		          	{
		          		'text': 'Số điện thoại',
		          		'value': 'customer_phone', 
		          	},
		          	{
		          		'text': 'Địa chỉ',
		          		'value': 'customer_address', 
		          	}, 	
		          	{
		          		'text': '',
		          		'value': 'action',
		          		'width': 150
		          	}
 
		        ]
		    } 
	  	},

	  	watch: { 
	  	 
	  		draw:{
	  			handler(){
	  				this.loadData()
		            .then(data => {
		             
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
	  		revertItem: function(item){
	  			this.isLoading = true;
		       var self = this;
		       this.axios.post('/admin/order/revertdelete', {id:item.id} )
	                    .then(function(response){
	                        self.isLoading = false
	                        self.drawTable();
	                    }).catch(error => { 
		              
		                   self.isLoading = false;
		                });
	  		},
  			orderItems: function(item){
	  			let items = [];
	  			let order_items = JSON.parse(item.order_item_data);
	  			_.each(order_items,function(it){
	  				items.push('('+it.qty+')'+ it.sku);
	  			});
	  			return items.join(',');


	  		},
		  	drawTable: function(){
		  		this.draw = this.draw + 1;
		  	}, 
		  	show: function(){
		  		this.drawTable();
		  		this.deletelistdialog = true;
		  	},
		  	loadData () {
		        this.loading = true
		        var self = this;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options 
		          	var filter_apply = this.filters; 
		          	this.options['search'] = this.search; 
		          	this.axios.post('/admin/order/deletelist', this.options )
                    .then(function(response){
                        self.loading = false
                        let items = response.data.items;
                        let total = response.data.total; 
                      
			            resolve({
			              items,
			              total,
			            })
                    }).catch(error => {
	                   // alert('Xảy ra lỗi  load lại page')
	              
	                   self.loading = false;
	                });
		           
		        })
	      	},
	       
	  	},
	  	components:{
		  	Loading, 
	  	},
	  	created: function(){ 
	  		var self = this;
	  	 
	  	} 	
		    
	}
 </script>