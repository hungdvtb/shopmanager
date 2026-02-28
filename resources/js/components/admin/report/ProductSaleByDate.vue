<template>   
	<v-container> 
		 
		<v-card>  
			<v-data-table
	      		:headers="headers"
		      	v-model="selected"
		      	:items="desserts"
		      	:options.sync="options"
		      	item-key="id" 
			  	:items-per-page="item_per_page"
		      
		      	:search="search"
		      	:sort-by.sync="sortBy"
				  	:sort-desc.sync="sortDesc"
		      	:server-items-length="totalDesserts"
		      	:loading="loading"
		      	fixed-header
		      	height="calc(100vh - 300px)"
		      	class="elevation-1" :hide-default-footer="yes_value"
		      	
		       >
		     
		    	<template v-slot:top>  
		    		<v-card-title>
				      	<div class="btn-group text-right">
				      		<v-btn small  class="mx-2" fab  dark  color="primary" @click="drawTable()"  >
							      	<v-icon dark>mdi-reload</v-icon>
							    </v-btn>
				      	</div>
				      		 <v-text-field
                                      
                                v-model="datefilter.start"
                            	 
                                label="Từ ngày"
                                type="date"
                              ></v-text-field>
                    
                              	<v-text-field 
                                v-model="datefilter.end"
                            	   
                                label="Đến ngày"
                                type="date"
                              ></v-text-field>  
						 	<v-autocomplete  
                                    v-model="datefilter.sku"
                                    :items="all_product"
                                    
                                    label="Sản phẩm"
                                    
                              
                                    item-text="text" 
                                    item-value="value"
                                  ></v-autocomplete> 
					 	 
					</v-card-title> 
			    </template>

			    <template v-slot:item.return_and_cancel="{ item }">
       				  {{item.return_all_total}} - {{item.cancel_all_total}}
      			</template>
			    <template v-slot:item.base_price="{ item }">
       				  {{(item.base_price ? item.base_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : '0') + '/' + (item.sale_price ? item.sale_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : '0') }}
      			</template>
      			<template v-slot:item.base_price_total="{ item }">
       				  {{(item.base_price_total ? item.base_price_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : '0') + '/' + (item.base_price_percent) }}
      			</template>
      			<template v-slot:item.shipping_fee="{ item }">
       				  {{(item.shipping_fee ? item.shipping_fee.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : '0') + '/' + (item.shipping_fee_percent) }}
      			</template>
      			<template v-slot:item.budget_total="{ item }">
       				  {{(item.budget_total ? item.budget_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : '0') + '/' + (item.budget_total_percent) }}
      			</template>
      			<template v-slot:item.qty_total="{ item }">
       				  {{item.qty_total ? item.qty_total : 0 }}
      			</template>

      			<template v-slot:item.sale_total="{ item }">
       				  {{item.sale_total ? item.sale_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : '0'  }}
      			</template>
      			<template v-slot:item.note="{ item }">
       				<v-menu  min-width="400px"       max-height="400px"      :close-on-content-click="false" offset-y>
                        <template v-slot:activator="{ on, attrs }">
                           
                            <v-icon dark  color="primary" v-bind="attrs" v-on="on">mdi-eye</v-icon>
                                               
                        </template> 
                        <v-card light> 
                            <v-card-title>
                                 {{item.note}}
                            </v-card-title> 
                        </v-card>
                    </v-menu> 
      			</template> 
		    </v-data-table>
		</v-card>  
	</v-container>	 
</template>
 <script> 
 	import {_} from 'vue-underscore';
 	import Loading from 'vue-loading-overlay'; 
    import 'vue-loading-overlay/dist/vue-loading.css';  
	export default {
	    data() {
		    return {
		    	isLoading: false,  
		    	totalDesserts: 0, 
		        desserts: [],
		        all_product: window.account_setting.all_product,
		        show_group_by: false,
		        group_by:"parent_sku",
		        search: '',
		        yes_value: true,
		        item_per_page: 100000,
		        sortBy: null,
		        draw: 0,
        		sortDesc: true,  
		        loading: false,
		        searchTimeout: {},
		        filters: {
		        	 
		        }, 
		        datefilter:{
		        	start: null,
		        	end: null,
		        	sku: null
		        }  ,
		        options: {},
		        selected: [], 
		  
		        headers: [ 		        	 		        
		          	{
		          		'text': 'Ngày',
		          		'value': 'date',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Giá nhập/Giá bán',
		          		'value': 'base_price',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	}, 
		          	{
		          		'text': 'Tổng tiền hàng',
		          		'value': 'base_price_total',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng tiền  ship',
		          		'value': 'shipping_fee',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng hoàn + huỷ',
		          		'value': 'return_and_cancel',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng gửi đi',
		          		'value': 'sale_all_total',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	}, 
		          	{
		          		'text': 'Tỉ lệ hoàn/huỷ tổng',
		          		'value': 'return_percent',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng tiền quảng cáo',
		          		'value': 'budget_total',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Số lượng bán',
		          		'value': 'qty_total',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Doanh thu',
		          		'value': 'sale_total',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Lãi lỗ',
		          		'value': 'lai_lo',
		          		'width': 150,
		          		sortable: false,
		          		groupable: false
		          	},
		           
		        ],
		    } 
	  	},
	  	watch: {
	  		datefilter:{
	  			handler () {
	  			 
		          	this.setHeader()
		        },
	        	deep: true,
	  		}, 
	  		filters:{
	  			handler () {
	  			 
		          	this.loadData()
		            .then(data => {
		             
		              this.desserts = data.items
		              this.totalDesserts = data.total
		            })
		        },
	        	deep: true,
	  		}, 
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
	  		calTotalRow: function(header,items){
	  			if(header.value == 'sku'){
	  	 			return  ''
	  	 		}else{
	  	 			var total =  _.reduce(items, function (memo, it) {
	  					 
	  							return memo + (parseInt(it[header.value]) || 0);
	  						 
                            
                        }, 0);
	  	 			return total;
	  	 		}
	  		},
	  	 	calTotalGroup: function(header,props){
	  	 		if(header.value == 'sku'){
	  	 			return  props.group 
	  	 		}else{
	  	 			var total =  _.reduce(props.items, function (memo, it) {
	  					 
	  							return memo + (parseInt(it[header.value]) || 0);
	  						 
                            
                        }, 0);
	  	 			return total;
	  	 		}
	  	 	},
		  	setHeader: function(){
		 		 this.drawTable();
		  	},
		  	getDatesBetweenDates:function(startDate, endDate){
				  let dates = [] 
				  const theDate = new Date(endDate);
				  while (theDate >= startDate) {
				  	var day = ('0' + theDate.getDate()).slice(-2);
					var month = ('0' + (theDate.getMonth() + 1)).slice(-2);
				  	var date = day + '/' +  month;
				    dates = [...dates, date]
				    theDate.setDate(theDate.getDate() - 1)
				  }
				
				  return dates
			},
		  	drawTable: function(){
		  		this.draw = this.draw + 1;
		  	}, 
		  	getDateString(date){ 
				var day = ('0' + date.getDate()).slice(-2);
				var month = ('0' + (date.getMonth() + 1)).slice(-2);
				var year = date.getFullYear();
				return year + '-' + month + '-' + day;
		  	},
		  	loadData () {
		        this.loading = true
		        var self = this;
		        return new Promise((resolve, reject) => {

		           
		          	this.axios.post('/admin/report/saleproductlist', {'datefilter':self.datefilter} )
                    .then(function(response){
                        self.loading = false
                        let items = response.data;
                        let total = items.length; 
                      	_.each(items,function(item){
                      		item.base_price_percent = item.sale_total  > 0 ? (item.base_price_total/item.sale_total*100).toFixed(2)  : 0;
                      		item.shipping_fee_percent = item.shipping_fee  > 0 ? (item.shipping_fee/item.sale_total*100).toFixed(2)  : 0;
                      		item.budget_total_percent = item.sale_total  > 0 ? (item.budget_total/item.sale_total*100).toFixed(2)  : 0;
                      		item.lai_lo = item.sale_total > 0 ? 100 - (parseInt(item.base_price_percent) || 0) - (parseInt(item.shipping_fee_percent) || 0) - (parseInt(item.budget_total_percent) || 0) - (parseInt(item.return_percent) || 0) : 0;

                      		item.base_price_percent += '%';
                      		item.shipping_fee_percent += '%';
                      		item.budget_total_percent += '%';
                      		item.return_percent += '%';
                      		item.lai_lo +='%';

                      	});
			            resolve({
			              items,
			              total,
			            })
                    }).catch(error => {
	                   // alert('Xảy ra lỗi  load lại page')
	                   
	                });
		           
		        })
	      	},
	       
	  	},
	  	components:{
		  	Loading,
		  	 
	  	},
	  	created: function(){ 
	  		var self = this;
	  		$('body').on('drawTable',function(){
	  			self.drawTable();
	  		});
	  		let today = new Date();

	  		let svday =   new Date(today.getTime() - (7 * 24 * 60 * 60 * 1000));

	  		this.datefilter.start = this.getDateString(svday);
	  		this.datefilter.end = this.getDateString(today);
	  	 
	  		
	  	} 	
		    
	}
 </script>