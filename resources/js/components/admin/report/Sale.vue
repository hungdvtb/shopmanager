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
		      	:group-by="group_by"
		      	:search="search"
		      	:sort-by.sync="sortBy"
				  	:sort-desc.sync="sortDesc"
		      	:server-items-length="totalDesserts"
		      	:loading="loading"
		      	fixed-header
		      	height="calc(100vh - 300px)"
		      	class="elevation-1" :hide-default-footer="yes_value"
		      	:show-group-by="show_group_by"
		       >

		    	<template v-slot:top>
		    		<v-card-title>
		    			<div class="btn-group">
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
									  			<v-col v-for="attribute_data in attributes_filter" cols="4" :key="attribute_data.attibute_code">
									  				<v-text-field
					                                     v-if="filter_text.indexOf(attribute_data.attribute_type) != -1"
					                                    v-model="filter_default[attribute_data.attribute_code]"

					                                    :label="attribute_data.attribute_label"
					                                    :type="attribute_data.attribute_type"
				                                  	></v-text-field>

				                                  	<v-row no-gutters v-if="attribute_data.attribute_type == 'number'">
					                                	<v-col>
						                                <v-text-field

						                                    v-model="filter_default[attribute_data.attribute_code]['from']"

						                                    :label="attribute_data.attribute_label + ' Từ'"
						                                    type="number"
						                                  ></v-text-field>
						                                </v-col>
						                                <v-col  >
						                                  	<v-text-field
						                                     v-if="attribute_data.attribute_type == 'number'"
						                                    v-model="filter_default[attribute_data.attribute_code]['to']"

						                                    :label="attribute_data.attribute_label + ' Đến'"
						                                    type="number"
						                                  ></v-text-field>
						                                </v-col>
					                                </v-row>
					                                <v-row no-gutters v-if="attribute_data.attribute_type == 'date'">
					                                	<v-col  >
						                                <v-text-field

						                                    v-model="filter_default[attribute_data.attribute_code]['from']"

						                                    :label="attribute_data.attribute_label + ' Từ'"
						                                    type="date"
						                                  ></v-text-field>
						                                </v-col>
						                                <v-col>
						                                  	<v-text-field
						                                     v-if="attribute_data.attribute_type == 'date'"
						                                    v-model="filter_default[attribute_data.attribute_code]['to']"

						                                    :label="attribute_data.attribute_label + ' Đến'"
						                                    type="date"
						                                  ></v-text-field>
						                                </v-col>
					                                </v-row>
					                                 <v-select
				                                        v-if="attribute_data.attribute_type == 'select' || attribute_data.attribute_type == 'boolean' || attribute_data.attribute_type == 'multiselect'"
				                                        :items="attribute_data.options"
				                                        v-model="filter_default[attribute_data.attribute_code]"

				                                        :label="attribute_data.attribute_label"
				                                        multiple
				                                >
				                                    <template   v-slot:selection="{ item, index }">
				                                      <v-chip v-if="index < 4 " color="primary"  text-color="white">
				                                        <span>{{ item.text }}</span>
				                                      </v-chip>
				                                      <span
				                                        v-if="index === 4"
				                                        class="primary white--text caption"
				                                      >(+{{ filter_default[attribute_data.attribute_code].length - 4 }} others)</span>
				                                    </template>
				                                </v-select>
									  			</v-col>
									  		</v-row>
									  		<v-row>
									  			<v-col cols="12">
										  			<div class="btn-group text-right">
										  				<v-btn
													          color="primary"
													          small dark
													            @click="applyfilter()"
													        >
													           	 Áp Dụng
												        </v-btn>
										  			</div>
										  		</v-col>
									  		</v-row>
									  	</v-card-text>
								  	</v-card>
							    </v-menu>
		    			</div>
		    		</v-card-title>
		    		<v-card-text>
	 
							<v-chip v-for="(value,name) in filter_apply" :key="name" v-show="showFilter(value,name)" close @click:close="removeFilter(name)" >{{getFilterLabel(value,name)}}</v-chip>
						</v-card-text>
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
				    <tr class="row-total primary" style="background: primary;color: #fff">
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
                <template v-slot:item.total="{ item }">
                    {{item.total + '(' +  item.total_m.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' - ' +  item.total_sales_m.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ')' }}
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
		    	attributes_filter_with_key: window.account_setting.order_attributes_filter_with_key,
		    	attributes_filter: window.account_setting.order_attributes_filter,
	    		menu_filter:'',
        		menu_column: '',
		    	filter_text:['text','textarea','link'],
		    	filter_default : [],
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
	  		getFilterLabel(attribute_data,attribute_code){

		  		let attribute_properties = this.attributes_filter_with_key[attribute_code];

		  		let label = attribute_properties.attribute_label;
		  		let value = attribute_data;
		  		if(attribute_properties.attribute_type == 'boolean' || attribute_properties.attribute_type == 'select' ||attribute_properties.attribute_type == 'multiselect' ){

		  			value = [];
		  			$.each(attribute_data,function(id,vl){

		  				value.push(attribute_properties.options[vl]);
		  			});
		  			value = value.join();
		  		}

		  		if(attribute_properties.attribute_type == 'date' || attribute_properties.attribute_type == 'number' ){
		  			if(attribute_data['from'] != null ){
		  				value = 'Sau:'+ attribute_data['from']
		  			}
		  			if(attribute_data['to'] != null ){
		  				value = 'Trước:'+ attribute_data['to']
		  			}

		  			if(attribute_data['from'] != null && attribute_data['to'] !=null){
		  				value = attribute_data['from']+' - ' + attribute_data['to']
		  			}

		  		}
		  		return  label+': ' + value;
		  	},
		  	removeFilter: function(filter_name){
		  		let filter_default = JSON.parse(JSON.stringify(window.account_setting.order_filter_default));

		  		this.filter_apply[filter_name] = filter_default[filter_name];
		  		this.filter_default[filter_name] =filter_default[filter_name];
		  		this.drawTable();
		  	},
		  	applyfilter: function(){
		  		this.menu_filter = false;
		  		this.filter_apply = JSON.parse(JSON.stringify(this.filter_default));
		  		this.drawTable();

		  	},
		  	showFilter(attribute_data,attribute_code){
		  		if(attribute_data ==null){
		  			return false;
		  		}

		  		let attribute_properties = this.attributes_filter_with_key[attribute_code];

		  		let type = attribute_properties.attribute_type;
		  		if(type == 'date' || type == 'number'){
		  			if(attribute_data['from'] == null && attribute_data['to'] == null){

		  				return false;
		  			}
		  		}
		  		return true;
		  	},
	  		calTotalRow: function(header,items){
	  			if(header.value == 'sku'){
	  	 			return  ''
	  	 		}else{
	  	 			var total =  _.reduce(items, function (memo, it) {

	  							return memo + (parseInt(it[header.value]) || 0);


                        }, 0);

                    var total_money =  _.reduce(items, function (memo, it) {

                        return memo + (parseInt(it[header.value+'_m']) || 0);


                    }, 0);
                    var total_money_s =  _.reduce(items, function (memo, it) {

                        return memo + (parseInt(it[header.value+'_sales_m']) || 0);


                    }, 0);
                    total_money_s = total_money_s ? total_money_s.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","): "0";
                    total_money =  total_money  ? total_money.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") : '0'
                    return total + '(' + total_money + '-' + total_money_s  + ')';
	  	 		}
	  		},
	  	 	calTotalGroup: function(header,props){
	  	 		if(header.value == 'sku'){
	  	 			return  props.group
	  	 		}else{
	  	 			var total =  _.reduce(props.items, function (memo, it) {

	  							return memo + (parseInt(it[header.value]) || 0);


                        }, 0);
                    var total_money =  _.reduce(props.items, function (memo, it) {

                        return memo + (parseInt(it[header.value + '_m']) || 0);


                    }, 0);
                    total_money =  total_money  ? total_money.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") : '0'
	  	 			return total + '(' + total_money +')';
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
		          	var filter_apply = this.filter_apply;
		          	this.options['search'] = this.search;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['datefilter'] = this.datefilter;
		          	localStorage[window.account_setting.account_id+'filter_save_cookie_order_report_orer'] = JSON.stringify(this.options);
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
	  		$('body').on('drawTable',function(){
	  			self.drawTable();
	  		});
	  		let today = new Date();

	  		let svday =   new Date(today.getTime() - (7 * 24 * 60 * 60 * 1000));

	  		this.datefilter.start = this.getDateString(svday);
	  		this.datefilter.end = this.getDateString(today);
	  		this.filter_apply = JSON.parse(JSON.stringify(window.account_setting.order_filter_default));
	  		this.filter_default = JSON.parse(JSON.stringify(window.account_setting.order_filter_default));
	  		var filter_cookie =  localStorage[window.account_setting.account_id+'filter_save_cookie_order_report_orer']
 			var old_filter_apply_key = _.keys(this.filter_apply);
 			var default_filter = this.filter_apply;
	  		if(filter_cookie){

	  			var filter_apply  = JSON.parse(filter_cookie).filter_apply;

	  			var newfilter_apply = _.keys(filter_apply);

	  			var diff = _.difference(newfilter_apply,old_filter_apply_key).concat(_.difference(old_filter_apply_key,newfilter_apply));

	  			_.each(diff,function(dif){
	  				if(dif in filter_apply){
	  					delete filter_apply[dif]
	  				}else{
	  					filter_apply[dif]  = default_filter[dif]
	  				}
	  			});


	  			this.filter_apply = filter_apply;
	  			this.filter_default = filter_apply;
	  			this.search = JSON.parse(filter_cookie).search;
	  		} 
	  	}

	}
 </script>
