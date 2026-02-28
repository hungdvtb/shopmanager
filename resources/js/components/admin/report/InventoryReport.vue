
<template>   
	<v-container>
		<div class="card card-primary">
	 		<v-dialog v-model="dialog" :fullscreen="zoomfull"  max-width="800px">
		       	<v-img v-if="image_zoom" @dblclick="changezoom()"  :src="image_zoom" ></v-img>
		    </v-dialog>
		    
	        <form-product  ref="product_form" ></form-product>  
			<v-card> 
				<v-data-table
				      :headers="headers"
				      v-model="selected"
				      :items="desserts"
				      :options.sync="options"
				      item-key="id"
				  	 :show-group-by="show_group_by"
				  	 :group-by="group_by"
				     
				      :search="search"
				      :sort-by.sync="sortBy"
     				  :sort-desc.sync="sortDesc"
				      :server-items-length="totalDesserts"
				      :loading="loading"
				      @dblclick:row="dbclickEvent"
				      fixed-header
				      height="calc(100vh - 400px)"
				      class="elevation-1"
				      :footer-props="{
					       itemsPerPageOptions: [
					       	10,30,50,100,500
					       ]
					    }"

			    >
			 
      			<template v-slot:group.header="props">
				    
				   		<td class="primary" v-for="(el,key) in props.headers" :key="key">
				   			{{calTotalGroup(el,props)}}
				   		</td>
          		</template>
			    <template v-slot:item.action="{ item }">
       				<v-icon
				        small
				        class="mr-2"
				        @click="editItem(item)"
				      >
				        mdi-pencil
				      </v-icon>
				      <v-icon
				        small
				        @click="deleteItem(item)"
				      >
				        mdi-delete
			      	</v-icon>
      			</template>
      			 
      			 <template v-slot:item.image="{ item }">
       				 <v-img v-if="item.image" @click="viewImage(item.image)"  :src="placeholder_image" max-width="50" max-height="50"></v-img>
      			</template>
      			<template v-slot:item.link_source="{ item }">
       				<a v-if="validURL(item.link_source)" v-bind:href="item.link_source" target="_blank">Link</a>
       				<span v-if="!validURL(item.link_source)">{{item.link_source}}</span>
      			</template>
      			<template v-slot:item.base_price="{ item }">
       				 {{item.base_price ? item.base_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
      		 
      			<template v-slot:item.sale_price="{ item }">
       				 {{item.sale_price ? item.sale_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
			    	<template v-slot:top>
			    		<v-card-title>
					      	<div class="btn-group text-right">
					      	 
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

				                                  	<v-row v-if="attribute_data.attribute_type == 'number'">
					                                	<v-col cols="6">
						                                <v-text-field
						                                     
						                                    v-model="filter_default[attribute_data.attribute_code]['from']"
						                                 
						                                    :label="attribute_data.attribute_label + ' Từ'"
						                                    type="number"
						                                  ></v-text-field>
						                                </v-col>
						                                <v-col cols="6">
						                                  	<v-text-field
						                                     v-if="attribute_data.attribute_type == 'number'"
						                                    v-model="filter_default[attribute_data.attribute_code]['to']"
						                                	 
						                                    :label="attribute_data.attribute_label + ' Đến'"
						                                    type="number"
						                                  ></v-text-field>
						                                </v-col>  
					                                </v-row>
					                                <v-row v-if="attribute_data.attribute_type == 'date'">
					                                	<v-col cols="6">
						                                <v-text-field
						                                     
						                                    v-model="filter_default[attribute_data.attribute_code]['from']"
						                                
						                                    :label="attribute_data.attribute_label + ' Từ'"
						                                    type="date"
						                                  ></v-text-field>
						                                </v-col>
						                                <v-col cols="6">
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
				                                      <v-chip v-if="index < 4 " color="green"  text-color="white">
				                                        <span>{{ item.text }}</span>
				                                      </v-chip>
				                                      <span
				                                        v-if="index === 4"
				                                        class="green white--text caption"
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
							    <v-menu
							      	v-model="menu_column"
							      	:close-on-content-click="false"
							      	 min-width="600px"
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
								           	<v-icon dark>mdi-format-columns</v-icon>
								        </v-btn>
								  	</template> 
								  	<v-card light>
								  		<v-card-text>
									  		<v-row>
									  			<v-col cols="6">
									  				<draggable class="list-group list-group-column" :list="headers" group="columnheader">
										        		<div
												          class="list-group-item"
												          v-for="(element, index) in headers"
												          :key="element.value"
												        >
												          	<span>{{ element.text }}</span></span>
												        </div>
										      		</draggable>
									  			</v-col>
									  			<v-col cols="6">
									  				 <draggable class="list-group list-group-column column_not_use" :list="hide_column" group="columnheader">
										        		<div
												          class="list-group-item"
												          v-for="(element, index) in hide_column"
												          :key="element.value"
												        >
												          	<span>{{ element.text }}</span></span>
												        </div>
										      		</draggable>
									  			</v-col>
									  		</v-row> 
									  	</v-card-text>
								  	</v-card>
							    </v-menu>
							    <v-switch
							    @change="drawTable"
							      v-model="show_child"
							       label="Hiện mã phụ"  single-line
						        hide-details
							    ></v-switch>
							</div> 
							<v-spacer></v-spacer>
							<v-text-field
						        v-model="search"
						        append-icon="mdi-magnify"
						        label="Tìm kiếm nhanh(Mã sp,Tên sp)"
						        single-line
						        hide-details
						      ></v-text-field>
						</v-card-title>
						<v-card-title>
							<v-chip v-for="(value,name) in filter_apply" :key="name" v-if="showFilter(value,name)" close @click:close="removeFilter(name)" >{{getFilterLabel(value,name)}}</v-chip>
						</v-card-title>
				    </template>
			    </v-data-table>
			</v-card> 
		</div> 
	</v-container>	 
</template>
 <script> 
 	import Loading from 'vue-loading-overlay';
 	import draggable from "vuedraggable";
 	import FormProduct from '../product/list/FormProduct.vue';
 	import {_} from 'vue-underscore';
    import 'vue-loading-overlay/dist/vue-loading.css';  
	export default {
	    data() {
		    return {
		    	isLoading: false,
		    	attributes_filter_with_key: window.account_setting.product_attributes_filter_with_key,
		    	attributes_filter: window.account_setting.product_attributes_filter,
		    	filter_default : [],
		    	fullPage: true,
		    	dialog_cal: false,
		    	functioncal:[],
		        functioncal_clone: [],
		    	show_group_by: false,
		    	group_by:null,
		    	singleExpand:true,
		    	placeholder_image: '/image/placeholder.png',
		    	expanded:[],
		    	show_child: false,
		    	filter_text:['text','textarea','link'],
		    	totalDesserts: 0,
		    	hide_column: [],
		    	addition_header: [
		        	 
		          	{
		          		'text': 'Đã bán',
		          		'value': 'total_sale',
		          		
		          		sortable: true,
		          		groupable: false
		          	},
		          
		          	{
		          		'text': 'Hoàn',
		          		'value': 'total_return',
		          	 
		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Hoàn về kho',
		          		'value': 'total_return_success',
		          	 
		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Huỷ',
		          		'value': 'total_cancel',
		          	 
		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Đã nhập',
		          		'value': 'total_input',
		          		 
		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Chờ về',
		          		'value': 'total_waiting',
		          		 
		          		sortable: false,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Nhập đã về',
		          		'value': 'total_input_success', 
		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Hàng hỏng',
		          		'value': 'total_fail', 
		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng',
		          		'value': 'col_calc', 
		          		sortable: true,
		          		groupable: false
		          	},
		        ],
		        addition_header_with_key: {
		        	 
		          	total_sale:{
		          		'text': 'Đã bán',
		          		'value': 'total_sale',
		          		
		          		sortable: true,
		          		groupable: false
		          	},
		          
		          	total_return:{
		          		'text': 'Hoàn',
		          		'value': 'total_return',
		          	 
		          		sortable: true,
		          		groupable: false
		          	},
		          	total_return_success:{
		          		'text': 'Hoàn về kho',
		          		'value': 'total_return_success',
		          	 
		          		sortable: true,
		          		groupable: false
		          	},
		          	total_cancel:{
		          		'text': 'Huỷ',
		          		'value': 'total_cancel',
		          	 
		          		sortable: true,
		          		groupable: false
		          	},
		          	total_input:{
		          		'text': 'Đã nhập',
		          		'value': 'total_input',
		          		 
		          		sortable: true,
		          		groupable: false
		          	},
		          	total_waiting:{
		          		'text': 'Chờ về',
		          		'value': 'total_waiting',
		          		 
		          		sortable: false,
		          		groupable: false
		          	},
		          	total_input_success:{
		          		'text': 'Nhập đã về',
		          		'value': 'total_input_success', 
		          		sortable: true,
		          		groupable: false
		          	},
		          	total_fail:{
		          		'text': 'Hàng hỏng',
		          		'value': 'total_fail', 
		          		sortable: true,
		          		groupable: false
		          	},
		          	col_calc:{
		          		'text': 'Tổng',
		          		'value': 'col_calc', 
		          		sortable: true,
		          		groupable: false
		          	},
		        },
		    	image_zoom: '',
		    	zoomfull: false,
		    	dialog: false,
		        desserts: [],
		        search: '',
		        sortBy: 'sku',
		        draw: 0,
        		sortDesc: true,
        		filter_apply:{},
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
	  		headers: function(newValue){
	  			let savecookie = [];
	  	 
	  			$.each(newValue,function(i,h){ 
	  				savecookie.push(h.value);
	  			})
	  			this.$cookie.set('user_header_cookie_report_inventory', JSON.stringify(savecookie), { expires: '1Y' }); 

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
	  		checklast: function(type){
	  			var check = true;
	  			if(this.functioncal_clone.length){
	  				if(this.functioncal_clone[this.functioncal_clone.length -1].type == 'cal'){
	  					check = true;
	  				}else{
	  					check = false;
	  				}	
	  			}
	  			if(type == 1){
	  				return !check;
	  			}else{
	  				return check;
	  			}
	  			
	  		},
	  		getCalcValue: function(item){
	  			 
	  			var tt = 0; 
	  			for(var i = 0;i < this.functioncal.length;i=i+2){ 
		  				var it = this.functioncal[i]; 
		  				 
		  				if(i == 0){
		  					
		  					tt  = parseInt(item[it.value]);
		  				 
		  				}else{ 
		  					if(this.functioncal[i-1].value == 'plus'){
		  						tt = tt + parseInt(item[it.value]) ;
		  					}else{
		  						tt = tt - parseInt(item[it.value]);
		  					}
		  				} 

	  			}
	  			 

	  			return tt;
	  		},
	  		showdialogcal: function(){
	  			this.dialog_cal = true,
	  			this.functioncal_clone = JSON.parse(JSON.stringify(this.functioncal));
	  		},
	  		getFuncText: function(){
	  			var func = this.functioncal_clone;

	  			return _.reduce(func,function(memo,it){
	  				return memo + it.text;
	  			},'');
	  		},
	  		savecal: function(){
	  			this.dialog_cal = false,
	  			this.functioncal = JSON.parse(JSON.stringify(this.functioncal_clone));
	  			this.$cookie.set('functioncal', JSON.stringify(this.functioncal), { expires: '1Y' }); 
	  		},
	  		setfunction: function(value){
	  			var array_f = {

	  				'C1':{
	 					value: 'total_sale',
	 					type: 'column',
	 					text: 'C1'
	 				},
	 				'C2':{
	 					value: 'total_return',
	 					type: 'column',
	 					text: 'C2'
	 				},
	 				'C3':{
	 					value: 'total_cancel',
	 					type: 'column',
	 					text: 'C3'
	 				},
	 				'C4':{
	 					value: 'total_input',
	 					type: 'column',
	 					text: 'C4'
	 				},
	 				'C5':{
	 					value: 'total_input_success',
	 					type: 'column',
	 					text: 'C5'
	 				},
	 				'plus':{
	 					value: 'plus',
	 					type: 'cal',
	 					text: '+'
	 				},
	 				'minus':{
	 					value: 'minus',
	 					type: 'cal',
	 					text: '-'
	 				}  
	  			};

	  			this.functioncal_clone.push(array_f[value]);
	  		},
	  		removef: function(){
	  			this.functioncal_clone.pop();
	  		},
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
	  	 		}

	  	 		if(_.keys(this.addition_header_with_key).includes(header.value)){
	  	 			var self = this;
	  	 			var total =  _.reduce(props.items, function (memo, it) {
	  					 
	  							return memo + (parseInt(it[header.value]) || 0);
	  	 				 
	  							  
	                        
	                    }, 0);
	  	 			return total;
	  	 		}

	  	 		return '';
  	 			
	  	 		 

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
	  		deleteItem(item){
	  			if(confirm('Xác nhận xoá')){
		  			let id = item.id;
	  				var self = this;
	  				this.axios.delete('/admin/product/remove/'+id)
                    .then(function(response){
                        self.drawTable();
                    });
	  			}

	  		},
	  		dbclickEvent(event,{item}){ 
	  			if(!this.show_child){
	  				this.editItem(item)
	  			}
	  			
	  		},
	  		validURL(str) {
			  var pattern = new RegExp('^(https?:\\/\\/)?'+ // protocol
			    '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|'+ // domain name
			    '((\\d{1,3}\\.){3}\\d{1,3}))'+ // OR ip (v4) address
			    '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*'+ // port and path
			    '(\\?[;&a-z\\d%_.~+=-]*)?'+ // query string
			    '(\\#[-a-z\\d_]*)?$','i'); // fragment locator
			  return !!pattern.test(str);
			},
	  		editItem(item){ 
	  			item =JSON.parse(JSON.stringify(item)); 
	  			item = this.revertDataAttribute(item); 
	  			this.$refs.product_form.setData(item);
		  		this.$refs.product_form.show();
	  		},
		  	showFormEdit(){
		  		this.$refs.product_form.setData(JSON.parse(JSON.stringify(window.account_setting.default_data_product)));
		  		this.$refs.product_form.show();
		  	},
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
		  		let filter_default = JSON.parse(JSON.stringify(window.account_setting.filter_default));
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
		  	drawTable: function(){
		  		if(this.show_child == true){
		 			this.show_group_by = true
		 			this.group_by = 'parent_sku'
		 		 
		 		}else{
		 			this.show_group_by = false
		 			this.group_by = null

		 		} 
		  		this.draw = this.draw + 1;
		  	},
		  	loadData () {
		        this.loading = true
		        var self = this;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options 
		          	var filter_apply = this.filter_apply;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['show_child'] = this.show_child
		          	this.options['search'] = this.search;
		          	this.axios.post('/admin/report/inventorylist', this.options )
                    .then(function(response){
                        self.loading = false
                        let items = response.data.items;
                        let total = response.data.total;
                        self.convertDataAttribute(items);

                        _.each(items,function(item){
                        	item.total_waiting = item.total_input - item.total_input_success;
                        });
			            resolve({
			              items,
			              total,
			            })
                    }).catch(error => { 
	                   self.$toastr.w(
                                    'Xảy ra lỗi'
                                );
	                });; 
		           
		        })
	      	},
	      	revertDataAttribute(item){
	      		let attribute_properties = this.attributes_filter_with_key;
	      		$.each(item,function(attr_code,value){
      				if(value != null){
						if(typeof attribute_properties[attr_code] != 'undefined' ){
	      					let attr_pro = attribute_properties[attr_code];
	      					if(attr_pro.attribute_type == 'select' || attr_pro.attribute_type == 'multiselect'){
	      				 
	      						let vl = value;
	      						vl = vl.toString();  
	      						vl = vl.split(','); 
	      						var optt= {};
	      						$.each(attr_pro.options,function(iddd,vvvv){
	      						 
	      							optt[vvvv] =  parseInt(iddd);
	      						});
	      					 
	      						$.each(vl,function(i,v){
	      							vl[i] = optt[v];
	      						});
	      						if(attr_pro.attribute_type == 'select'){
	      							vl = vl[0];
	      						}
	      						
	      						item[attr_code] = vl;
	      					}
	      				}
      				}else{
      					item[attr_code] = '';
      				}
      				
      			});

      			return item;
	      	},
	      	convertDataAttribute: function(items){ 
	      		let attribute_properties = this.attributes_filter_with_key;

	      		$.each(items,function(id,item){
	      			$.each(item,function(attr_code,value){
	      				if(value != null){
							if(typeof attribute_properties[attr_code] != 'undefined' ){
		      					let attr_pro = attribute_properties[attr_code];
		      					if(attr_pro.attribute_type == 'select' || attr_pro.attribute_type == 'multiselect'){
		      				 
		      						let vl = value;
		      						vl = vl.toString();  
		      						vl = vl.split(','); 
		      						$.each(vl,function(i,v){
		      							vl[i] = attr_pro.options[v];
		      						});
		      						vl = vl.join();
		      						items[id][attr_code] = vl;
		      					}
		      				}
	      				}
	      				
	      			});
	      		});
	      	} 
	  	},
	  	components:{
		  	Loading,
		  	'form-product': FormProduct
	  	},
	  	created: function(){ 
	  		var self = this;
	  		this.filter_apply = JSON.parse(JSON.stringify(window.account_setting.filter_default));
	  		this.filter_default = JSON.parse(JSON.stringify(window.account_setting.filter_default));
	  		this.headers = JSON.parse(JSON.stringify(window.account_setting.product_header_default));
	  		this.headers = this.headers.concat(this.addition_header);
	  		let savecookie = this.$cookie.get('user_header_cookie_report_inventory');
	  	 	 $('body').on('drawTable',function(){
                self.drawTable();
            });
	  	 	if(savecookie == null || savecookie == '[]' ){
	  	 		savecookie = ['sku','total_sale','total_cancel','total_return','total_return_success','total_input','total_input_success','total_fail','col_calc'];
	  	 		savecookie = JSON.stringify(savecookie);
	  	 	}
	  		if(savecookie != null && savecookie != '[]' ){
	  		 
	  			let header_with_key =JSON.parse(JSON.stringify(window.account_setting.product_header_default_with_key)); 
	  			header_with_key = {...header_with_key, ...this.addition_header_with_key};
	  			savecookie = JSON.parse(savecookie);
	  			let header = [];
	  			let headerorder = [];
	  			let hide_header = [];
	  			let save_cookie =[];
	  			$.each(header_with_key,function(key,item){
	  				if(savecookie.includes(key)){
	  				  
	  				}else{
	  					hide_header.push(item);
	  				}
	  			});

	  			$.each(savecookie,function(i,v){
	  				if(typeof header_with_key[v] != 'undefined'){
	  					var h = header_with_key[v];
	  					h.groupable = false;
	  					header.push(h);
	  					save_cookie.push(header_with_key[v]['value'])
	  				}
	  			});

	  			this.headers = header;
	  			this.hide_column = hide_header;
	  			this.$cookie.set('user_header_cookie_report_inventory', JSON.stringify(save_cookie), { expires: '1Y' });  
	  		}
	  		 
	  	} 	
		    
	}
 </script>