
<template>
	<v-container>
		<div class="card card-primary">
	 		<v-dialog v-model="dialog" :fullscreen="zoomfull"  max-width="800px">
		       	<v-img v-if="image_zoom" @dblclick="changezoom()"  :src="image_zoom" ></v-img>
		    </v-dialog>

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

				      fixed-header
				      height="calc(100vh - 200px)"
				      class="elevation-1"
				      :footer-props="{
					       itemsPerPageOptions: [
					       	 30,50,100,500
					       ]
					    }"

			    >

      			 	<template v-slot:item.image="{ item }">
		   				 <v-img v-if="item.image" @click="viewImage(item.image)"  :src="item.image" max-width="50" max-height="50"></v-img>
		   				 <v-img v-if="item.link_image" @click="viewImage(item.link_image)"  :src="item.link_image" max-width="50" max-height="50"></v-img>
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

		  			<template v-slot:item.total_input="{ item }">
		   				 {{ item.total_input ? item.total_input : 0 }} - {{ item.total_input_success && item.total_input ? (item.total_input - item.total_input_success) : 0 }}
		  			</template>
		  			<template v-slot:item.total_output="{ item }">
		   				 <!-- {{ item.total_output ? item.total_output : 0 }} -  -->{{ item.total_output_success ? item.total_output_success : 0 }}
		  			</template>
		  			<template v-slot:item.total_return="{ item }">
		   				<!--  {{ item.total_return ? item.total_return : 0 }} - --> {{ item.total_return_success ? item.total_return_success : 0 }}
		  			</template>
		  			<template v-slot:item.total_fail="{ item }">
		   				 <!-- {{ item.total_fail ? item.total_fail : 0 }} -  -->{{ item.total_fail_success ? item.total_fail_success : 0 }}
		  			</template>
                    <template v-slot:item.total_fig="{ item }">
                        <!--  {{ getTotal(item)}}  --> {{ item.total_fig_success ? item.total_fig_success : 0 }}
                    </template>
		  			<template v-slot:item.col_calc="{ item }">
		   				<!--  {{ getTotal(item)}}  --> {{ item.col_calc ? item.col_calc : 0 }}
		  			</template>
		  			<template v-slot:item.col_calc_fake="{ item }">
		   				<!--  {{ getTotal(item)}}  --> {{ item.col_calc_fake ? item.col_calc_fake : 0 }}
		  			</template>
			    	<template v-slot:top>
			    		<v-card-title>
					      	<div class="btn-group text-right">

						      	<v-menu
							      	v-model="menu_filter"
							      	:close-on-content-click="false"
							      	 max-width="800px"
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
								  	<v-card  >
								  		<v-card-text>
									  		<v-row>
									  			<v-col v-for="attribute_data in attributes_filter" cols="4" :key="attribute_data.attibute_code">
									  				<v-text-field
					                                     v-if="filter_text.indexOf(attribute_data.attribute_type) != -1"
					                                    v-model="filter_default[attribute_data.attribute_code]"
					                                	dense hide-details
					                                    :label="attribute_data.attribute_label"
					                                    :type="attribute_data.attribute_type"
				                                  	></v-text-field>

				                                  	<v-row v-if="attribute_data.attribute_type == 'number'">
					                                	<v-col cols="6">
						                                <v-text-field
						                                     dense hide-details
						                                    v-model="filter_default[attribute_data.attribute_code]['from']"

						                                    :label="attribute_data.attribute_label + ' Từ'"
						                                    type="number"
						                                  ></v-text-field>
						                                </v-col>
						                                <v-col cols="6">
						                                  	<v-text-field
						                                     v-if="attribute_data.attribute_type == 'number'"
						                                    v-model="filter_default[attribute_data.attribute_code]['to']"
						                                	 dense hide-details
						                                    :label="attribute_data.attribute_label + ' Đến'"
						                                    type="number"
						                                  ></v-text-field>
						                                </v-col>
					                                </v-row>
					                                <v-row v-if="attribute_data.attribute_type == 'date'">
					                                	<v-col cols="6">
						                                <v-text-field

						                                    v-model="filter_default[attribute_data.attribute_code]['from']"
						                                dense hide-details
						                                    :label="attribute_data.attribute_label + ' Từ'"
						                                    type="date"
						                                  ></v-text-field>
						                                </v-col>
						                                <v-col cols="6">
						                                  	<v-text-field
						                                     v-if="attribute_data.attribute_type == 'date'"
						                                    v-model="filter_default[attribute_data.attribute_code]['to']"
						                                dense hide-details
						                                    :label="attribute_data.attribute_label + ' Đến'"
						                                    type="date"
						                                  ></v-text-field>
						                                </v-col>
					                                </v-row>
					                                 <v-select
				                                        v-if="attribute_data.attribute_type == 'select' || attribute_data.attribute_type == 'boolean' || attribute_data.attribute_type == 'multiselect'"
				                                        :items="attribute_data.options"
				                                        v-model="filter_default[attribute_data.attribute_code]"
				                                        dense hide-details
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
								  	<v-card  max-width="600" color="#fff">
								  		<v-card-text>
									  		<v-row>
									  			<v-col cols="6">
									  				<v-list color="primary" dark>
									  					<v-subheader>Hiện</v-subheader>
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
									  					<v-subheader>Ẩn</v-subheader>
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
                            <v-text-field

                                v-model="datefilter.start"
                                hide-details

                                label="Sp có đơn ừ ngày"
                                type="date"
                            ></v-text-field>

                            <v-text-field
                                v-model="datefilter.end"
                                hide-details

                                label="Đến ngày"
                                type="date"
                            ></v-text-field>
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
                datefilter:{
                    start: null,
                    end: null
                },
		    	addition_header: [

		          	{
		          		'text': 'Sản phẩm',
		          		'value': 'sku',
		          		'width': 300,
		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng bán',
		          		'value': 'total_sale',

		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng hủy',
		          		'value': 'total_sale_cancel',

		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng hoàn',
		          		'value': 'total_sale_return',

		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tổng nhập',
		          		'value': 'total_input',

		          		sortable: true,
		          		groupable: false
		          	},

		          	{
		          		'text': 'Tổng hoàn về kho',
		          		'value': 'total_return',

		          		sortable: true,
		          		groupable: false
		          	},

		          	{
		          		'text': 'Tổng hỏng',
		          		'value': 'total_fail',

		          		sortable: true,
		          		groupable: false
		          	},

                    {
                        'text': 'Tổng điều chỉnh',
                        'value': 'total_fig',
                        sortable: true,
                        groupable: false
                    },
		          	{
		          		'text': 'Tồn bán',
		          		'value': 'col_calc_fake',
		          		sortable: true,
		          		groupable: false
		          	},
		          	{
		          		'text': 'Tồn kho thực',
		          		'value': 'col_calc',
		          		sortable: true,
		          		groupable: false
		          	},
		        ],
		        addition_header_with_key: {

		          	'sku':{
		          		'text': 'Sản phẩm',
		          		'value': 'sku',
		          		'width': 300,
		          		sortable: true,
		          		groupable: false
		          	},
		          	total_sale:{
		          		'text': 'Tổng bán(Theo Đơn)',
		          		'value': 'total_sale',

		          		sortable: true,
		          		groupable: false
		          	},
		          	total_sale_cancel:{
		          		'text': 'Tổng hủy(Theo Đơn)',
		          		'value': 'total_sale_cancel',

		          		sortable: true,
		          		groupable: false
		          	},
		          	total_sale_return:{
		          		'text': 'Tổng hoàn (Theo Đơn)',
		          		'value': 'total_sale_return',

		          		sortable: true,
		          		groupable: false
		          	},
		          	total_input:{
		          		'text': 'Tổng nhập/Chưa về(Theo phiếu) ',
		          		'value': 'total_input',

		          		sortable: true,
		          		groupable: false
		          	},

		          	total_return:{
		          		'text': 'Đã hoàn(Theo phiếu)',
		          		'value': 'total_return',

		          		sortable: true,
		          		groupable: false
		          	},
		          	total_fail:{
		          		'text': 'Tổng hỏng(Theo phiếu)',
		          		'value': 'total_fail',

		          		sortable: true,
		          		groupable: false
		          	},
                    total_fig:{
                        'text': 'Tổng điều chỉnh(Theo phiếu)',
                        'value': 'total_fig',

                        sortable: true,
                        groupable: false
                    },
		          	col_calc_fake:{
		          		'text': 'SL còn để bán',
		          		'value': 'col_calc_fake',
		          		sortable: true,
		          		groupable: false
		          	},
		          	col_calc:{
		          		'text': 'Tồn kho ',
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
		        sortBy: 'col_calc_fake',
		        draw: 0,
        		sortDesc: false,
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
	  			localStorage[window.account_setting.account_id+'user_header_cookie_report_inventory'] = JSON.stringify(savecookie);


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
	  		getTotal: function(it){
	  			return   (parseInt(it.total_input_success) || 0) + (parseInt(it.total_return_success) || 0) -  (parseInt(it.total_output_success) || 0)  - (parseInt(it.total_fail_success) || 0);
	  		},
	  		changezoom: function(){
	  			if(this.zoomfull == false){
	  				this.zoomfull = true
	  			}else{
	  				this.zoomfull = false;
	  			}
	  		},
            getDateString(date){
                var day = ('0' + date.getDate()).slice(-2);
                var month = ('0' + (date.getMonth() + 1)).slice(-2);
                var year = date.getFullYear();
                return year + '-' + month + '-' + day;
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
                    this.options['datefilter'] = this.datefilter;
		          	this.options['search'] = this.search;
		          	this.axios.post('/admin/report/inventory', this.options )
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
            let today = new Date();

            let svday =   new Date(today.getTime() - (15 * 24 * 60 * 60 * 1000));

            this.datefilter.start = this.getDateString(svday);
            this.datefilter.end = this.getDateString(today);
	  		this.filter_apply = JSON.parse(JSON.stringify(window.account_setting.filter_default));
	  		this.filter_default = JSON.parse(JSON.stringify(window.account_setting.filter_default));
	  		this.headers = JSON.parse(JSON.stringify(window.account_setting.product_header_default));
	  		this.headers = this.headers.concat(this.addition_header);
	  		let savecookie = localStorage[window.account_setting.account_id+'user_header_cookie_report_inventory']

	  	 	 $('body').on('drawTable',function(){
                self.drawTable();
            });
	  	 	if(savecookie == null || savecookie == '[]' || savecookie == undefined){
	  	 		savecookie = _.keys(this.addition_header_with_key);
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
	  			localStorage[window.account_setting.account_id+'user_header_cookie_report_inventory'] = JSON.stringify(save_cookie)

	  		}

	  	}

	}
 </script>
