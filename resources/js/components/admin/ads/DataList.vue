<template>
	<v-container>
		<v-card>
			<loading :active.sync="isLoading"
                    :is-full-page="fullPage"></loading>
			<v-dialog v-model="import_dialog"   max-width="500">
		    	<v-card>
			        <v-card-title class="headline">Import ngân sách</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>
                        <v-file-input outlined dense show-size label="File import" multiple v-model="file_import" accept=".xls,.xlsx,.csv" ></v-file-input>
                        <v-text-field outlined dense hide-details v-model="rate" type="number" label="Tỉ giá"/>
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

			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="dialog_delelte = false">Huỷ</v-btn>
			          <v-btn color="primary darken-1"  text @click="removeSelected()">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
		   	<v-dialog v-model="init_product_dialog"   max-width="500">
		    	<v-card>
			        <v-card-title class="headline">Gán sản phẩm cho camp</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>
                        <v-autocomplete dense outlined
                                    v-model="init_sku"
                                    :items="all_product"

                                    label="Sản phẩm"
                                    required
                                    outlined
                                    hide-details
                                    item-text="text"
                                    item-value="value"
                                  ></v-autocomplete>

			        	</v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="init_product_dialog = false">Đóng</v-btn>
			          <v-btn color="primary darken-1" text @click="initProduct()">Xác nhận</v-btn>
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
		      	height="calc(100vh - 300px)"
		      	class="elevation-1"
		      	:footer-props="{
			       	itemsPerPageOptions: [
				       		 30,50,100,500
				       ]
			    }">

		    	<template v-slot:top>
		    		<v-card-text>
		    			<v-tabs v-model="type_list" background-color="transparent" color="basil">
		    				<v-tab>
		    					Theo chiến dịch
		    				</v-tab>
		    				<v-tab>
		    					Theo ngân sách
		    				</v-tab>
		    			</v-tabs>
		    		</v-card-text>
		    		<v-card-title>
				      	<div class="btn-group text-right">
				      		<v-btn small  class="mx-2" fab dark color="primary" @click="import_dialog = true" >
						      	<v-icon dark>mdi-import </v-icon>
						    </v-btn>
						    <v-btn small  class="mx-2" fab  dark  color="primary" @click="drawTable()"  >
						      	<v-icon dark>mdi-reload</v-icon>
						    </v-btn>
							 <v-tooltip bottom v-if="type_list == 1">
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="confirmRemove()" :disabled="!selected.length" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-delete</v-icon>
										    </v-btn>
								      </template>
								      <span>Xoá dữ liệu</span>
							    </v-tooltip>
						  	<v-tooltip bottom v-if="type_list == 0">
							      <template v-slot:activator="{ on, attrs }">
							      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary"  @click="init_product_dialog = true" :disabled="!selected.length" v-bind="attrs"
							          v-on="on">
									      	<v-icon dark>mdi-switch</v-icon>
									    </v-btn>
							      </template>
							      <span>Gán sản phẩm</span>
						    </v-tooltip>

						</div>
			      		 <v-text-field

                                v-model="filters.date.from"
                            	 hide-details single-line
                                label="Từ ngày"
                                type="date"
                              ></v-text-field>

                              	<v-text-field
                                v-model="filters.date.to"
                            	   hide-details single-line
                                label="Đến ngày"
                                type="date"
                              ></v-text-field>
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
						<v-chip v-show="selected.length > 0" close text-color="white"  @click:close="selected = []"
        color="teal">Đã chọn {{selected.length}}</span></v-chip>
					</v-card-title>
			    </template>

      		 	<template v-slot:item.budget_total="{ item }">
       				<span>{{item.budget_total ? item.budget_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ' : 0}} </span>
       				<span v-if="type_list && item.budget_total">

       					({{item.total_sale ? (item.budget_total/item.total_sale*100).toFixed(0) + '%' : '0' }})
       				</span>
      			</template>
      			<template v-slot:item.total_sale="{ item }">
       				<span>{{item.total_sale ? item.total_sale.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ' : 0}} </span>

      			</template>
      			<template v-slot:item.total_base_price="{ item }">
       				<span>{{item.total_base_price ? item.total_base_price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ' : 0}} </span>
       				<span v-if="type_list && item.total_base_price ">

       					({{item.total_sale ? (item.total_base_price/item.total_sale*100).toFixed(0) + '%' : '0' }})
       				</span>
      			</template>
      			<template v-slot:item.shipping_fee="{ item }">
       				<span>{{item.shipping_fee ? item.shipping_fee.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ' : '0'}} </span>
       				<span v-if="type_list && item.shipping_fee">

       					({{item.total_sale ? (item.shipping_fee/item.total_sale*100).toFixed(0) + '%' : '0' }})
       				</span>
      			</template>
		    </v-data-table>
		</v-card>
	</v-container>
</template>
 <script>
 	import Loading from 'vue-loading-overlay';
 	import draggable from "vuedraggable";
 	import {_} from 'vue-underscore';
    import 'vue-loading-overlay/dist/vue-loading.css';
	export default {
	    data() {
		    return {
		    	isLoading: false,
		    	filter_default : [],
		    	file_import: [],
		    	rate: 1,
		    	all_product: window.account_setting.all_product,
		    	init_sku: null,
		    	init_product_dialog: false,
		    	fullPage: true,
		    	import_result_dialog: false,
		    	import_dialog: false,
		    	type_list: 0,
		    	placeholder_image: '/image/placeholder.png',
		    	expanded:[],
		    	filter_text:['text','textarea','link'],
		    	totalDesserts: 0,
		    	hide_column: [],
		    	image_zoom: '',
		    	zoomfull: false,
		    	dialog: false,
		        desserts: [],
		        dialog_delelte: false,
		        search: '',
		        sortBy: 'id',
		        draw: 0,
        		sortDesc: true,
        		filter_apply:{},
        		menu_filter:'',
        		menu_column: '',
		        loading: false,
		        searchTimeout: {},
		        filters: {
		        	date:{from:null,to:null}

		        },
		        options: {},
		        selected: [],
		        headers:[
		        	{
		          		'text': 'Tên chiến dich',
		          		'value': 'name',
		          		'width': 150
		          	},
		          	{
		          		'text': 'ID chiến dich',
		          		'value': 'id_camp',
		          		'width': 150
		          	},
		          	{
		          		'text': 'Sản phẩm',
		          		'value': 'sku',
		          		'width': 150
		          	},
		          	{
		          		'text': 'Ngân sách đã tiêu',
		          		'value': 'budget_total',
		          		'width': 150
		          	}

		        ]
		    }
	  	},
	  	watch: {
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
	  		type_list(){
	  			this.changeViewMode();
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
	  		initProduct: function(){
	  			var self = this;

	  			var selected_ids = _.map(this.selected,function(slt){
	  				return slt.id_camp;
	  			});
	  			this.axios.post('/admin/ads/initproduct',{sku: this.init_sku, ids: selected_ids})
                    .then(function(response){
                    	self.$toastr.s(
                                    'Gán sản phẩm thành công'

                        );
                        self.init_product_dialog = false;
                        self.drawTable();
                    });
	  		},
	  		importdata: function(){
	  			var self = this;
	  			var data_import = this.file_import;
	  			if(!data_import){
	  				return false;
	  			}
	  			var data = new FormData();
	  			_.each(data_import,function(file){
	  				data.append('file[]',file);

	  			});
	  			data.append('rate',this.rate);

                this.isLoading = true;

                self.axios.post('/admin/ads/importdata',data,{headers: {
                    'Content-Type': 'multipart/form-data'
                }})
                .then(function(response){
                   self.$toastr.s(
                       response.data.message

                    );
                     self.import_dialog = false;
                     self.drawTable();
                   	self.isLoading = false;
                }).catch(error => {

	                    self.$toastr.w(
                             error.response.data.message

                    );
	                   	self.isLoading = false;
	                });
	  		},

	  	 	changeViewMode: function(){
	  	 		if(this.type_list == 1){
	  	 			this.headers = [
			          	{
			          		'text': 'Tên chiến dịch',
			          		'value': 'name',
			          		'width': 150
			          	},
			          	{
			          		'text': 'ID Chiến dịch',
			          		'value': 'id_camp',
			          		'width': 150
			          	},
			          	{
			          		'text': 'Chi phí',
			          		'value': 'budget',
			          		'width': 150
			          	},
			          	{
			          		'text': 'Ngày',
			          		'value': 'date',
			          		'width': 150
			          	}

			        ];
	  	 		}else{
	  	 			this.headers = [
			        	{
			          		'text': 'Tên chiến dich',
			          		'value': 'name',
			          		'width': 150
			          	},
			          	{
			          		'text': 'ID Chiến dịch',
			          		'value': 'id_camp',
			          		'width': 150
			          	},
			          	{
			          		'text': 'Sản phẩm',
			          		'value': 'sku',
			          		'width': 150
			          	},
			          	{
			          		'text': 'Chi phí quảng cáo',
			          		'value': 'budget_total',
			          		'width': 150
			          	}

			        ];
	  	 		}
	  	 	 	this.sortBy = 'id';
	  	 		this.drawTable();
	  	 	},
	  		removeSelected:function(){
	  			var self = this;
	  			this.dialog_delelte = false;

	  			var selected_id_delete = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			this.axios.post('/admin/ads/removemany',{deleted_ids: selected_id_delete})
                    .then(function(response){
                    	self.$toastr.s(
                                    'Xoá thành công'

                        );
                        self.selected =[];
                        self.drawTable();
                    });

	  		},
		  	drawTable: function(){
		  		this.draw = this.draw + 1;
		  	},
		  	updateStatus: function(item){
	  			var self = this;
	  			this.isLoading = true;

	  			this.axios.post('/admin/ads/datalist',{id: item.id,status: item.status,type: this.type_list})
                .then(function(response){
                	self.isLoading = false;
                	self.$toastr.s(
                                'Cập nhật thành công'

                    );
                    self.drawTable();
                });

		  	},
		  	loadData () {
		        this.loading = true
		        var self = this;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options
		          	var filter_apply = this.filters;
		          	this.options['search'] = this.search;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['type_list'] = this.type_list;
		          	this.axios.post('/admin/ads/list', this.options )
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
	                   self.$toastr.w(
                                    'Xảy ra lỗi  load lại page'
                                );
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
	  		$('body').on('drawTable',function(){
	  			self.drawTable();
	  		});
	  	}

	}
 </script>
