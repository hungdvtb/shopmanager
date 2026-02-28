<template>
	<v-container>
		<loading :active.sync="isLoading"
                    :is-full-page="fullPage"></loading>
        <form-inventory ref="form_inventory"></form-inventory>
        <deletelist ref="deletelist"></deletelist>
		<div class="card card-primary">
			<v-dialog v-model="import_dialog"   max-width="500">
		    	<v-card>
			        <v-card-title class="headline">Import đơn hàng</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>
			        	<v-select
			         		v-model="type_import_order"
			         		:items="type_import_order_option"

			         	></v-select>
                        <v-file-input   dense show-size label="File import" v-model="file_import" accept=".xls,.xlsx,.csv" ></v-file-input>

			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="import_dialog = false">Đóng</v-btn>
			          <v-btn color="primary darken-1" text @click="importdata()">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
		    <v-dialog v-model="update_price_dialog"   max-width="700">
		    	<v-card>
			        <v-card-title class="headline">Cập nhật giá nhập</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>
			        	 <v-row v-show="change_price_option.step == 1"
						    justify="space-around"
						    align="center"
						  >
						    <v-date-picker
						      v-model="change_price_option.start_date"
						      flat
						    ></v-date-picker>

						    <v-date-picker
						      v-model="change_price_option.end_date"
						      elevation="5"
						    ></v-date-picker>
						  </v-row>
						  <v-row v-show="change_price_option.step == 2"
						    justify="space-around"
						    align="center"
						  >
						     <v-simple-table fixed-header v-show="change_price_option.data_price.length"
						      height="400px">
								    <template v-slot:default>
								      	<thead>
									        <tr>
									          	<th class="text-left">STT</th>
									          	<th class="text-left">Sản phẩm  </th>
									          	<th class="text-left">Giá nhập</th>
									        </tr>
								      	</thead>
								      	<tbody>

									        <tr v-for="(item,key) in change_price_option.data_price" :key="key">
										          	<td>{{ key+1 }}</td>
										          	<td>{{ item.sku }}</td>
										          	<td><input v-model="item.product_base_price"  type="number"></td>
									        </tr>
								      	</tbody>
								    </template>
							  	</v-simple-table>
							  	<p v-show="!change_price_option.data_price.length">Không có đơn</p>
						  </v-row>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="update_price_dialog = false">Đóng</v-btn>
			          <v-btn color="primary darken-1" text  v-show="change_price_option.step == 2" @click="change_price_option.step = 1">Quay lại</v-btn>
			          <v-btn color="primary darken-1" text :disabled="!change_price_option.start_date || !change_price_option.end_date "  v-show="change_price_option.step == 1" @click="loadListItemChangePrice()">Tiếp</v-btn>
			          <v-btn color="primary darken-1" v-show="change_price_option.step == 2" text @click="changePrice()">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
		    <v-dialog v-model="import_result_dialog" persistent   max-width="500">
		    	<v-card>
			        <v-card-title class="headline">Kết quả tải lên</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>{{import_result.message}}</v-card-text>
			       	<v-card-text>
			       		<v-simple-table fixed-header v-show="import_result.items.length"
				      height="400px">
						    <template v-slot:default>
						      	<thead>
							        <tr>
							          	<th class="text-left">STT</th>
							          	<th class="text-left">Mã đơn</th>
							          	<th class="text-left">Thông báo</th>
							        </tr>
						      	</thead>
						      	<tbody>

							        <tr v-for="(item,key) in import_result.items" :key="key">
								          	<td>{{ key+1 }}</td>
								          	<td>{{ item.order_code }}</td>
								          	<td>{{ item.message }}</td>
							        </tr>
						      	</tbody>
						    </template>
					  	</v-simple-table>
			       	</v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			           <export-excel  v-show="import_result.items.length"
						    :data = "import_result.items"
						    name="kết quả.xls"
						    :field="{'Mã đơn hàng': 'order_code','Thông báo': 'message'}"
						    >

						    <v-btn color="primary darken-1" text >Xuất kết quả</v-btn>
						</export-excel>
			          <v-btn color="primary darken-1" text @click="import_result_dialog = false">Đóng</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
	 		<v-dialog v-model="dialog" :fullscreen="zoomfull"  max-width="800px">
		       	<v-img v-if="image_zoom"   :src="image_zoom" ></v-img>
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
		    <v-dialog v-model="change_status_dialog"   max-width="290">
			      <v-card>
			        <v-card-title class="headline">Chọn trạng thái</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>
			         	<v-select
			         		v-model="status_change"
			         		:items="order_status_options"

			         	></v-select>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="change_status_dialog = false">Huỷ</v-btn>
			          <v-btn color="primary darken-1" :disabled="!status_change" text @click="changSattusConfirm()">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>

		     <v-dialog v-model="update_attribute_dialog"   max-width="800">
			      <v-card>
			        <v-card-title class="headline">Cập nhật thuộc tính hàng loạt</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>
			         	<v-select
			         		v-model="attribute_change"
			         		:items="attribute_change_list"
			         		item-text="attribute_label"
			         		return-object 
			         	></v-select>

			        </v-card-text>
			        <v-card-text v-if="attribute_change">
				        <v-text-field outlined
	                         v-if="attribute_change.attribute_type == 'text' || attribute_change.attribute_type == 'date'"
	                        v-model="attribute_change_value"
	                        dense 
	                        :type="attribute_change.attribute_type"
	                      ></v-text-field>
	                    <v-text-field outlined
	                         v-if="attribute_change.attribute_type == 'link'" 
	                       v-model="attribute_change_value"
	                        dense 
	                      ></v-text-field>
	                    <v-textarea outlined
	                       v-if="attribute_change.attribute_type == 'textarea'"
	                       v-model="attribute_change_value"
	                        dense 
	                        :type="attribute_change.attribute_type"
	                         rows="4"
	                    ></v-textarea>

	                    <v-switch
	                    outlined
	                     v-if="attribute_change.attribute_type == 'boolean'"
	                     v-model="attribute_change_value"
	                      :label="attribute_change.attribute_label"
	                    ></v-switch>
	                      <v-autocomplete outlined
	                        v-if="attribute_change.attribute_type == 'select' || attribute_change.attribute_type == 'multiselect'" 
	                      v-model="attribute_change_value"
	                       :items="attribute_change.options"
	                         dense
	                        chips
	                        small-chips 
	                        :multiple="attribute_change.attribute_type == 'multiselect'"
	                         
	                      ></v-autocomplete> 
                  	</v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="update_attribute_dialog = false">Huỷ</v-btn>
			          <v-btn color="primary darken-1"  text @click="changAttributeConfirm()">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>

		    <v-dialog v-model="quick_send_tracking_dialog"   max-width="590">
			      <v-card>
			        <v-card-title class="headline">Chuyển vận đơn</v-card-title>
			        <v-divider></v-divider>
			        <v-card-text>
			         	<v-text-field v-model="item_send_tracking.order_code" outlined label="Mã đơn hàng" :disabled="true"/>
			         	<v-text-field v-model="item_send_tracking.tracking_number" outlined label="Mã vận đơn"  />
			         	<v-select
						        :items="list_trans"
						        item-text="trans_name"
						        item-value="id" outlined
						        v-model="item_send_tracking.trans_id"
						     	dense
						        clearable
						        label="Chọn tài khoản"
					      	></v-select>
			         	<v-text-field outlined v-model="item_send_tracking.pick_money" label="COD" />
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="quick_send_tracking_dialog = false">Huỷ</v-btn>
			          <v-btn color="primary darken-1" :disabled="!item_send_tracking.tracking_number !=''" text @click="settracking()">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
		    <v-dialog v-model="result_traking_dialog" persistent   max-width="800">
		    	<v-card>
			        <v-card-title class="headline">Kết quả gửi đơn {{result_tracking.length + '/' + total_send}}</v-card-title>
			        <v-card-text>
			        	<v-simple-table fixed-header
				      height="400px">
						    <template v-slot:default>
						      	<thead>
							        <tr>
							          	<th class="text-left">Mã đơn</th>
							          	<th class="text-left">Trạng thái</th>
							          	<th class="text-left">Tin nhắn</th>
							        </tr>
						      	</thead>
						      	<tbody>
							        <tr v-for="(item,key) in result_tracking" :key="key">
								          	<td>{{ item.order_code }}</td>
								          	<td> <span  v-show="item.status == 'pending'">Đang đẩy đơn</span> <v-chip v-show="item.status != 'pending'"
											      class="ma-2"
											      :color="item.error ? 'red' : 'primary' "
											      text-color="white"
											    >
											      	{{ item.error ? 'Lỗi' : 'Thành công'}}
											    </v-chip></td>
								          	<td>
								          		{{item.message}}
									      	</td>

							        </tr>
						      	</tbody>
						    </template>
					  	</v-simple-table>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="createinventoryform()">Tạo phiếu xuất</v-btn>
			          <v-btn color="primary darken-1" text @click="result_traking_dialog = false;drawTable()">Đóng</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
		    <v-dialog v-model="create_shipment_dialog"   max-width="800">

			      <v-card>
			        <v-card-title class="headline">GỬI VẬN ĐƠN</v-card-title>
			        <v-card-text>
			        	<v-form  ref="form_tracking"  v-model="valid_traking" lazy-validation>
				        	<v-select
						        :items="list_trans"
						        item-text="trans_name"
						        item-value="id" outlined
						        v-model="data_tracking.trans_id"
						        :rules="rules"
						        clearable
						        @change="inittrackingoption()"
						        label="Chọn tài khoản"
					      	></v-select>
					      	<v-select
					        :items="list_warehouse"
					        item-text="name" outlined

					        :rules="rules"
					        v-model="data_tracking.warehouse"
					        return-object
					        label="Chọn kho hàng"
					      	></v-select>
					      	 <v-row justify="space-around" v-show="data_tracking.dvvc == 'ghtk'">
		                    <v-switch v-model="data_tracking.easy_break"   color="primary darken-1"  label="Hàng dễ vỡ"></v-switch>
		                    <v-switch v-model="data_tracking.pick_money"  color="primary darken-1"   label="Thu hộ tiền hàng"></v-switch>
		                    <v-switch v-model="data_tracking.free_ship"   color="primary darken-1"  label="Miễn phí ship"></v-switch>
		                    <v-switch v-model="data_tracking.pick_store"   color="primary darken-1"  label="Lấy hàng tại shop"></v-switch>
		                </v-row>
						<div v-show="data_tracking.dvvc == 'ghtk'">
							<v-select 
				            v-model="data_tracking.trans_time"
				            :items="setting_select.trans_time"
				              outlined
				            dense
				            label="Ca giao hàng"

			          	></v-select>
			          	<v-select
				            v-model="data_tracking.pick_time"
				            :items="setting_select.pick_time"
				           	dense outlined
				            label="Ca lấy hàng"

			          	></v-select>
			          	<v-select
				            v-model="data_tracking.trans_type"
				            :items="setting_select.trans_type"
				            dense outlined
				            label="Phương thức vận chuyển"

			          	></v-select>
			          	<v-textarea
				          	outlined
				          	v-model="data_tracking.note"
				          	label="Ghi chú"
				        ></v-textarea>
						</div>
	                 	
					    </v-form>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="create_shipment_dialog = false">Huỷ</v-btn>
			          <v-btn color="primary darken-1"  :disabled="!valid_traking" text @click="sendtracking()">Gửi đơn hàng</v-btn>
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
				      fixed-header
				      :height="'calc(100vh - ' + height_table + 'px)'"
				      @dblclick:row="dbclickEvent"
				      class="elevation-1"
				      :footer-props="{
					       itemsPerPageOptions: [
					       	 50,100,500,1000
					       ],
					       itemsPerPageText: 'Số kết quả hiển thị'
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


			      	</td>
			    </template>

      			<template v-slot:item.customer_phone="{ item }">
       				 <span :class="item.phone_duplicate ? (item.order_duplicate ? 'blue--text' : 'red--text') : '' ">{{item.customer_phone}}</span>
      			</template>
      			<template v-slot:item.order_status="{ item }">
       				 <v-chip
					      dense
					      :color="order_status_options_setting[item.order_status_key].color"
					      text-color="white"
					    >{{item.order_status}}</v-chip>
      			</template>
      			<template v-slot:item.order_items="{ item }">
       				 {{orderItems(item)}}
      			</template>
      			<template v-slot:item.form_purchase_id ="{ item }">
       				 <v-btn small dark v-if="item.form_purchase_id" color="primary" @click="viewPurchaseForm(item.form_purchase_id)">Xem</v-btn>
      			</template>
      			<template v-slot:item.order_grand_total="{ item }">
       				 {{item.order_grand_total ? item.order_grand_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
      			<template v-slot:item.order_sub_total="{ item }">
       				 {{item.order_sub_total ? item.order_sub_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
      			<template v-slot:item.order_discount="{ item }">
       				 {{item.order_discount ? item.order_discount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
      			<template v-slot:item.order_shipping="{ item }">
       				 {{item.order_shipping ? item.order_shipping.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
      			</template>
      			<template v-slot:item.trans_address="{ item }">
      				<span :class="coloraddress(item)">
       				 {{ (item.ward ?   item.ward : '') + ' ' + (item.district ?   item.district : '') + ' ' + (item.province ?   item.province : '')  }}
      				 </span>
      			</template>
      			<template v-slot:footer.page-text="{ pageStart, pageStop,itemsLength }">

      				<span>
			            Từ {{ pageStart }} đến {{ pageStop }} của {{itemsLength}} đơn hàng. Tổng tiền  hàng <span class="font-weight-bold">{{total_base_price}}</span>. Tổng doanh số <span class="font-weight-bold">{{total_sale_price}}</span>
			        </span>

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
								      <span>Import đơn hàng</span>
							    </v-tooltip>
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
							    <v-menu
							      	v-model="menu_column"
							      	:close-on-content-click="false"
							      	 min-width="600px"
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
									  						<draggable class="full-height" :list="headers" group="columnheader">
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
								      <span>Xoá đơn</span>
							    </v-tooltip>
							     <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="updateAttribute()" :disabled="!selected.length" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-google-cloud</v-icon>
										    </v-btn>
								      </template>
								      <span>Cập nhật thuộc tính hàng loạt</span>
							    </v-tooltip>
							    <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="removeshippment()" :disabled="!selected.length" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-briefcase-remove</v-icon>
										    </v-btn>
								      </template>
								      <span>Huỷ gửi vận chuyển</span>
							    </v-tooltip>
						     	<v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="createshipment()" :disabled="!selected.length" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-truck</v-icon>
										    </v-btn>
								      </template>
								      <span>Gửi đơn vận chuyển</span>
							    </v-tooltip>

							    <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="changeStatus()" :disabled="!selected.length" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-dip-switch</v-icon>
										    </v-btn>
								      </template>
								      <span>Chuyển trạng thái</span>
							    </v-tooltip>

							    <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length == 1" color="primary" @click="quicksendtracking()" :disabled="selected.length != 1" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-tow-truck</v-icon>
										    </v-btn>
								      </template>
								      <span>Chuyển vận đơn nhanh</span>
							    </v-tooltip>
							    <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length> 0" color="primary" @click="showFormInventory()" :disabled="!selected.length " v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-home-import-outline</v-icon>
										    </v-btn>
								      </template>
								      <span>Tạo phiếu xuất nhập hàng</span>
							    </v-tooltip>
							    <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab :dark="selected.length == 1" color="primary" @click="copyorder()" :disabled="selected.length != 1" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-content-copy</v-icon>
										    </v-btn>
								      </template>
								      <span>Sao chép đơn</span>
							    </v-tooltip>
							    <v-btn small  class="mx-2" fab  dark  color="primary" @click="drawTable()"  >
							      	<v-icon dark>mdi-reload</v-icon>
							    </v-btn>


								    <v-tooltip bottom>
									      <template v-slot:activator="{ on, attrs }">
									      	  <v-btn  class="border-radius-right-remove"    small  :dark="selected.length > 0" color="primary"   :disabled="!selected.length" v-bind="attrs"  fab
									          v-on="on">
									          <export-excel
								    :data = "selected"
								    :fields ="export_columns"

								    name="Đơn hàng.xls"
								    >
											      	<v-icon dark>mdi-download</v-icon>
											      </export-excel>
											    </v-btn>
									      </template>
									      <span>Xuất đơn excel</span>
								    </v-tooltip>
								<v-menu

							      	:close-on-content-click="false"
							      	 min-width="500"
							      	 max-height="500"
							      	offset-y>
									<template v-slot:activator="{ on, attrs }">
								        <v-btn
								          color="primary" small
								          class="border-radius-left-remove no-padding-left"
								          :dark="selected.length > 0" fab
								            :disabled="!selected.length"
								          v-bind="attrs"
								          v-on="on" >
								           	<v-icon dark>mdi-format-align-right</v-icon>
								        </v-btn>
								  	</template>
								  	<v-card light>
								  		<v-card-text>
									  		<v-row>
									  			<v-col cols="6">
									  				<draggable class="list-group list-group-column" :list="export_column_selected" group="exporthd">
										        		<div
												          class="list-group-item"
												          v-for="(element, index) in export_column_selected"
												          :key="element.value"
												        >
												          	<span>{{ element.text }}</span></span>
												        </div>
										      		</draggable>
									  			</v-col>
									  			<v-col cols="6">
									  				 <draggable class="list-group list-group-column column_not_use" :list="hide_header_export" group="exporthd">
										        		<div
												          class="list-group-item"
												          v-for="(element, index) in hide_header_export"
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
							    <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab  dark  color="primary" @click="showdeleteList()" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-delete-empty</v-icon>
										    </v-btn>
								      </template>
								      <span>Lịch sử xóa</span>
							    </v-tooltip>
							    <v-tooltip bottom>
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab  dark  color="primary" @click="showUpdatePrice()" v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-currency-usd</v-icon>
										    </v-btn>
								      </template>
								      <span>Cập nhật giá nhập</span>
							    </v-tooltip>

							</div>
							<v-spacer></v-spacer>
							<v-text-field
						        v-model="search"
						        append-icon="mdi-magnify"
						        label="Tìm kiếm nhanh(Mã đơn,Số ĐT,Sản phẩm,Tên khách hàng)"
						        single-line
						        hide-details
						      ></v-text-field>
						</v-card-title>
						<v-card-text>
							<v-chip v-show="selected.length > 0" close text-color="white"  @click:close="uncheckselect"
        color="teal">Đã chọn {{selected.length}}</span> đơn hàng.</v-chip>
							<v-chip v-for="(value,name) in filter_apply" :key="name" v-show="showFilter(value,name)" close @click:close="removeFilter(name)" >{{getFilterLabel(value,name)}}</v-chip>
						</v-card-text>
				    </template>
			    </v-data-table>
			</v-card>
		</div>
	</v-container>
</template>
<script>
	import Loading from 'vue-loading-overlay';
    import 'vue-loading-overlay/dist/vue-loading.css';
 	import draggable from "vuedraggable";
 	import FormOrder from './FormOrderNew.vue';
 	import deletelist from './DeleteList.vue';
 	import FormInventory from '../../inventory/Form.vue';
 	import {_} from 'vue-underscore';
	export default {
	    data() {
		    return {
		    	isLoading:false,
		    	attributes_filter_with_key: window.account_setting.order_attributes_filter_with_key,
		    	attributes_filter: window.account_setting.order_attributes_filter,
		    	filter_default : [],
		    	import_result: {
		    		message: '',
		    		items:[]
		    	},
		    	
		    	export_columns_available:[],
		    	export_column_selected: [],
		    	hide_import_column: [],
		    	hide_header_export:[],
		    	fail_data:[],
		    	update_attribute_dialog: false,
		    	export_columns: {},
		    	total_base_price: 0,
		    	total_sale_price: 0,
		    	import_result_dialog: false,
		    	import_dialog: false,
		    	file_import: null,
		    	type_import_order: 'default',
		    	type_import_order_option: [
		    		{value: 'default',text: 'Mặc định'},
		    		{value: 'shopee',text: 'Shopee'},
		    		{value: 'status',text: 'Cập nhật trạng thái'}
		    	],
		    	order_status_options: window.account_setting.order_status_options,
		    	order_status_options_setting: window.account_setting.order_status_options_setting,
		    	list_trans: window.account_setting.list_trans,
		    	list_warehouse: window.account_setting.list_warehouse,
		    	create_shipment_dialog: false,
		    	status_change: '',
		    	change_status_dialog: false,
		    	attribute_change: null,
		    	attribute_change_code: '',
		    	attribute_change_value: null,
		    	attribute_change_list: [],
		    	result_tracking: [],
		    	height_table: 210,
		    	result_traking_dialog: false,
		    	setting_select:{
               		trans_type:[
               			{value: 'fly',text:'Đường bay'},
               			{value: 'road',text:'Đường bộ'}
               		],
               		trans_time:[
               			{value: '0',text:'Mặc định'},
               			{value: '1',text:'Sáng'},
               			{value: '2',text:'Chiều'},
               			{value: '3',text:'Tối'},
               		],
               		pick_time:[
               			{value: '0',text:'Mặc định'},
               			{value: '1',text:'Sáng'},
               			{value: '2',text:'Chiều'},
               			{value: '3',text:'Tối'},
               		]
               	},
		    	fullPage: true,
		    	data_tracking:{
		    		trans_id: null,
		    		warehouse: null,
               		pick_money: true,
               		free_ship: true,
               		easy_break: true,
               		api_token: null,
               		pick_store: true,
               		trans_time: '0',
               		pick_time: '0',
               		trans_type: 'fly',
               		note: '',
               		dvvc:''

		    	},
		    	singleExpand:true,
		    	expanded:[],
		    	dialog_delelte: false,
		    	rules: [
                  	v => !!v || 'Trường bắt buộc'
                ],
                valid_traking: true,
		    	reason: '',
		    	filter_text:['text','textarea','link'],
		    	totalDesserts: 0,
		    	hide_column: [],
		    	image_zoom: '',
		    	zoomfull: false,
		    	dialog: false,
		    	result_complete: 0,
		    	total_send: 0,
		        desserts: [],
		        search: '',
		        sortBy: 'order_date',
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
		        update_price_dialog: false,
		        change_price_option:{
		    		start_date: null,
		    		end_date: null,
		    		step: 1,
		    		data_price: []
		    	},
		        headers: [

		        ],
		        quick_send_tracking_dialog: false,
		        item_send_tracking: {
		        	'id': null,
		        	'order_code': '',
	  				'tracking_number': '',
	  				'pick_money':'',
	  				'trans_id': ''
		        }
		    }
	  	},
	  	watch: {
	  		attribute_change: function(newvalue){
	  			this.attribute_change_value = null;
	  		},
	  		export_column_selected: function(newValue){
	  			this.export_columns = {};
	  			var savecookie = [];
	  			var self =  this;
	  			 _.each(newValue,function(col){
	  				self.export_columns[col.text] = col.value
	  				savecookie.push(col.value);
	  			});
	  			 localStorage[window.account_setting.account_id+'export_columns'] = JSON.stringify(savecookie);

	  		},
	  		headers: function(newValue){
	  			let savecookie = [];

	  			$.each(newValue,function(i,h){
	  				savecookie.push(h.value);
	  			})
	  			localStorage[window.account_setting.account_id+'user_header_cookie_order'] = JSON.stringify(savecookie);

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
	  				},1000);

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
	      	// this.loadData()
	       //  .then(data => {
	       //    this.desserts = data.items
	       //    this.totalDesserts = data.total
	       //  })
	    },
	  	methods: {
	  		selectedAttribute: function(){
	  			 
	  			this.attribute_change_value = null;

	  		},
	  		updateAttribute: function(){
	  			this.update_attribute_dialog = true;
	  			this.attribute_change= null;
	  			this.attribute_change_value = null;
	  		},
	  		coloraddress: function(item){
	  			return item.district && item.province && item.ward ? 'secondary--text' : '';
	  		},
	  		createinventoryform: function(){
	  			var result_tracking = _.map(this.result_tracking,function(slt){
	  				if(slt.error == false){
	  					return slt.order_code;
	  				}
	  			});

	  			var selected_orders = _.filter(this.selected,function(slt){
	  				return result_tracking.includes(slt.order_code);
	  			});
	  			this.showFormInventory(selected_orders);

	  		},
	  		uncheckselect: function(){
	  			this.selected = [];
	  		},
	  		copyorder: function(){
	  			var item = this.selected[0];
	  			item = JSON.parse(JSON.stringify(item));
	  			item.id = null;
	  			this.editItem(item);
	  		},
	  		settracking:function(){
	  			var self = this;


	  			this.axios.post('/admin/order/settracking',{item_data: this.item_send_tracking})
                    .then(function(response){
                    	self.$toastr.s(
                                    'Cài đặt  vận đơn thành công'

                        );
                        self.quick_send_tracking_dialog = false;
                        self.drawTable();
                    });
	  		},
	  		changePrice:function(){
	  			var self = this;
	  			self.axios.post('/admin/order/updatepriceorderitem',{data: self.change_price_option})
                .then(function(response){
                	self.change_price_option = {
		    		start_date: null,
		    		end_date: null,
		    		step: 1,
		    		data_price: []
		    	};
            	self.update_price_dialog  = false;
               	self.isLoading = false; 
                }).catch(error => {

                    self.$toastr.w(
                         error.response.data.message

                );
                   	self.isLoading = false;
                });
	  		},
	  		loadListItemChangePrice: function(){
	  			var self = this; 
                this.isLoading = true;

                self.axios.post('/admin/order/listitemupdate',{data: self.change_price_option})
                .then(function(response){
                	self.change_price_option.data_price = response.data;
                	self.change_price_option.step = 2; 
                   	self.isLoading = false; 
                }).catch(error => {

                    self.$toastr.w(
                         error.response.data.message

                );
                   	self.isLoading = false;
                });
	  		},
	  		quicksendtracking: function(){

	  			var item = this.selected[0];
	  			item = JSON.parse(JSON.stringify(item));
	  			this.item_send_tracking = {
	  				'id': item.id,
	  				'order_code': item.order_code,
	  				'tracking_number': '',
	  				'pick_money': item.order_grand_total,
	  				'trans_id': null

	  			};
	  			this.quick_send_tracking_dialog = true;
	  		},
	  		showdeleteList: function(){
	  			this.$refs.deletelist.show();
	  		},
	  		showUpdatePrice: function(){
	  			this.update_price_dialog = true;
	  		},
	  		showFormInventory(orders){
	  			 var today = new Date();
                var dd = String(today.getDate()).padStart(2, '0');
                var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
                var yyyy = today.getFullYear();

                today = yyyy+'-'+mm+'-'+dd;
	  			var data_form= {
                    id: null,
                    warehouse: null,
                    shipping_fee: 0,
                    qty_total_success: 0,
                    grand_total_success: 0,
                    grand_total: 0,
                    qty_total: 0,
                    note:'',
                    type: null,
                    status: 1,
                    created_date:  today
                };
                if(orders){
                	data_form.type = 2;
                }
	  			var item_selected = {};
	  			var note_selected = [];
	  			var order_ids = [];
	  			var selected = this.selected;
	  			if(orders){
	  				selected = orders;
	  			}
	  			_.each(JSON.parse(JSON.stringify(selected)),function(slt){
	  				note_selected.push(slt.order_code);
	  				order_ids.push(slt.id);
	  				var order_item_data =  JSON.parse(slt.order_item_data);
	  				_.each(order_item_data,function(order_item){
	  					if(typeof  item_selected[order_item.sku] == 'undefined'){
	  						item_selected[order_item.sku] = {
	                            id: '',
	                            purchase_id: '',
	                            sku: order_item.sku,
	                            parent_sku: order_item.parent_sku,
	                            price: order_item.base_price,
	                            qty: order_item.qty,
	                            qty_success: 0,
	                            name: order_item.name,
	                            sub_total: 0,
	                            shipping_fee: 0,
	                            status: 1,
	                            item_note: ''

	                        };
                    		item_selected[order_item.sku].sub_total = item_selected[order_item.sku].qty * item_selected[order_item.sku].price;
	  					}else{
	  						item_selected[order_item.sku].qty -= -order_item.qty;
	  					}
	  				});

	  			});
	  			data_form.data_item = JSON.stringify(_.map(item_selected,function(it){return  it}));
	  		 	data_form.note = note_selected.join(',');
	  		 	data_form.order_ids = order_ids;
		  		this.$refs.form_inventory.setData(data_form);
		  		this.$refs.form_inventory.show();
		  	},
	  		importdata:function(){
	  			var self = this;
	  			var data_import = this.file_import;
	  			if(!data_import){
	  				return false;
	  			}
	  			var data = new FormData();
	  			data.append('file',data_import);
	  			data.append('type',self.type_import_order);
                this.isLoading = true;

                self.axios.post('/admin/order/importdata',data,{headers: {
                    'Content-Type': 'multipart/form-data'
                }})
                .then(function(response){
                	self.import_result_dialog =true;
                	self.import_result = response.data.result;
            	  	self.drawTable();
            	  	self.import_dialog = false;
            	  	self.file_import = null;
                   	self.isLoading = false;
                   	self.fail_data =  response.data.all_item_missing;
                }).catch(error => {

                    self.$toastr.w(
                         error.response.data.message

                );
                   	self.isLoading = false;
                });
	  		},
	  		changAttributeConfirm: function(){
	  			var self = this;

	  			var selected_ids = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			console.log(this.attribute_change_value);
	  			this.axios.post('/admin/order/changeattribute',{ids: selected_ids,attribute_change: this.attribute_change.attribute_code, value: this.attribute_change_value})
                    .then(function(response){
                	self.$toastr.s(
                                'Cập nhật thông tin thành công'

                    );
                    self.update_attribute_dialog = false;
                    self.drawTable();
                });
	  		},
	  		changSattusConfirm: function(){
	  			var self = this;

	  			var selected_ids = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			this.axios.post('/admin/order/changestatus',{status: this.status_change, ids: selected_ids})
                    .then(function(response){
                    	self.$toastr.s(
                                    'Chuyển trạng thái thành công'

                        );
                        self.change_status_dialog = false;
                        self.drawTable();
                    });
	  		},
	  		changeStatus: function(){
	  			this.change_status_dialog = true;
	  		},
	  		 sendtracking: async  function(){
  				var self = this;
              	this.$refs.form_tracking.validate();
                var self = this;
                setTimeout(async function(){
                    if(self.valid_traking == false){
                        return false;
                    }
					var slt = JSON.parse(JSON.stringify(self.selected));
					const { sortBy, sortDesc, page, itemsPerPage } = self.options
					const currentSort = sortBy[0];
					const isDesc = sortDesc[0];
					if(isDesc){
						slt = _.sortBy(slt,currentSort).reverse();

					}else{
						slt = _.sortBy(slt,currentSort); 
					}
					console.log(slt)
                   	var selected_orders = _.map(slt,function(slt){
	  				 	var dt_order = {
	  				 		products: [],
	  				 		order: {},

	  				 	};
		  				var order_items = JSON.parse(slt.order_item_data);

		  				_.each(order_items,function(it){ 
			  				dt_order.products.push({
			  					name: '('+ it.qty + ')'+ it.name,
			  					weight:it.weight > 9 ?  parseInt(it.weight)/1000 : 0.01,
			  					quantity: it.qty,
                                product_code: it.id
			  				});
			  				total_weight += parseInt(it.weight)
			  			});

			  			var total_weight = _.reduce(dt_order.product, function (mm, order_item) {

	                            return mm + (parseInt(order_item.weight) || 0);
	                         }, 0);
			  			total_weight = total_weight == 0 ? 0.1 : total_weight;
		  				var dt_warehouse = self.data_tracking.warehouse;
		  				var dt_trans = self.data_tracking;
			  			dt_order.order = {
			  				id: slt.order_code,
			  				pick_name: dt_warehouse.name,
			  				pick_address: dt_warehouse.address,
			  				pick_province: dt_warehouse.province,
			  				pick_district: dt_warehouse.district,
			  				pick_ward: dt_warehouse.ward,
			  				pick_tel: dt_warehouse.phone,
			  				tel: slt.customer_phone,
			  				name: slt.customer_name,
			  				address: slt.customer_address,
			  				province: slt.province,
			  				district: slt.district,
			  				ward: slt.ward,
			  				hamlet: 'Khác',
                            street: slt.customer_address,
                            email: 'test@gmail.com',
                            value: slt.order_grand_total,
			  				//total_weight: total_weight,
			  				is_freeship: dt_trans.free_ship ? 1 : 0,
			  				pick_money: slt.order_grand_total,
			  				note: dt_trans.note,
			  				transport: dt_trans.trans_type,
			  				tags: [dt_trans.easy_break ? 1: null]
			  			}; 
			  			return dt_order;
		  			});

					self.result_tracking = [];
			 		self.create_shipment_dialog = false;
			 		self.result_traking_dialog = true;
			 		self.total_send  = selected_orders.length;
					console.log(selected_orders);
                    
					for (const order of selected_orders) {
                   	 	var order_code = order.order.id;

 						var data_post = {
	                    	order_data : order,
	                    	tracking_option: self.data_tracking
	                    };
	                  	await self.axios.post('/admin/order/sendtracking',data_post)
	                      	.then(function(response){
		                        var or_c = response.data.order_code;

	                        	self.result_tracking.push(response.data);
	                      	}); 
                   	}


                },100);
	  		},
	  		inittrackingoption: function(){
	  			let tracking_selected = this.data_tracking.trans_id;
	  			if(tracking_selected){
	  				let tracking = _.find(JSON.parse(JSON.stringify(this.list_trans)),function(tr){
	  					return tr.id == tracking_selected;
	  				});
					  let data_tracking = JSON.parse(JSON.stringify(tracking.connect_setting));

					if(tracking.trans_type == 'spx'){
						this.data_tracking.dvvc =  tracking.trans_type
						this.data_tracking = {...this.data_tracking,...data_tracking}
					}else{ 
						this.data_tracking.pick_money = data_tracking.pick_money
						this.data_tracking.free_ship= data_tracking.free_ship
						this.data_tracking.api_token = data_tracking.api_token
						this.data_tracking.pick_store= data_tracking.pick_store
						this.data_tracking.trans_time= data_tracking.trans_time
						this.data_tracking.pick_time= data_tracking.pick_time
						this.data_tracking.trans_type= data_tracking.trans_type
						this.data_tracking.note= data_tracking.note
						this.data_tracking.dvvc =  tracking.trans_type
					}
	  				

	  			}
	  		},
	  		removeshippment: function(){



	  			var self = this;
	  			var selected_ids = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			var checking = _.filter(this.desserts,function(slt){
	  				return selected_ids.includes(slt.id) && (slt.is_send_tracking == 0)
	  			});
	  			if(checking.length){
	  				_.each(checking,function(ck){
	  					self.$toastr.w(
                            'Đơn hàng: ' + ck.order_code + ' chưa được gửi vận chuyển'

                        );
	  				});
	  				return false;
	  			}else{
	  				if(confirm('Xác nhận huỷ gửi vận chuyển')){
		  				self.axios.post('/admin/order/removeshippment',{ids:  selected_ids})
	                      	.then(function(response){
		                       	self.$toastr.s(
		                            'Huỷ vận chuyển thành công'

		                        );
		                        self.drawTable();

	                      });
                    }
	  			}


	  		},
	  		createshipment: function(){
	  			var self = this;
	  			var selected_id_delete = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			var checking = _.filter(this.desserts,function(slt){
	  				return selected_id_delete.includes(slt.id) && (slt.district == null || slt.ward == null || slt.province == null )
	  			});
	  			if(checking.length){
	  				_.each(checking,function(ck){
	  					self.$toastr.w(
                            'Đơn hàng: ' + ck.order_code + ' chưa chọn quận/huyện phường/xã'

                        );
	  				});

	  				return false;
	  			}
	  			var checking = _.filter(this.desserts,function(slt){
	  				return selected_id_delete.includes(slt.id) && (slt.is_send_tracking == 1 )
	  			});
	  			if(checking.length){
	  				_.each(checking,function(ck){
	  					self.$toastr.w(
                            'Đơn hàng: ' + ck.order_code + ' đã được gửi vận chuyển'

                        );
	  				});
	  				return false;
	  			}

	  			this.create_shipment_dialog = true;
	  		},
	  		removeSelected:function(){
	  			var self = this;
	  			this.dialog_delelte = false;
	  			this.reason = '';
	  			var selected_id_delete = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			this.axios.post('/admin/order/removemany',{deleted_ids: selected_id_delete})
                    .then(function(response){
                    	self.$toastr.s(
                                    'Xoá thành công'

                        );
                        self.selected =[];
                        self.drawTable();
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
	  		confirmRemove: function(){
	  			this.dialog_delelte = true;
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
	  				this.axios.delete('/admin/order/remove/'+id)
                    .then(function(response){
                    	self.$toastr.s(
                                    'Xoá thành công'

                        );

                        self.drawTable();
                    });
	  			}

	  		},
	  		dbclickEvent(event,{item}){

	  			 this.editItem(item);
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
		  	viewPurchaseForm: function(id){
		  	  	var self = this;
  				self.isLoading = true;
  				this.axios.post('/admin/inventory/getinfo',{id: id})
                .then(function(response){
                	var item = response.data;
                	let dtitem =JSON.parse(JSON.stringify(item));
		  			self.$refs.form_inventory.setData(dtitem);
			  		self.$refs.form_inventory.show();
			  		self.isLoading = false;
                });
	  			 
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
		  	loadData () {
		        this.loading = true
		        var self = this;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options
		          	var filter_apply = this.filter_apply;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['search'] = this.search;

		          	localStorage[window.account_setting.account_id+'filter_save_cookie_order'] = JSON.stringify(this.options);
		          	this.axios.post('/admin/order/list', this.options )
                    .then(function(response){
                        self.loading = false
                        let items = response.data.items;
                        let total = response.data.total;
                        self.convertDataAttribute(items);
                        var items_with_key = {};
                      	_.each(items,function(item){
                       		item.customer_phone =   '0' + item.customer_phone  ;
                       		var order_item_data = JSON.parse(item.order_item_data);
                       		item.qty_total =  _.reduce(order_item_data, function (mm, order_item) {

	                            return mm + (parseInt(order_item.qty) || 0);
	                         }, 0);
                       		item.weight_total =  _.reduce(order_item_data, function (mm, order_item) {

	                            return mm + (parseInt(order_item.weight) || 0) * (parseInt(order_item.qty) || 0);
	                         }, 0);
                       		items_with_key[item.id] = item;
                       	});


                       	self.total_base_price =  _.reduce(items, function (memo, item) {
                       		return memo + (parseInt(item.order_sub_total) || 0);
                       		// var order_item_data = JSON.parse(item.order_item_data);

                         //    return memo + _.reduce(order_item_data, function (mm, order_item) {

	                        //     return mm + (parseInt(order_item.base_price)* parseInt(order_item.qty) || 0);
	                        // }, 0);
                        }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
                        self.total_sale_price = _.reduce(items, function (mm, item) {

	                            return mm + (parseInt(item.order_grand_total) || 0);
	                        }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';

                    	_.each(self.selected,function(itslt,key){
                       		if(typeof items_with_key[itslt.id] != 'undefined'){

                       			self.selected[key] = items_with_key[itslt.id]
                       		}
                       	});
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
	      			let r_item = JSON.parse(JSON.stringify(item));
      				item.order_status_key = r_item.order_status;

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
		  	'form-order': FormOrder,
		  	'loading': Loading,
		  	'deletelist': deletelist,
		  	'form-inventory': FormInventory
	  	},
	  	created: function(){
	  		var self = this;

	  		this.attribute_change_list =window.account_setting.order_attributes;

	  		this.filter_apply = JSON.parse(JSON.stringify(window.account_setting.order_filter_default));
	  		this.filter_default = JSON.parse(JSON.stringify(window.account_setting.order_filter_default));
	  		this.headers = JSON.parse(JSON.stringify(window.account_setting.order_header_default));
 			this.export_column_selected = JSON.parse(JSON.stringify(window.account_setting.order_header_default));
 			var filter_cookie =  localStorage[window.account_setting.account_id+'filter_save_cookie_order']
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

 			let export_columns_save = localStorage[window.account_setting.account_id+'export_columns']
		   	if(export_columns_save != null || export_columns_save == '[]' ){
	  	   		let header_import_with_key =JSON.parse(JSON.stringify(window.account_setting.order_header_default_with_key));

	  			export_columns_save = JSON.parse(export_columns_save);

	  			let header_export = [];
	  			let headerorder_export = [];
	  			let hide_header_export = [];
	  			let svcookie =[];
	  			$.each(header_import_with_key,function(key,item){
	  				if(export_columns_save.includes(key)){

	  				}else{
	  					hide_header_export.push(item);
	  				}
	  			});

	  			$.each(export_columns_save,function(i,v){
	  				if(typeof header_import_with_key[v] != 'undefined'){
	  					header_export.push(header_import_with_key[v]);
	  					svcookie.push(header_import_with_key[v]['value'])
	  				}
	  			});

	  			this.export_column_selected = header_export;
	  			this.hide_header_export = hide_header_export;
	  			localStorage[window.account_setting.account_id+'export_columns'] = JSON.stringify(svcookie);

  	 	  	}






	  		let savecookie =  localStorage[window.account_setting.account_id+'user_header_cookie_order']
	  	 	 $('body').on('drawTable',function(){
                self.drawTable();
            });

	  	 	//  if(savecookie == null){
	  	 	// 	savecookie = ['tracking_number','order_status','fulladdress','tracking_status','user_note','shipping_real','pick_money' ,'cod_received','cod_missing','cod_checked','tracking_created'];
	  	 	// 	savecookie = JSON.stringify(savecookie);

	  	 	// }
	  		if(savecookie != null && savecookie != '[]' ){

	  			let header_with_key =JSON.parse(JSON.stringify(window.account_setting.order_header_default_with_key));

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
	  			localStorage[window.account_setting.account_id+'user_header_cookie_order'] = JSON.stringify(save_cookie)
	  		}
	  	}

	}
 </script>
