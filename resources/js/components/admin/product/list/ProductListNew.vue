<template>

	<v-container>
 		<loading :active.sync="isLoading"
            :is-full-page="fullPage"></loading>

	 		<v-dialog v-model="dialog" :fullscreen="zoomfull"  max-width="800px">
		       	<v-img v-if="image_zoom" @dblclick="changezoom()"  :src="image_zoom" ></v-img>
		    </v-dialog>
		    <v-dialog v-model="import_dialog"   max-width="500">
		    	<v-card>
			        <v-card-title class="headline">Import sản phẩm</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>
	                    <v-file-input   dense show-size label="File import" v-model="file_import" accept=".xls,.xlsx,.csv" ></v-file-input>

			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="import_dialog = false">Đóng</v-btn>
			          <v-btn color="primary darken-1" text @click="importdata()">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
		     <v-dialog v-model="dialog_delelte"   max-width="290">
			      <v-card>
			        <v-card-title class="headline">Xác nhận</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>
			         <v-text-field
                        v-model="reason"
                        label="Lý do"
                    ></v-text-field></v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="dialog_delelte = false">Huỷ</v-btn>
			          <v-btn color="primary darken-1" :disabled="!reason.length" text @click="removeSelected()">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
	        <form-product  ref="product_form" ></form-product>
			<v-card>
				<v-data-table
				      :headers="headers"
				      v-model="selected"
				      :items="desserts"
				      :options.sync="options"
				      item-key="id"
				  		show-expand
				  		:single-expand="singleExpand"
				  		:expanded.sync="expanded"
				      show-select
				      :search="search"
				      :sort-by.sync="sortBy"
	 				  :sort-desc.sync="sortDesc"
				      :server-items-length="totalDesserts"
				      :loading="loading"
				      @dblclick:row="dbclickEvent"
				      fixed-header
				      height="calc(100vh - 250px)"
				      class="elevation-1"
				      :footer-props="{
					       itemsPerPageOptions: [
					       	50,100,500,1000,5000,10000
					       ]
					    }"

			    >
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
	  			<template v-slot:expanded-item="{ headers, item }">
			      	<td :colspan="headers.length">
			      		<div v-if="item.child_sku_data.length > 0">
			      			<h6 class="text-h6">Sản phẩm con</h6>
			      			<v-simple-table fixed-header height="300px">
	                            <template v-slot:default>
	                              <thead>
	                                <tr>
	                                  <th class="text-left">Tên sản phẩm</th>
	                                  <th class="text-left">Mã sản phẩm</th>
	                                  <th class="text-left">Giá nhập</th>
	                                  <th class="text-left">Giá bán</th>

	                                </tr>
	                              </thead>
	                              <tbody>
	                                <tr v-for="(el,key) in item.child_sku_data" :key="key">
	                                  <td>{{el.name}}</td>
	                                  <td>{{el.sku}}</td>
	                                  <td>{{el.base_price}}</td>
	                                  <td>{{el.sale_price}}</td>
	                                 </tr>
	                              </tbody>
	                            </template>
	                          </v-simple-table>
	                          <br/>
	                          <br/>
			      		</div>

			      	</td>
			    </template>
	  			 <template v-slot:item.image="{ item }">
	   				 <v-img v-if="item.image" @click="viewImage(item.image)"  :src="item.image" max-width="50" max-height="50"></v-img>
	   				 <v-img v-if="item.link_image" @click="viewImage(item.link_image)"  :src="item.link_image" max-width="50" max-height="50"></v-img>
	  			</template>
	  			<template v-slot:item.link_source="{ item }">
	   				<a v-if="validURL(item.link_source)" v-bind:href="item.link_source" target="_blank">Link</a>
	   				<span v-if="!validURL(item.link_source)">{{item.link_source}}</span>
	  			</template>
                <template v-slot:item.links="{ item }">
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
                                <v-subheader>Links SP</v-subheader>
                                <v-list-item v-for="(attr,k) in attribute_link" :key="k">
                                    <v-list-item-content>
                                        <v-list-item-title>{{attr.attribute_label}}</v-list-item-title>
                                        <v-list-item-subtitle><a v-if="item[attr.attribute_code]" v-bind:href="item[attr.attribute_code]" target="_blank">Link</a></v-list-item-subtitle>
                                    </v-list-item-content>
                                </v-list-item>
                            </v-list>
                        </v-card>
                    </v-menu>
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
					      		<v-btn small  class="mx-2" fab dark color="primary" @click="showFormEdit()" >
							      	<v-icon dark>mdi-plus</v-icon>
							    </v-btn>

							    <v-tooltip bottom  >
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab  dark color="primary"  @click="import_dialog = true"   v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-import</v-icon>
										    </v-btn>
								      </template>
								      <span>Import sản phẩm</span>
							    </v-tooltip>
							       <v-tooltip bottom>
									      <template v-slot:activator="{ on, attrs }">
									      	  <v-btn  class="border-radius-right-remove"    small  :dark="selected.length > 0" color="primary"   :disabled="!selected.length" v-bind="attrs"  fab
									          v-on="on">
									          <export-excel
								    :data = "selected"
								    :fields ="export_columns"

								    name="SP.xls"
								    >
											      	<v-icon dark>mdi-download</v-icon>
											      </export-excel>
											    </v-btn>
									      </template>
									      <span>Export sản phẩm</span>
								    </v-tooltip>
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
									  				<v-list color="primary" dark class="full-height">
									  					<v-subheader>Hiện</v-subheader>
									  					<v-list-item-group class="full-height" >
									  						<draggable class="full-height"  :list="headers" group="columnheader">
										  						<v-list-item v-for="(item, i) in headers" :key="i" >
										  							<v-list-item-content v-text="item.text">
										  							</v-list-item-content>
										  						</v-list-item>
										  					</draggable>
									  					</v-list-item-group>
									  				</v-list>
									  			</v-col>
									  			<v-col cols="6">
									  				 <v-list color="secondary" dark class="full-height">
									  					<v-subheader>Ẩn</v-subheader>
									  					<v-list-item-group  class="full-height">
									  						<draggable class="full-height" :list="hide_column" group="columnheader">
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
									  		<!-- <v-row>
									  			<v-col cols="6">
									  				<draggable class="v-list-item" :list="headers" group="columnheader">
									  					<v-list-item v-for="(element, index) in headers"
												          :key="element.value">
									  						<v-list-item-content>{{ element.text }}</v-list-item-content>
									  					</v-list-item>
										      		</draggable>
									  			</v-col>
									  			<v-col cols="6">
									  				<draggable class="v-list-item" :list="hide_column" group="columnheader">
									  					<v-list-item v-for="(element, index) in hide_column"
												          :key="element.value">
									  						<v-list-item-content>{{ element.text }}</v-list-item-content>
									  					</v-list-item>
										      		</draggable>
									  			</v-col>
									  		</v-row>   -->
								  	</v-card>
							    </v-menu>
							    <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="confirmRemove()" :disabled="!selected.length" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-delete</v-icon>
										    </v-btn>
								      </template>
								      <span>Xoá sản phẩm </span>
							    </v-tooltip>
							    <v-btn small  class="mx-2" fab  dark  color="primary" @click="drawTable()"  >
							      	<v-icon dark>mdi-reload</v-icon>
							    </v-btn>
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

	</v-container>

</template>
 <script>
 	import Loading from 'vue-loading-overlay';
 	import draggable from "vuedraggable";
 	import FormProduct from './FormProduct.vue';
 	import {_} from 'vue-underscore';
    import 'vue-loading-overlay/dist/vue-loading.css';
	export default {
	    data() {
		    return {
		    	isLoading: false,
		    	attributes_filter_with_key: window.account_setting.product_attributes_filter_with_key,
		    	attributes_filter: window.account_setting.product_attributes_filter,
		    	filter_default : [],
                attribute_link : window.account_setting.attribute_link_product,
		    	import_dialog: false,
		    	export_columns: {},
		    	reason: '',
		    	file_import: null,
		    	fullPage: true,
		    	singleExpand:true,
		    	placeholder_image: '/image/placeholder.png',
		    	expanded:[],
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
		        dialog_delelte: false,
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
	  			localStorage[window.account_setting.account_id+'user_header_cookie'] = JSON.stringify(savecookie)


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
	  		confirmRemove: function(){
	  			this.dialog_delelte = true;
	  		},
	  		importdata:function(){
	  			var self = this;
	  			var data_import = this.file_import;
	  			if(!data_import){
	  				return false;
	  			}
	  			var data = new FormData();
	  			data.append('file',data_import);

                this.isLoading = true;

                self.axios.post('/admin/product/importdata',data,{headers: {
                    'Content-Type': 'multipart/form-data'
                }})
                .then(function(response){
                	if(!response.data.error){
            	   		self.$toastr.s(
	                              'Import thành công'

	                    );
	                    self.import_dialog = false;
	            	   	self.drawTable();
	                   	self.isLoading = false;
                    }else{
                    	self.$toastr.w(
	                            response.data.message

	                    );
	                    self.isLoading = false;
                    }
            	 	
                }).catch(error => {

                    self.$toastr.w(
                         error.response.data.message

                );
                   	self.isLoading = false;
                });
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

	  			 this.editItem(item)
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
		  		this.draw = this.draw + 1;
		  	},
		  	removeSelected:function(){
	  			var self = this;
	  			this.dialog_delelte = false;
	  			this.reason = '';
	  			var selected_id_delete = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			this.axios.post('/admin/product/removemany',{deleted_ids: selected_id_delete})
                    .then(function(response){
                    	self.$toastr.s(
                                    'Xoá thành công'

                        );
                        self.selected =[];
                        self.drawTable();
                    });

	  		},
		  	loadData () {
		        this.loading = true
		        var self = this;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options
		          	var filter_apply = this.filter_apply;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['search'] = this.search;

		          	localStorage[window.account_setting.account_id+'filter_save_cookie_product'] = JSON.stringify(this.options);
		          	this.axios.post('/admin/product/list', this.options )
                    .then(function(response){
                        self.loading = false
                        let items = response.data.items;
                        let total = response.data.total;
                        self.convertDataAttribute(items);
			            resolve({
			              items,
			              total,
			            })
                    }).catch(error => {
	                    console.log('Xảy ra lỗi  load lại page')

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
	  		var filter_cookie = localStorage[window.account_setting.account_id+'filter_save_cookie_product']
	  		var old_filter_apply_key = _.keys(this.filter_apply);
 			var default_filter = this.filter_apply;
 			var export_columns = JSON.parse(JSON.stringify(window.account_setting.product_header_default));
 			 _.each(export_columns,function(col){
	  				self.export_columns[col.text] = col.value
	  				 
	  			});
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

	  		let savecookie = localStorage[window.account_setting.account_id+'user_header_cookie']

	  	 	 $('body').on('drawTable',function(){
                self.drawTable();
            });
	  		if(savecookie != null && savecookie != '[]' ){

	  			let header_with_key =JSON.parse(JSON.stringify(window.account_setting.product_header_default_with_key));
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
	  					header.push(header_with_key[v]);
	  					save_cookie.push(header_with_key[v]['value'])
	  				}
	  			});

	  			this.headers = header;
	  			this.hide_column = hide_header;
	  			localStorage[window.account_setting.account_id+'user_header_cookie'] = JSON.stringify(save_cookie)
	  		}
	  	}

	}
 </script>
