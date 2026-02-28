<template>   
	<v-app> 
		 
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
		      	class="elevation-1"   
		       >
		     
		    	<template v-slot:top> 
		    		  
		    		<v-card-title>
				    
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
						 
						<v-text-field
					        v-model="search"
					        append-icon="mdi-magnify"
					        label="Tìm kiếm nhanh(Mã sản phẩm,Ghi chú)"
					        single-line 
					      ></v-text-field>  
					      <v-switch
						      v-model="datefilter.show_child"
						       label="Hiện mã phụ"
						    ></v-switch>	
					</v-card-title>
					  
			    </template>
			    <template v-slot:item.type="{ item }">
       				  {{type_form_key[item.type].text}}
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

      			<template v-slot:group.header="props">
				    
				   		<td v-for="(el,key) in props.headers" :key="key">
				   			{{calTotalGroup(el,props)}}
				   		</td>
          		</template>

          		<template v-slot:body.prepend="props">
				    <tr class="row-total" style="background: primary;color: #fff">
				   		<td v-for="(el,key) in props.headers" :key="key">{{calTotalRow(el,props.items)}}</td>
				   	</tr>
          		</template>

      			<template v-slot:item.item_note="{ item }">
       				<v-menu  min-width="400px"       max-height="400px"      :close-on-content-click="false" offset-y>
                        <template v-slot:activator="{ on, attrs }">
                           
                            <v-icon dark  color="primary" v-bind="attrs" v-on="on">mdi-eye</v-icon>
                                               
                        </template> 
                        <v-card light> 
                            <v-card-title>
                                 {{item.item_note}}
                            </v-card-title> 
                        </v-card>
                    </v-menu> 
      			</template>
      			<template v-slot:item.grand_total="{ item }">
	       				 {{item.grand_total ? item.grand_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
      			<template v-slot:item.sub_total="{ item }">
	       				 {{item.sub_total ? item.sub_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
      			<template v-slot:item.status="{ item }">
	       				<v-select
                                    v-model="item.status"
                                    :items="stock_status_options"   
                                    dense
                                    :background-color="item.status ? stock_status_options_key[item.status].color : '#fff' "
                                  	@change="updateStatus(item)"
                                    outlined 
                                  ></v-select>

	      			</template>
		    </v-data-table>
		</v-card>  
	</v-app>	 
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
		        	show_child: false
		        }  ,
		        options: {},
		        selected: [], 
		        header_default: [
		        	{
		          		'text': 'Sản phẩm',
		          		'value': 'sku',
		          		'width': 150,
		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng cộng',
		          		'value': 'total',
		          		'width': 150,
		          		sortable: true,
		          		groupable: false
		          	},
		        ],
		        headers: [ 		        	 		        
		          
		           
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
	      	this.loadData()
	        .then(data => {
	          this.desserts = data.items
	          this.totalDesserts = data.total
	        })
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
		 		if(this.datefilter.show_child == true){
		 			this.show_group_by = true
		 			this.group_by = 'parent_sku'
		 		}else{
		 			this.show_group_by = false
		 			this.group_by = null
		 		}
		  		var self = this;
		  		var startDate  = new Date(this.datefilter.start);
		  		var endDate = new Date(this.datefilter.end);
		  
		  		var header_date = this.getDatesBetweenDates(startDate,endDate);
		  		this.headers = JSON.parse(JSON.stringify(this.header_default));
		  		_.each(header_date,function(date){
		  			self.headers.push({
		  				text: date.toString(),
		  				value: 'day'+ date.replace('/',''),
		  				width: 70,
		  				sortable: true,
		  				groupable: false
		  			});
		  		}); 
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

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options 
		          	var filter_apply = this.filters; 
		          	this.options['search'] = this.search;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['datefilter'] = this.datefilter;
		          	this.axios.post('/admin/report/salelist', this.options )
                    .then(function(response){
                        self.loading = false
                        let items = response.data;
                        let total = items.length; 
                      	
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
	  	 
	  		let today = new Date();

	  		let svday =   new Date(today.getTime() - (7 * 24 * 60 * 60 * 1000));

	  		this.datefilter.start = this.getDateString(svday);
	  		this.datefilter.end = this.getDateString(today);
	  	 
	  		
	  	} 	
		    
	}
 </script>