<template>
	<v-container>
		<form-inventory ref="form_inventory"></form-inventory>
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
		<v-card>

			<v-data-table
	      		:headers="headers"
		      	v-model="selected"
		      	:items="desserts"
		      	:options.sync="options"
		      	item-key="id"

		      	:show-select="type_list == 0"
		      	:search="search"
		      	:sort-by.sync="sortBy"
				  	:sort-desc.sync="sortDesc"
		      	:server-items-length="totalDesserts"
		      	:loading="loading"
		      	@dblclick:row="editItem"
		      	fixed-header
		      	height="calc(100vh - 300px)"
		      	class="elevation-1"
		      	:footer-props="{
			       	itemsPerPageOptions: [
				       		 50,100,500
				       ]
			    }">

		    	<template v-slot:top>
		    		<v-card-text>
		    			<v-tabs v-model="type_list" background-color="transparent" color="basil">
		    				<v-tab>
		    					Theo phiếu
		    				</v-tab>
		    				<v-tab>
		    					Theo sản phẩm
		    				</v-tab>
		    			</v-tabs>
		    		</v-card-text>
		    		<v-card-title>
				      	<div class="btn-group text-right">
				      		<v-btn small  class="mx-2" fab dark color="primary" @click="showFormEdit()" >
						      	<v-icon dark>mdi-plus</v-icon>
						    </v-btn>
						    <v-menu
							      	:close-on-content-click="false"
							      	 min-width="800px"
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
								  		<v-card-title class="headline">Bộ lọc</v-card-title>
                						<v-divider></v-divider>
								  		<v-card-text>
								  			<v-row>
									  		 	<v-col cols="4">
										    		<v-select
										    			v-model="filters.type" dense :items="type_form" label="Loại phiếu" outlined multiple
										    		></v-select>
										    	</v-col>
										    	<v-col cols="4">
										    		<v-select
										    			v-model="filters.warehouse" dense item-text="name" outlined multiple
                                    item-value="name" :items="list_warehouse" label="Kho" outlined hide-details
										    		></v-select>
										    	</v-col>
										    	<v-col cols="4">
										    		<v-select
										    			hide-details v-model="filters.status" dense :items="stock_status_options" label="Trạng thái" outlined
										    		></v-select>
										    	</v-col>
										    	<v-col cols="4">
					                                <v-text-field
					                                     outlined
					                                    v-model="filters.created_date.from"
					                                	dense
					                                    placeholder="Ngày tạo từ"
					                                    type="date"
					                                    hide-details
					                                  ></v-text-field>
				                                </v-col>
				                                <v-col cols="4">
					                                  	<v-text-field
					                                    v-model="filters.created_date.to"
					                                	dense outlined hide-details
					                                    placeholder="Đến"
					                                    type="date"
					                                  ></v-text-field>
				                                </v-col>
								    		</v-row>
									  	</v-card-text>
								  	</v-card>
							    </v-menu>
							    <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="confirmRemove()" :disabled="!selected.length" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-delete</v-icon>
										    </v-btn>
								      </template>
								      <span>Xoá phiếu</span>
							    </v-tooltip>
						</div>
						<v-spacer></v-spacer>
						<v-text-field
					        v-model="search"
					        append-icon="mdi-magnify"
					        label="Tìm kiếm nhanh(Mã sản phẩm,Ghi chú)"
					        single-line
					        hide-details
					      ></v-text-field>
					</v-card-title>
					<v-card-text>
							<v-chip v-show="selected.length > 0" close text-color="white"  @click:close="uncheckselect"
        color="teal"><span>Đã chọn {{selected.length}} </span></v-chip>

						</v-card-text>
			    </template>
			    <template v-slot:item.type="{ item }">
       				  {{item.type ? type_form_key[item.type].text : ''}}
      			</template>
				<template v-slot:item.print="{ item }">
       				    <v-btn
							color="primary darken-1"
							small
							text
							@click="printForm(item)"
							  >
								In 
						</v-btn>
      			</template>
				<template v-slot:item.id="{ item }">
       				    {{ `PXK-${item.id}` }}
      			</template>
      			<template v-slot:item.note="{ item }">
       				<v-menu  min-width="400px"       max-height="400px"      :close-on-content-click="false" offset-y>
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
                            <v-card-text>
                                 {{item.note}}
                            </v-card-text>
                        </v-card>
                    </v-menu>
      			</template>
      			<template v-slot:item.item_note="{ item }">
       				<v-menu  min-width="400px"       max-height="400px"      :close-on-content-click="false" offset-y>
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
                            <v-card-text>
                                 {{item.item_note}}
                            </v-card-text>
                        </v-card>
                    </v-menu>
      			</template>
      		 	<template v-slot:item.items="{ item }">
       				<v-menu  min-width="400px"       max-height="400px"      :close-on-content-click="false" offset-y>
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
                            <v-card-text>
                                 {{item.items}}
                            </v-card-text>
                        </v-card>
                    </v-menu>
      			</template>

      			<template v-slot:item.grand_total="{ item }">
	       				 {{item.grand_total ? item.grand_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
      			<template v-slot:item.sub_total="{ item }">
	       				 {{item.sub_total ? item.sub_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
      			<template v-slot:footer.page-text="{ pageStart, pageStop,itemsLength }">

      				<span>
			            Từ {{ pageStart }} đến {{ pageStop }} của {{itemsLength}} phiếu kho. Tổng tiền  <span class="font-weight-bold">{{total_price}}</span>. Tổng tiền hàng <span class="font-weight-bold">{{total_base_price}}</span>. Tổng tiền ship <span class="font-weight-bold">{{total_ship_price}}</span>
			             Tổng số lượng <span class="font-weight-bold">{{total_qty}}</span>
			        </span>

	          	</template>
      			<template v-slot:item.status="{ item }">

	       				<v-select
                                    v-model="item.status" disabled
                                    :items="stock_status_options"    hide-details
                                    dense
                                    :background-color="item.status ? stock_status_options_key[item.status].color : '#fff' "
                                  	@change="updateStatus(item)"
                                  dark
                                    outlined
                                  ></v-select>

	      			</template>
		    </v-data-table>
		</v-card>
	</v-container>
</template>
 <script>
 	import Loading from 'vue-loading-overlay';
 	import draggable from "vuedraggable";
 	import Form from './Form.vue';
 	import {_} from 'vue-underscore';
    import 'vue-loading-overlay/dist/vue-loading.css';
	export default {
	    data() {
		    return {
		    	isLoading: false,
		    	request: null,
		    	filter_default : [],
		    	list_warehouse: window.account_setting.list_warehouse,
		    	stock_status_options_key: window.account_setting.stock_status_options_key,
		    	stock_status_options: window.account_setting.stock_status_options,
		    	fullPage: true,
		    	dialog_delelte: false,
		    	type_list: 0,
		    	type_form: [
                    {
                        value: 1,
                        text: 'Phiếu nhập'
                    },
                    {
                        value: 2,
                        text: 'Phiếu xuất'
                    },
                    {
                        value: 3,
                        text: 'Phiếu hoàn'
                    }
                    ,{
                        value: 4,
                        text: 'Phiếu báo hỏng'
                    },
                    {
                        value: 5,
                        text: 'Phiếu điều chỉnh kho'
                    },
                    {
                        value: 6,
                        text: 'Phiếu điều chỉnh có thể bán'
                    },
                    {
                        value: 7,
                        text: 'Phiếu điều chỉnh hàng tồn thực'
                    },
                ],
		    	singleExpand:true,
		    	type_form_key: {
                    1:{
                        value: 1,
                        text: 'Phiếu nhập',
                        color: '#'
                    },
                    2:{
                        value: 2,
                        text: 'Phiếu xuất'
                    },
                    3:{
                        value: 3,
                        text: 'Phiếu hoàn'
                    },
                    4:{
                        value: 4,
                        text: 'Phiếu '
                    },
                    5:{
                        value: 5,
                        text: 'Phiếu điều chỉnh kho'
                    },
                    6:{
                        value: 6,
                        text: 'Phiếu điều chỉnh có thể bán'
                    },
                    7:{
                        value: 7,
                        text: 'Phiếu điều chỉnh hàng tồn bán'
                    },

                },
		    	placeholder_image: '/image/placeholder.png',
		    	expanded:[],
		    	filter_text:['text','textarea','link'],
		    	totalDesserts: 0,
		    	hide_column: [],
		    	image_zoom: '',
		    	zoomfull: false,
		    	total_price: 0,
		    	total_base_price: 0,
		    	total_ship_price: 0,
		    	total_qty: 0, 
		    	dialog: false,
		    	reason: '',
		        desserts: [],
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
		        	warehouse: null,
		        	type: null,
		        	created_date:{
		        		from: null,to:null
		        	},
		        	status: null
		        },
		        options: {},
		        selected: [],
		        headers_product: [
					{
		          		'text': 'Thời gian tạo',
		          		'value': 'created_at'
		          	},
		          	{
		          		'text': 'Ngày tạo (trên phiếu)',
		          		'value': 'created_date'
		          	},
		          	{
		          		'text': 'Sản phẩm',
		          		'value': 'sku'
		          	},
		          	{
		          		'text': 'Loại',
		          		'value': 'type',
		          		'width': 150
		          	},
		          	{
		          		'text': 'Kho',
		          		'value': 'warehouse'
		          	},
		          	{
		          		'text': 'Ghi chú',
		          		'value': 'item_note'
		          	},
		          	{
		          		'text': 'Tổng hàng',
		          		'value': 'qty'
		          	},
		          	{
		          		'text': 'Tổng hàng về',
		          		'value': 'qty_success'
		          	},
		          	{
		          		'text': 'Phí ship',
		          		'value': 'shipping_fee'
		          	},
		          	{
		          		'text': 'Tổng tiền',
		          		'value': 'sub_total'
		          	},

		          	{
		          		'text': 'Trạng thái',
		          		'value': 'status',
		          		'width': 200
		          	}
		        ],
		        headers_form: [
					
		          	{
		          		'text': 'Ngày tạo (trên phiếu)',
		          		'value': 'created_date'
		          	},
		          	{
		          		'text': 'Loại',
		          		'value': 'type',
		          		'width': 150
		          	},
		          	{
		          		'text': 'Kho',
		          		'value': 'warehouse'
		          	},
		          	{
		          		'text': 'Ghi chú',
		          		'value': 'note'
		          	},
		          	{
		          		'text': 'Tổng hàng',
		          		'value': 'qty_total'
		          	},
		          	{
		          		'text': 'Tổng tiền',
		          		'value': 'grand_total'
		          	},
		          	{
		          		'text': 'Sản phẩm',
		          		'value': 'items'
		          	},

		          	{
		          		'text': 'Trạng thái',
		          		'value': 'status',
		          		'width': 200
		          	}
		        ],
		        headers: [
					{
		          		'text': 'Mã phiếu',
		          		'value': 'id'
		          	},
					{
		          		'text': 'Thời gian tạo',
		          		'value': 'created_at'
		          	},
		        	{
		          		'text': 'Ngày tạo',
		          		'value': 'created_date'
		          	},

		          	{
		          		'text': 'Loại',
		          		'value': 'type',
		          		'width': 150
		          	},
		          	{
		          		'text': 'Kho',
		          		'value': 'warehouse'
		          	},
		          	{
		          		'text': 'Ghi chú',
		          		'value': 'note'
		          	},
		          	{
		          		'text': 'Tổng hàng',
		          		'value': 'qty_total'
		          	},
		          	{
		          		'text': 'Tổng tiền',
		          		'value': 'grand_total'
		          	},
					{
		          		'text': 'In',
		          		'value': 'print'
		          	},
		          	{
		          		'text': 'Sản phẩm',
		          		'value': 'items'
		          	},

		          	{
		          		'text': 'Trạng thái',
		          		'value': 'status',
		          		'width': 200
		          	}
		        ],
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
	      	this.loadData()
	        .then(data => {
	          this.desserts = data.items
	          this.totalDesserts = data.total
	        })
	    },
	  	methods: {
			printForm(order){ 
				function numberToWords(num) {
					return num.toLocaleString("vi-VN") + " đồng";
				}

				var items = JSON.parse(order.data_item);
				let rows = "";
				let totalAmount = 0;
				let totalQty = 0;
				items.sort((a, b) => a.sku.localeCompare(b.sku));
				items.forEach((item, index) => {
					const subTotal = parseInt(item.sub_total);
					totalAmount += subTotal;
					totalQty += parseInt(item.qty);

					rows += `
						<tr>
							<td class="border border-gray-400 px-4 py-2 text-center">${index+1}</td>
							<td class="border border-gray-400 px-4 py-2">${item.sku}</td>
							<td class="border border-gray-400 px-4 py-2">${item.name}</td>
							<td class="border border-gray-400 px-4 py-2 text-center">${item.qty}</td>
							<td class="border border-gray-400 px-4 py-2 text-right">${parseInt(item.price).toLocaleString("vi-VN")}</td>
							<td class="border border-gray-400 px-4 py-2 text-right font-semibold">${subTotal.toLocaleString("vi-VN")}</td>
						</tr>
					`;
				});

				const htmlContent = `
			<!DOCTYPE html>
			<html lang="vi">
			<head>
			<meta charset="UTF-8">
			<title>Phiếu Xuất Kho</title>
			<link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
			<style>
			@media print {
			body { background: white !important; }
			.print-container { box-shadow: none !important; }
			}
			@page {
			margin: 1cm;
			size: A4;
			}
			</style>
			</head>
			<body class="bg-white p-6 font-sans">
			<div class="max-w-4xl mx-auto p-8 print-container">
				<div class="text-center mb-8">
					<h1 class="text-3xl font-bold mb-2">PHIẾU XUẤT KHO</h1>
					<p>Số phiếu: <span class="font-semibold">PXK-${order.id}</span></p>
					<p>Ngày xuất: <span class="font-semibold">${order.created_date}</span></p>
				</div>
				<table class="w-full border-collapse border border-gray-400 mb-6">
					<thead>
						<tr class="bg-gray-200">
							<th class="border border-gray-400 px-4 py-2">STT</th>
							<th class="border border-gray-400 px-4 py-2">Mã sản phẩm</th>
							<th class="border border-gray-400 px-4 py-2">Tên sản phẩm</th>
							<th class="border border-gray-400 px-4 py-2">Số lượng</th>
							<th class="border border-gray-400 px-4 py-2">Đơn giá</th>
							<th class="border border-gray-400 px-4 py-2">Thành tiền</th>
						</tr>
					</thead>
					<tbody>${rows}</tbody>
				</table>
				<div class="text-right mt-4">
					<p class="text-lg"><strong>Tổng số lượng:</strong> ${totalQty} sản phẩm</p>
					<p class="text-xl font-bold text-red-600 mt-2">
						<strong>TỔNG TIỀN:</strong> ${totalAmount.toLocaleString("vi-VN")} VNĐ
					</p>
					<p class="text-sm text-gray-600 mt-1">(Bằng chữ: ${numberToWords(totalAmount)})</p>
				</div>
			</div>
			</body>
			</html>
			`;

				// Nếu đã có iframe cũ thì xóa đi
				const oldFrame = document.getElementById("printFrameDynamic");
				if (oldFrame) oldFrame.remove();

				// Tạo iframe mới
				const iframe = document.createElement("iframe");
				iframe.id = "printFrameDynamic";
				iframe.style.position = "absolute";
				iframe.style.width = "0";
				iframe.style.height = "0";
				iframe.style.border = "0";
				document.body.appendChild(iframe);

				const doc = iframe.contentDocument || iframe.contentWindow.document;
				doc.open();
				doc.write(htmlContent);
				doc.close();

				// Chờ load xong rồi in
				iframe.onload = function() {
					iframe.contentWindow.focus();
					iframe.contentWindow.print();
				};

				// Xóa iframe sau khi in xong
				iframe.contentWindow.onafterprint = () => {
					iframe.remove();
				};
 
			},

	  		uncheckselect: function(){
	  			this.selected = [];
	  		},
	  		confirmRemove: function(){
	  			this.dialog_delelte = true;
	  		},
	  	 	changeViewMode: function(){
	  	 		if(this.type_list == 0){
	  	 			this.headers = JSON.parse(JSON.stringify(this.headers_form));
	  	 		}else{
	  	 			this.headers = JSON.parse(JSON.stringify(this.headers_product));
	  	 		}
	  	 		this.drawTable();
	  	 	},
	  		editItem(event,{item,headers}){
	  			var self = this;
	  			if(this.type_list == 1){
	  				let id = item.purchase_id;
	  				self.isLoading = true;
	  				this.axios.post('/admin/inventory/getinfo',{id: id})
	                .then(function(response){
	                	item = response.data;
	                	let dtitem =JSON.parse(JSON.stringify(item));
			  			self.$refs.form_inventory.setData(dtitem);
				  		self.$refs.form_inventory.show();
	                });
	  			}else{


		  			let dtitem =JSON.parse(JSON.stringify(item));
		  			this.$refs.form_inventory.setData(dtitem);
			  		this.$refs.form_inventory.show();
	  			}
	  		},
		  	showFormEdit(){
		  		this.$refs.form_inventory.setData();
		  		this.$refs.form_inventory.show();
		  	},
		  	removeSelected:function(){
	  			var self = this;
	  			this.dialog_delelte = false;
	  			this.reason = '';
	  			var selected_id_delete = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			this.axios.post('/admin/inventory/removemany',{deleted_ids: selected_id_delete})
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

	  			this.axios.post('/admin/inventory/updateattribute',{id: item.id,status: item.status,type: this.type_list})
                .then(function(response){
                	self.isLoading = false;
                	self.$toastr.s(
                                'Cập nhật thành công'

                    );
                    self.drawTable();
                });

		  	},
		  	cancel() {
		      this.request.cancel();
		      this.clearOldRequest();
		    },
		    clearOldRequest() {
		      this.request = null;
		    },
		  	loadData () {
		        this.loading = true
		        var self = this;
		        if(this.request){
	        		this.cancel();
	        	}
	        	const axiosSource = this.axios.CancelToken.source();
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options
		          	var filter_apply = this.filters;
		          	this.options['search'] = this.search;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['type_list'] = this.type_list;
		          	this.request = { cancel: axiosSource.cancel, msg: "Loading..." };
		          	this.axios.post('/admin/inventory/list', this.options,{
					     cancelToken: axiosSource.token
					 })
                    .then(function(response){
                        self.loading = false
                        self.clearOldRequest();
                        let items = response.data.items;
                        let total = response.data.total;

			            resolve({
			              items,
			              total,
			            }) 
			            if(self.type_list == 0){
			            	self.total_base_price =  _.reduce(items, function (mm, item) {
                       		let dt_item = JSON.parse(item.data_item);
	                       		return mm + _.reduce(dt_item,function(mx,it){
	                       			return mx + (parseInt(it.qty*it.price) || 0) ;
	                       		},0);
	                       	 
	                        }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
	                        self.total_price = _.reduce(items, function (mm, item) {

	                            let dt_item = JSON.parse(item.data_item);
	                       		return mm + _.reduce(dt_item,function(mx,it){
	                       			return mx + (parseInt(it.qty*it.price) || 0) + (parseInt(it.shipping_fee) || 0);
	                       		},0);
	                        }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';



	                        self.total_qty = _.reduce(items, function (mm, item) {

	                           let dt_item = JSON.parse(item.data_item);
	                       		return mm + _.reduce(dt_item,function(mx,it){
	                       			return mx + (parseInt(it.qty) || 0);
	                       		},0);
	                        }, 0);
	                        self.total_ship_price = _.reduce(items, function (mm, item) {

		                            let dt_item = JSON.parse(item.data_item);
		                       		return mm + _.reduce(dt_item,function(mx,it){
		                       			return mx + (parseInt(it.shipping_fee) || 0);
		                       		},0);
		                        }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
			            }else{
			            	self.total_base_price =  _.reduce(items, function (mm, item) {
	                       		 
	                       			return mm + (parseInt(item.qty*item.price) || 0) ;
	                       	 
	                       	 
	                        }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
	                        self.total_price = _.reduce(items, function (mm, item) {

	                            
                       			return mm + (parseInt(item.qty*item.price) || 0) + (parseInt(item.shipping_fee) || 0);
	                       	 
	                        }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';



	                        self.total_qty = _.reduce(items, function (mm, item) {

	                            
	                       			return mm + (parseInt(item.qty) || 0);
	                       	 
	                        }, 0);
	                        self.total_ship_price = _.reduce(items, function (mm, item) {

		                           
		                       			return mm + (parseInt(item.shipping_fee) || 0);
		                       		 
		                        }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
			            }
			            
                    }).catch(error => {
	                   if (self.axios.isCancel(error)) {
				      	}else{
				      		self.$toastr.w(
                                    'Xảy ra lỗi  load lại page'
                                );
	                   		self.loading = false;
				      	}

	                });

		        })
	      	},

	  	},
	  	components:{
		  	Loading,
		  	'form-inventory': Form
	  	},
	  	created: function(){
	  		var self = this;
	  		$('body').on('drawTable',function(){
	  			self.drawTable();
	  		});
	  	}

	}
 </script>
