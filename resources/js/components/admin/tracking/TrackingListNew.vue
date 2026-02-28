
<template>
	<v-container>
		<loading :active.sync="isLoading"
                    :is-full-page="fullPage"></loading>
		<div class="card card-primary">
	        <form-order  ref="order_form" ></form-order>
	        <v-dialog v-model="dialog_destroy_cod"   max-width="600">
		    	<v-card>
			        <v-card-title class="headline">Huỷ đối soát</v-card-title>
			        <v-card-text>
			        	<v-select
                            v-model="removecodstt"
                            :items="order_status_options"
                            label="Trạng thái đơn"
                             hide-details
                          ></v-select>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="dialog_destroy_cod = false">Đóng</v-btn>
			          <v-btn color="primary darken-1" text @click="confirmremovecod">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
		    <v-dialog v-model="import_cod_dialog"   max-width="900">
		    	<v-card>
			        <v-card-title class="headline">Import đối soát</v-card-title>
			        <v-card-text>
			        	<v-select
                            v-model="import_cod_data.type"
                            :items="type_import_cod"
                            label="Đơn vị vận chuyển"
                            outlined
                            dense
                            hide-details
                          ></v-select>
                        <v-file-input outlined dense show-size label="File import" multiple v-model="import_cod_data.file" accept=".xls,.xlsx" ></v-file-input>

                         <a href="https://hungdv01.s3-ap-southeast-1.amazonaws.com/file/ghtk_doi_soat.xlsx" download v-if="import_cod_data.type == 'ghtk'">File mẫu đối soát ghtk</a>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="import_cod_dialog = false">Đóng</v-btn>
			          <v-btn color="primary darken-1" text @click="import_cod">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
		    <v-dialog v-model="import_tracking_dialog"   max-width="900">
		    	<v-card>
			        <v-card-title class="headline">Import vận đơn</v-card-title>
			        <v-card-text>
			        	<v-select
                            v-model="account_trans"
                            :items="list_trans"
                            label="Tài khoản"
                            outlined hide-details
                            dense
                            item-text="trans_name"
						        item-value="id" outlined
                          ></v-select>
                        <v-file-input outlined dense show-size label="File import" multiple v-model="import_tracking_file" accept=".xls,.xlsx" ></v-file-input>

                         <a href="https://hungdv01.s3-ap-southeast-1.amazonaws.com/file/mau_import_van_don.xlsx" download >File mẫu  vận đơn</a>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="import_tracking_dialog = false">Đóng</v-btn>
			          <v-btn color="primary darken-1" text @click="import_tracking">Xác nhận</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>

		    <v-dialog v-model="tracking_check_result_dialog"  persistent  max-width="1000">
		    	<v-card>
			        <v-card-title class="headline">Kết quả import vận đơn</v-card-title>
			        <v-card-text>
			        	<v-simple-table fixed-header
				      height="300px">
						    <template v-slot:default>
						      	<thead>
							        <tr>
							          	<th class="text-left">STT</th>
							          	<th class="text-left">Mã vận đơn</th>
							          	<th class="text-left">Mã đơn</th>
							          	<th class="text-left">Trạng thái</th>
							          	<th class="text-left">Thông tin</th>
							          	<th class="text-left">Tiền thu hộ(COD)</th>

							          	<th class="text-left">Phí vận chuyển</th>
							        </tr>
						      	</thead>
						      	<tbody>
							        <tr v-for="(item,key) in tracking_check_result_data" :key="key">
								          	<td>{{ key+1 }}</td>
								          	<td>{{ item.tracking_number }}</td>
								          	<td>{{ item.order_code }}</td>
								          	<td>{{ item.status }}</td>
								          	<td>{{ item.message }}</td>
								          	<td>{{ item.pick_money }}</td>
								          	<td>{{ item.shipping_real }}</td>
							        </tr>
						      	</tbody>
						    </template>
					  	</v-simple-table>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <export-excel
						    :data = "tracking_check_result_data"
						    name="kết quả đẩy vận đơn.xls"
						    :field="{'Mã vận đơn': 'tracking_number','Mã  đơn': 'order_code','Trạng thái': 'status','Thông tin': 'message','Tiền thu hộ': 'pick_money','Phí vận chuyển': 'shipping_real'}"
						    >

						    <v-btn color="primary darken-1" text >Xuất kết quả</v-btn>
						</export-excel>
			          <v-btn color="primary darken-1" text @click="tracking_check_result_dialog = false">Đóng</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
		    <v-dialog v-model="cod_check_result_dialog"  persistent  max-width="1000">
		    	<v-card>
			        <v-card-title class="headline">Kết quả đối soát</v-card-title>
			        <v-card-text>
			        	<v-simple-table fixed-header
				      height="400px">
						    <template v-slot:default>
						      	<thead>
							        <tr>
							          	<th class="text-left">STT</th>
							          	<th class="text-left">Mã vận đơn</th>
							          	<th class="text-left">Mã đơn</th>
							          	<th class="text-left">Trạng thái</th>
							          	<th class="text-left">Thông tin</th>
							          	<th class="text-left">COD gửi đi</th>
							          	<th class="text-left">COD nhận về</th>
							          	<th class="text-left">Phí vận chuyển</th>
							        </tr>
						      	</thead>
						      	<tbody>
							        <tr v-for="(item,key) in cod_check_result_data" :key="key">
								          	<td>{{ key+1 }}</td>
								          	<td>{{ item.tracking_number }}</td>
								          	<td>{{ item.order_code }}</td>
								          	<td>{{ item.status }}</td>
								          	<td>{{ item.message }}</td>
								          	<td>{{ item.cod_send }}</td>
								          	<td>{{ item.cod_checked }}</td>
								          	<td>{{ item.shipping_cost }}</td>
							        </tr>
						      	</tbody>
						    </template>
					  	</v-simple-table>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <export-excel
						    :data = "cod_check_result_data"
						    name="kết quả đối soát.xls"
						    :field="{'Mã vận đơn': 'tracking_number','Mã  đơn': 'order_code','Trạng thái': 'status','Thông tin': 'message','COD gửi đi': 'cod_send','COD nhận về': 'cod_checked','Phí vận chuyển': 'shipping_cost'}"
						    >

						    <v-btn color="primary darken-1" text >Xuất kết quả</v-btn>
						</export-excel>
			          <v-btn color="primary darken-1" text @click="cod_check_result_dialog = false">Đóng</v-btn>
			        </v-card-actions>
			      </v-card>
		    </v-dialog>
	        <v-dialog v-model="cod_check_dialog"   max-width="1000">
		    	<v-card>
			        <v-card-title class="headline">Đối soát</v-card-title>
			        <v-card-text>
			        	<v-simple-table fixed-header
				      height="400px">
						    <template v-slot:default>
						      	<thead>
							        <tr>
							          	<th class="text-left">STT</th>
							          	<th class="text-left">Mã đơn</th>
							          	<th class="text-left">Mã vận đơn</th>
							          	<th class="text-left">Tiền đối soát</th>
							          	<th class="text-left">Trạng thái đơn</th>
							        </tr>
						      	</thead>
						      	<tbody>
							        <tr v-for="(item,key) in cod_check_data" :key="key">
								          	<td>{{ key+1 }}</td>
								          	<td>{{ item.order_code }}</td>
								          	<td>{{ item.tracking_number }}</td>
								          	<td>
								          		<input type="text" class="form-control" v-model="item.pick_money"/>

								          	</td>

								          	<td>
								          		<v-select
				                                    v-model="item.order_status"
				                                    :items="order_status_options"   hide-details
				                                    outlined hide-details
				                                    required
				                                  ></v-select>

								          	</td>
							        </tr>
						      	</tbody>
						    </template>
					  	</v-simple-table>
			        </v-card-text>
			        <v-card-actions>
			          <v-spacer></v-spacer>
			          <v-btn color="primary darken-1" text @click="cod_check_dialog = false">Đóng</v-btn>
			          <v-btn color="primary darken-1" text @click="cod_check_confirm">Xác nhận</v-btn>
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
				   		@dblclick:row="dbclickEvent"
				  		:single-expand="singleExpand"
				  		:expanded.sync="expanded"
				      show-select
				      :calculate-widths="true"
				      :search="search"
				      :sort-by.sync="sortBy"
     				  :sort-desc.sync="sortDesc"
				      :server-items-length="totalDesserts"
				      :loading="loading"
				      fixed-header
				      height="calc(100vh - 380px)"
				      class="elevation-1"
				     :footer-props="{
					       itemsPerPageOptions: [
					       	 50,100,500,1000,5000,10000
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
				    <template v-slot:item.order_status="{ item }">
	       				<v-select
	                            v-model="item.order_status_key"
	                            :items="order_status_options"
	                            dense hide-details
	                            :background-color="typeof order_status_options_setting[item.order_status_key] != 'undefined' ?  order_status_options_setting[item.order_status_key].color : ''"
	                            @change="updateorder(item,'order_status','order_status_key')"

	                            dark
	                            outlined
	                            required
	                          ></v-select>

	      			</template>
	      			<template v-slot:item.tracking_status="{ item }">
	       				<v-select
	                            v-model="item.tracking_status_key"
	                            :items="tracking_status_options"
	                            dense
	                             hide-details
	                             clearable
	                            @change="updateorder(item,'tracking_status','tracking_status_key')"
	                            outlined
	                            required
	                          ></v-select>

	      			</template>
	      			<template v-slot:item.user_note="{ item }">
	       				<v-menu  min-width="800px"  	 max-height="400px"   	 :close-on-content-click="false" offset-y>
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
						  		<v-card-title>Ghi chú</v-card-title>
						  		<v-card-text>
						  			<v-form @submit.prevent="addComment(item)">
							  			<v-text-field v-model="item.new_comment"  />
							      </v-form>
							    </v-card-text>
							    <v-card-text>
							    	<v-timeline
								         v-show="item.user_note.length > 0"
								    >
								      <v-timeline-item
								        v-for="(note,key) in item.user_note"
								        :key="key"
								         small
								         right
								      >
								        <span slot="opposite">{{ note.user_name + ' ' + note.created }}</span>
								        <v-card class="elevation-2"  >
								          	 <v-card-text class="padding" v-html="note.content"></v-card-text>

								        </v-card>
								      </v-timeline-item>
								    </v-timeline>
							    </v-card-text>
						  	</v-card>
					    </v-menu>
	      			</template>
	      			 <template v-slot:item.tracking_number="{ item }">
	       				 <span @click="editItem(item)">{{item.tracking_number}}</span>
	      			</template>
	      			<template v-slot:item.order_items="{ item }">
	       				 {{item.order_item}}
	      			</template>
	      			<template v-slot:item.pick_money="{ item }">
	       				 {{item.pick_money ? item.pick_money.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
	      			</template>
	      			<template v-slot:item.cod_received="{ item }">
	       				 {{item.cod_received ? item.cod_received.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : ''}}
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
	      			<template v-slot:item.cod_missing="{ item }">
	       				 {{item.cod_missing.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ'  }}
	      			</template>
	      			<template v-slot:item.fulladdress="{ item }">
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
						  		 	<v-subheader>Thông tin đơn hàng</v-subheader>
						  		 	<v-list-item>
						  		 		<v-list-item-icon>
								            <v-icon>mdi-account-box</v-icon>
						         	 	</v-list-item-icon>
							          	<v-list-item-content>
								            <v-list-item-title>{{item.customer_name}}</v-list-item-title>
							          	</v-list-item-content>
						  		 	</v-list-item>
						  		 	<v-list-item>
						  		 		<v-list-item-icon>
								            <v-icon>mdi-phone</v-icon>
						         	 	</v-list-item-icon>
							          	<v-list-item-content>
								            <v-list-item-title>{{item.customer_phone}}</v-list-item-title>
							          	</v-list-item-content>
						  		 	</v-list-item>
						  		 	<v-list-item>
						  		 		<v-list-item-icon>
								            <v-icon>mdi-map-marker</v-icon>
						         	 	</v-list-item-icon>
							          	<v-list-item-content>
								            <v-list-item-title>{{item.customer_address}}</v-list-item-title>
							          	</v-list-item-content>
						  		 	</v-list-item>
						  		 	<v-list-item>
						  		 		<v-list-item-icon>
								            <v-icon>mdi-map-marker</v-icon>
						         	 	</v-list-item-icon>
							          	<v-list-item-content>
								            <v-list-item-title>{{item.order_item}}</v-list-item-title>
							          	</v-list-item-content>
						  		 	</v-list-item>
						  		 </v-list>
						  	</v-card>
					    </v-menu>
	      			</template>
			    	<template v-slot:top>
			    		<v-row>
			    			<v-col :cols="col_filter">
			    				<v-card-text>
				    			 	<v-tabs show-arrows v-model="filter_status" background-color="transparent"  color="primary">
			      						<v-tabs-slider :color="color_status"></v-tabs-slider>
									   	<v-tab v-for="stt in quick_filter_status_tracking"  :key="stt.value" >

									   		{{  stt.label + ' ('+ result_tracking['total_status_'+stt.value] +')'}}
									   	</v-tab>
								  	</v-tabs>
					    		</v-card-text>
					    		<v-card-text>
				    			 	<v-tabs v-model="filter_cod_check" background-color="transparent" color="primary">
									   	<v-tab>
									   		<!-- Tất cả ({{result_cod_check[1].total+result_cod_check[1].total_cod}}) -->
									   		Tất cả ({{result_tracking['total_status_0']}})
									   	</v-tab>
									   	<v-tab>
									   		Chưa đối soát ({{result_tracking['not_checked']}})
									   	</v-tab>
								   		<v-tab>
									   		Đã đối soát  ({{result_tracking['checked']}})
									   	</v-tab>
								  	</v-tabs>
					    		</v-card-text>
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
											  		<v-row>
											  			<v-col v-for="attribute_data in attributes_filter" cols="4" :key="attribute_data.attibute_code">
											  				<v-text-field
							                                     v-if="filter_text.indexOf(attribute_data.attribute_type) != -1"
							                                    v-model="filter_default[attribute_data.attribute_code]"
							                                hide-details
							                                    :label="attribute_data.attribute_label"
							                                    :type="attribute_data.attribute_type"
						                                  	></v-text-field>

						                                  	<v-row no-gutters v-if="attribute_data.attribute_type == 'number'">
							                                	<v-col>
								                                <v-text-field

								                                    v-model="filter_default[attribute_data.attribute_code]['from']"
								                                 hide-details
								                                    :label="attribute_data.attribute_label + ' Từ'"
								                                    type="number"
								                                  ></v-text-field>
								                                </v-col>
								                                <v-col  >
								                                  	<v-text-field
								                                     v-if="attribute_data.attribute_type == 'number'"
								                                    v-model="filter_default[attribute_data.attribute_code]['to']"
								                                	 hide-details
								                                    :label="attribute_data.attribute_label + ' Đến'"
								                                    type="number"
								                                  ></v-text-field>
								                                </v-col>
							                                </v-row>
							                                <v-row no-gutters v-if="attribute_data.attribute_type == 'date'">
							                                	<v-col  >
								                                <v-text-field

								                                    v-model="filter_default[attribute_data.attribute_code]['from']"
								                                hide-details
								                                    :label="attribute_data.attribute_label + ' Từ'"
								                                    type="date"
								                                  ></v-text-field>
								                                </v-col>
								                                <v-col>
								                                  	<v-text-field
								                                     v-if="attribute_data.attribute_type == 'date'"
								                                    v-model="filter_default[attribute_data.attribute_code]['to']"
								                                	hide-details
								                                    :label="attribute_data.attribute_label + ' Đến'"
								                                    type="date"
								                                  ></v-text-field>
								                                </v-col>
							                                </v-row>
							                                 <v-select
						                                        v-if="attribute_data.attribute_type == 'select' || attribute_data.attribute_type == 'boolean' || attribute_data.attribute_type == 'multiselect'"
						                                        :items="attribute_data.options"
						                                        v-model="filter_default[attribute_data.attribute_code]"
						                                        hide-details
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
									    <v-tooltip bottom>
										      <template v-slot:activator="{ on, attrs }">
										      	  <v-btn small  class="mx-2" fab dark color="primary" @click="showHideCal()"   v-bind="attrs" v-on="on">
												      	<v-icon dark>mdi-eye</v-icon>
												    </v-btn>
										      </template>
										      <span>Xem thống kê</span>
									    </v-tooltip>
									    <!-- <v-tooltip bottom>
										      <template v-slot:activator="{ on, attrs }">
										      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="updateTrackingByAPI()" :disabled="!selected.length" v-bind="attrs"
										          v-on="on">
												      	<v-icon dark>mdi-update</v-icon>
												    </v-btn>
										      </template>
										      <span>Cập nhật thông tin vận quá API</span>
									    </v-tooltip> -->
									    <v-tooltip bottom>
										      <template v-slot:activator="{ on, attrs }">
										      	  <v-btn small  class="mx-2" fab  dark  color="primary" @click="drawTable()"   v-bind="attrs"
										          v-on="on">
												      	<v-icon dark>mdi-update</v-icon>
												    </v-btn>
										      </template>
										      <span>Tải lại</span>
									    </v-tooltip>
									    <v-tooltip bottom>
										      <template v-slot:activator="{ on, attrs }">
										      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="initcoditem()" :disabled="!selected.length" v-bind="attrs"
										          v-on="on">
												      	<v-icon dark>mdi-clipboard-arrow-right</v-icon>
												    </v-btn>
										      </template>
										      <span>Đối soát</span>
									    </v-tooltip>
									    <v-tooltip bottom>
										      <template v-slot:activator="{ on, attrs }">
										      	  <v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="dialog_destroy_cod = true" :disabled="!selected.length" v-bind="attrs"
										          v-on="on">
												      	<v-icon dark>mdi-clipboard-arrow-left-outline</v-icon>
												    </v-btn>
										      </template>
										      <span>Huỷ đối soát</span>
									    </v-tooltip>
									    <v-tooltip bottom>
										      <template v-slot:activator="{ on, attrs }">
										      	  <v-btn small  class="mx-2" fab dark color="primary" @click="import_cod_dialog = true"   v-bind="attrs"
										          v-on="on">
												      	<v-icon dark>mdi-import</v-icon>
												    </v-btn>
										      </template>
										      <span>Import đối soát</span>
									    </v-tooltip>
									    <v-tooltip bottom>
										      <template v-slot:activator="{ on, attrs }">
										      	  <v-btn small  class="mx-2" fab dark color="primary" @click="import_tracking_dialog= true"   v-bind="attrs"
										          v-on="on">
												      	<v-icon dark>mdi-swap-vertical-bold</v-icon>
												    </v-btn>
										      </template>
										      <span>Import vận đơn</span>
									    </v-tooltip>
									</div>
									<v-spacer></v-spacer>
									<v-text-field
								        v-model="search"
								        append-icon="mdi-magnify"
								        label="Tìm kiếm nhanh(Mã đơn,Số ĐT,Tên khách hàng,Mã vận đơn)"
								        single-line
								        hide-details
								      ></v-text-field>
								</v-card-title>
								<v-card-text>
									<v-chip v-for="(value,name) in filter_apply" :key="name" v-show="showFilter(value,name)" close @click:close="removeFilter(name)" >{{getFilterLabel(value,name)}}</v-chip>
								</v-card-text>
			    			</v-col>
			    			<v-col cols="5" v-show="show_cal">
			    				<v-card-text>
				    				<v-simple-table  dense dark class="cod_total_table">
									    <template v-slot:default  >
									      	<thead>
										        <tr>
										          	<th class="text-left">Tổng COD</th>
										          	<th class="text-center">{{data_cod_table.total_cod.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ'}}</th>
										          	<th class="text-left">Tổng đơn</th>
										          	<th class="text-center">{{data_cod_table.total_order}}</th>
										          	<th class="text-center">Tỉ lệ</th>

										        </tr>
									      	</thead>
									      	<tbody>
										        <tr>
											          	<td class="text-left">Đã đối soát</td>
											          	<td class="text-center">{{data_cod_table.success_cod.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ'}}</td>
											          	<td class="text-left">Đã đối soát</td>
											          	<td class="text-center">{{data_cod_table.success_order}}</td>
											          	<td class="text-center">{{data_cod_table.sucesss_percent}}</td>
										        </tr>
										  	   <tr>
											          	<td class="text-left">COD Thiếu</td>
											          	<td class="text-center">{{data_cod_table.money_missing.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ'}}</td>
											          	<td class="text-left">COD Thiếu</td>
											          	<td class="text-center"></td>
											          	<td class="text-center">{{data_cod_table.money_missing_percent}}</td>
										        </tr>
										        <tr>
											          	<td class="text-left">Chờ phát</td>
											          	<td class="text-center">{{data_cod_table.on_tracking_cod.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ'}}</td>
											          	<td class="text-left">Chờ phát</td>
											          	<td class="text-center">{{data_cod_table.on_tracking_order}}</td>
											          	<td class="text-center">{{data_cod_table.on_tracking_percent}}</td>
										        </tr>
										        <tr>
											          	<td class="text-left">Hoàn</td>
											          	<td class="text-center">{{data_cod_table.return_cod.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ'}}</td>
											          	<td class="text-left">Hoàn</td>
											          	<td class="text-center">{{data_cod_table.return_order}}</td>
											          	<td class="text-center">{{data_cod_table.return_percent}}</td>
										        </tr>
										        <tr>
											          	<td class="text-left">COD GH1P</td>
											          	<td class="text-center">{{data_cod_table.path_cod.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ'}}</td>
											          	<td class="text-left">GH1P</td>
											          	<td class="text-center">{{data_cod_table.path_order}}</td>
											          	<td class="text-center">{{data_cod_table.path_percent}}</td>
										        </tr>
										        <tr>
											          	<td class="text-left">Phí dịch vụ</td>
											          	<td class="text-center">{{data_cod_table.shipping_fee.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ'}}</td>
											          	<td class="text-left">Phí dịch vụ TB</td>
											          	<td class="text-center">{{data_cod_table.shipping_fee_avg.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ'}}</td>
											          	<td class="text-center">{{data_cod_table.shipping_fee_percent}}</td>
										        </tr>
										        <tr>
											          	<td class="text-left">Thực nhận</td>
											          	<td class="text-center">{{data_cod_table.money_receive.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' đ'}}</td>
											          	<td class="text-left">Thực nhận</td>
											          	<td class="text-center"></td>
											          	<td class="text-center">{{data_cod_table.money_receive_percent}}</td>
										        </tr>
									      	</tbody>
									    </template>
								  	</v-simple-table>
								  </v-card-text>
			    			</v-col>
			    		</v-row>

				    </template>
			    </v-data-table>
			</v-card>
		</div>
	</v-container>
</template>
<script>
 	import draggable from "vuedraggable";
 	import Loading from 'vue-loading-overlay';
 	import FormOrder from './../order/list/FormOrderNew.vue';
 	import {_} from 'vue-underscore';
	export default {
	    data() {
		    return {
		    	attributes_filter_with_key: window.account_setting.tracking_setting.order_attributes_filter_with_key,
		    	tracking_status_options: window.account_setting.tracking_setting.tracking_status_options,
		    	attributes_filter: window.account_setting.tracking_setting.order_attributes_filter,
		    	order_status_options: window.account_setting.tracking_setting.order_status_options,
		    	filter_default : [],
		    	cod_statistic_dialog: false,
		    	import_tracking_dialog: false,
		    	import_tracking_file: [],
		    	cod_check_result_dialog: false,
		    	import_tracking_type: null,
		    	account_trans: null,
		    	cod_check_result_data:[],
		    	tracking_check_result_data: [],
		    	tracking_check_result_dialog: false,
		    	order_status_options_setting: window.account_setting.tracking_setting.order_status_options_setting,
		    	dialog_destroy_cod: false,
		    	import_cod_dialog: false,
		    	col_filter: 12,
		    	new_comment: '',
		    	show_cal: false,
		    	data_cod_table:{
		    		total_cod: 0,
		    		total_order: 0,
		    		success_cod: 0,
		    		success_order: 0,
		    		sucesss_percent: '0%',
		    		on_tracking_cod: 0,
		    		on_tracking_order:0,
		    		on_tracking_percent: '0%',
		    		return_cod: 0,
		    		return_order: 0,
		    		return_percent: '0%',
		    		shipping_fee: 0,
		    		shipping_fee_avg: 0 ,
		    		shipping_fee_percent: '0%',
		    		path_cod: 0,
		    		path_order:0,
		    		path_percent: '0%',
		    		money_missing: 0,
		    		money_missing_percent: '0%',
		    		money_receive: 0,
		    		money_receive_percent: '0%'
		    	},
		    	color_status: 'primary',
		    	import_cod_data: {
		    		type: 'ghtk',
		    		file: []
		    	},
		    	filter_status: 0,
		    	type_import_cod:[
		    		{
		    			value: 'ghtk',
		    			text: 'Giao hàng tiết kiệm'
		    		}
		    	],
		    	yes_value: true,
		    	removecodstt: 4,
		    	no_value: false,
		    	cod_check_dialog: false,
		    	cod_check_data: [],
		    	filter_cod_check:0,
		    	result_cod_check: {
		    		1:{
		    			total: 0,
		    			total_cod: 0
		    		},
		    		2: {
		    			total:0,
		    			total_cod: 0
		    		},
		    		3:{
		    			total:0,
		    			total_cod: 0
		    		}
		    	},
		    	item_per_page: 100000,
		    	quick_filter_status_tracking: window.account_setting.tracking_setting.quick_filter_status_tracking,
		    	list_trans: window.account_setting.tracking_setting.list_trans,
		    	list_warehouse: window.account_setting.tracking_setting.list_warehouse,
		    	create_shipment_dialog: false,
		    	result_tracking: {},
		    	isLoading: false,
                fullPage: true,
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
               		pick_store: true,
               		trans_time: '0',
               		pick_time: '0',
               		trans_type: 'fly',
               		note: ''

		    	},
		    	singleExpand:true,
		    	expanded:[],
		    	dialog_delete: false,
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
		        desserts: [],
		        search: null,
		        sortBy: 'tracking_created',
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
	  		filter_cod_check: function(newvl){
	  			if(newvl != 0){

		  			this.filter_default.cod_checked = [newvl-1];
		  			this.filter_apply.cod_checked = [newvl-1];
		  		}else{
		  			this.filter_default.cod_checked = null;
		  			this.filter_apply.cod_checked = null;
		  		}

		  		this.drawTable();
	  		},
	  		filter_status: function(newvl){
	  			if(newvl != 0){
		  			let filter_selected = this.quick_filter_status_tracking[newvl];
		  			this.filter_default.order_status = [filter_selected.value];
		  			this.filter_apply.order_status = [filter_selected.value];
		  			this.color_status = filter_selected.color;
		  		}else{

		  			this.filter_default.order_status = null;
		  			this.filter_apply.order_status = null;
		  			this.color_status ='#000000';
		  		}

		  		this.drawTable();
	  		},
	  		headers: function(newValue){
	  			let savecookie = [];

	  			$.each(newValue,function(i,h){
	  				savecookie.push(h.value);
	  			})
	  			this.$cookie.set('user_header_cookie_tracking', JSON.stringify(savecookie), { expires: '1Y' });

	  		},
	  		draw:{
	  			handler(){

	  				this.loadData()
		            .then(data => {

		              this.desserts = data.items
		              this.totalDesserts = data.total
		            });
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
	  		dbclickEvent(event,{item}){

	  			 this.editItem(item)
	  		},
	  		import_tracking: function(){
	  			var self = this;
	  			var data_import = this.import_tracking_file;
	  			if(!data_import){
	  				return false;
	  			}
	  			var data = new FormData();
	  			_.each(data_import,function(file){
	  				data.append('file[]',file);

	  			});
	  			data.append('account_trans',this.account_trans);


                this.isLoading = true;

                self.axios.post('/admin/trackingmanager/importtracking',data,{headers: {
                    'Content-Type': 'multipart/form-data'
                }})
                .then(function(response){
                	if(response.data.error){
                		 self.$toastr.w(
	                        response.data.message

	                    );
                	}else{
                		self.import_tracking_dialog = false;
	                 	self.tracking_check_result_dialog = true;
	                 	self.tracking_check_result_data = response.data.datas;
                	}

                    self.drawTable();
                    self.isLoading = false;
                }).catch(error => {

	                    self.$toastr.w(
                             error.response.data.message

                    );
	                   	self.isLoading = false;
	                });;
	  		},
	  		addComment: function(item){
	  			var content = item.new_comment;
	  			if(content == ''){
	  				return false;
	  			}
	  			var self = this;
	  			this.axios.post('/admin/order/addcomment',{content: content,id: item.id})
                .then(function(response){
                	item.user_note = response.data;
                    item.new_comment = '';
                });
                return false;
	  		},
	  		showHideCal: function(){
	  			if(this.col_filter == 7){
	  				this.col_filter = 12;
	  				this.show_cal = false;
	  			}else{
	  				this.col_filter = 7;
	  				this.show_cal = true;
	  			}
	  		},
	  		import_cod: function(){
	  			var self = this;
	  			var data_import = self.import_cod_data;
                if(!data_import.file){
                	return false;
                }
                var data = new FormData();
                $.each(data_import,function(key,value){
                	if(key == 'file'){
                		_.each(value,function(vl){
                			data.append('file[]',vl);
                		});

                	}else{
                		data.append(key,value);
                	}

                });
                this.isLoading = true;

                self.axios.post('/admin/trackingmanager/importcod',data,{headers: {
                    'Content-Type': 'multipart/form-data'
                }})
                .then(function(response){
                	if(response.data.error){
                		 self.$toastr.w(
	                        response.data.message

	                    );
                	}else{
                		self.import_cod_dialog = false;
	                 	self.cod_check_result_dialog = true;
	                 	self.cod_check_result_data = response.data.datas;
                	}

                    self.drawTable();
                    self.isLoading = false;
                }).catch(error => {
	                    self.$toastr.w(
                                'Xảy ra lỗi'

                    );
	                   	self.isLoading = false;
	                });;
	  		},
	  		updateorder: function(item,key,key_value){

	  			var self = this;
	  			this.isLoading = true;

	  			var value = typeof key_value != 'undefined' ? item[key_value] : item[key];
	  			if(typeof value == 'undefined'){
	  				value = '';
	  			}
	  			this.axios.post('/admin/order/updateattribute',{attribute_code: key,value: value,id: item.id})
                .then(function(response){
                	self.isLoading = false;
                	self.$toastr.s(
                                'Cập nhật thành công'

                    );
                    self.drawTable();
                });
	  		},
	  		confirmremovecod: function(){
	  			var self = this;
	  		  	this.isLoading = true;
	  			var selected_id_delete = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			this.axios.post('/admin/trackingmanager/codremove',{deleted_ids: selected_id_delete,status: this.removecodstt})
                    .then(function(response){
                    	self.isLoading = false;
                    	self.$toastr.s(
                                    'Huỷ đối soát thành công'

                        );
                        self.drawTable();
                        self.dialog_destroy_cod = false;
                    });
	  		},
	  		cod_check_confirm: function(){
	  			var self = this;
	  			this.isLoading = true;
	  			self.axios.post('/admin/trackingmanager/codchecking',{data: this.cod_check_data})
              	.then(function(response){
                   	self.isLoading  = false;
                   	self.cod_check_dialog = false;
                    self.drawTable();
                    self.$toastr.s(
                                    'Đối soát thành công'

                        );

              	});
	  		},
	  		initcoditem: function(){
	  			var self = this;
          		this.cod_check_dialog = true;
               	var selected_id = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			var checking = _.filter(this.desserts,function(slt){
	  				return selected_id.includes(slt.id)
	  			});
               	var selected_item = _.reduce(checking,function(filtered,slt){
               		let itm  = self.revertDataAttribute(JSON.parse(JSON.stringify(slt)));
	  			 	if(itm.cod_checked ==  0){
	  			 		filtered.push({
		  					id: slt.id,
		  					order_code: slt.order_code,
		  					tracking_number: slt.tracking_number,
		  					pick_money: slt.pick_money,
		  					order_status: 3,
		  					cod_checked:  slt.cod_checked
		  				});
	  			 	}
	  			 	return filtered;

	  			},[]);

	  			this.cod_check_data = selected_item;

	  		},
	  		setDataCal: function(datas){
	  			var data_return = datas.return;

	  			let tt_order = data_return.total;
	  		 	let tt_cod = _.reduce(data_return.items, function (memo, it) {
	  						if(it.cod_checked == 1 ){
	  							return memo + (parseInt(it.pick_money) || 0) - (parseInt(it.cod_received) || 0);
	  						}else{
	  							return memo + (parseInt(it.pick_money) || 0);
	  						}

                        }, 0);

	  		 	this.data_cod_table.return_cod = tt_cod ;
	  		 	this.data_cod_table.return_order = tt_order;

	  		 	this.data_cod_table.return_percent = this.data_cod_table.total_cod  > 0 ? (tt_cod/this.data_cod_table.total_cod*100).toFixed(0) + '%' : '0%';


	  		 	var data_path = datas.complete_path;

	  			let tt_order_p = data_path.total;
	  		 	let tt_cod_p = _.reduce(data_path.items, function (memo, it) {
	  						if(it.cod_checked == 1 ){
	  							return memo + (parseInt(it.pick_money) || 0) - (parseInt(it.cod_received) || 0);
	  						}else{
	  							return memo + (parseInt(it.pick_money) || 0);
	  						}

                        }, 0);
	  		 	this.data_cod_table.path_cod = tt_cod_p  ;
	  		 	this.data_cod_table.path_order = tt_order_p;
	  		 	this.data_cod_table.path_percent = this.data_cod_table.total_cod  > 0 ? (tt_cod_p/this.data_cod_table.total_cod*100).toFixed(0) + '%' : '0%';
	  		},
	  		setDataCod: function(data_cod){


	  			var self = this;
		 		var result_cod_check = {};
		 		var total_cod = 0;
	  			_.each(data_cod,function(item,status){

	  				let tt = item.total;

	  				let tt_cod = _.reduce(item.items, function (memo, it) {
	  						if(status == 1 || status == 2){
	  							return memo + (parseInt(it.pick_money) || 0);
	  						}else{
	  							return memo + (parseInt(it.cod_received) || 0);
	  						}

                        }, 0);


	  				if(status ==1){

	  					total_cod = tt_cod;
	  					self.data_cod_table.total_cod = tt_cod ;
	  					self.data_cod_table.total_order =  tt;
	  				}
	  				let per = 0;

	  				if(total_cod > 0){

	  					per = (tt_cod/total_cod * 100).toFixed(0);
	  				}
	  				if(status ==2){
	  					self.data_cod_table.on_tracking_cod = tt_cod  ;
	  					self.data_cod_table.on_tracking_order =  tt;
	  					self.data_cod_table.on_tracking_percent = per + ' %';
	  				}
	  				if(status ==3){
	  					self.data_cod_table.success_cod = tt_cod  ;
	  					self.data_cod_table.success_order =  tt;
	  					self.data_cod_table.sucesss_percent = per + ' %';

	  					let missing = _.reduce(item.items, function (memo, it) {

							return memo + (parseInt(it.pick_money) || 0) - (parseInt(it.cod_received) || 0) ;


	                        }, 0);
	  					self.data_cod_table.money_missing = missing;
	  					self.data_cod_table.money_missing_percent = missing > 0 ? (missing/self.data_cod_table.total_cod*100).toFixed(0) +'%' : '0';
	  					let shipping_fee = _.reduce(item.items, function (memo, it) {

							return memo + (parseInt(it.shipping_real) || 0);


	                        }, 0);
	  					self.data_cod_table.shipping_fee = shipping_fee;
	  					self.data_cod_table.shipping_fee_avg = tt > 0 ? shipping_fee/tt   : '0';
	  					self.data_cod_table.shipping_fee_percent = tt_cod > 0 ? (shipping_fee/self.data_cod_table.total_cod*100).toFixed(0) + '%' : '0';
	  			 		self.data_cod_table.money_receive = tt_cod - shipping_fee;
	  			 		self.data_cod_table.money_receive_percent = tt_cod > 0 ? ((tt_cod - shipping_fee)/self.data_cod_table.total_cod*100).toFixed(0) +'%' : '0';
	  				}

	  				tt_cod = tt_cod ? '-' + tt_cod.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' + '-' + per + '%' : ''


	  				result_cod_check[status] = {
	  					'total': tt,
	  					'total_cod': tt_cod
	  				};
	  			});
	  	 		this.result_cod_check = result_cod_check;
	  		},
	  		setDataTracking: function(data_tracking){

	  			var self = this;
		 		var tracking_data_cal = {};
		 		var total_cod = 0;
	  			_.each(data_tracking,function(item,status){

	  				let tt = item.total;
	  				let tt_cod = _.reduce(item.items, function (memo, it) {
                            return memo + (parseInt(it.pick_money) || 0);
                        }, 0);
	  				if(status ==0){
	  					total_cod = tt_cod;
	  				}
	  				let per = 0;
	  				if(total_cod > 0){
	  					per = (total_cod/total_cod * 100).toFixed(0);
	  				}


	  				tt_cod = tt_cod ? '-' + tt_cod.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' + '-' + per + '%' : ''
	  				tracking_data_cal[status] = {
	  					'total': tt,
	  					'total_cod': tt_cod
	  				};
	  			});
	  	 	this.result_tracking = tracking_data_cal;
	  		},
	  		updateTrackingByAPI: function(){
  				var self = this;
               	self.isLoading  = true;

               	var selected_order_ids = _.map(self.selected,function(slt){
	  				return slt.id;
	  			});

                var data_post = {
                	order_ids : selected_order_ids
                };
              	self.axios.post('/admin/trackingmanager/updatetracking',data_post)
              	.then(function(response){
                   	self.isLoading  = false;
                    self.drawTable();

              	});

	  		},
	  		inittrackingoption: function(){
	  			let tracking_selected = this.data_tracking.trans_id;
	  			if(tracking_selected){
	  				let tracking = _.filter(this.list_trans,function(tr){
	  					return tr.id = tracking_selected;
	  				});
	  				let data_tracking = JSON.parse(JSON.stringify(tracking[0].connect_setting));
	  				this.data_tracking.pick_money = data_tracking.pick_money
               		this.data_tracking.free_ship= data_tracking.free_ship
               		this.data_tracking.pick_store= data_tracking.pick_store
               		this.data_tracking.trans_time= data_tracking.trans_time
               		this.data_tracking.pick_time= data_tracking.pick_time
               		this.data_tracking.trans_type= data_tracking.trans_type
               		this.data_tracking.note= data_tracking.note

	  			}
	  		},

	  		removeSelected:function(){
	  			var self = this;
	  			this.dialog_delete = false;
	  			this.reason_delete = '';
	  			var selected_id_delete = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			this.axios.post('/admin/order/removemany',{deleted_ids: selected_id_delete})
                    .then(function(response){
                    	self.$toastr.s(
                                    'Xoá thành công'

                        );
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
	  			this.dialog_delete = true;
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
		  				value = 'Từ:'+ attribute_data['from']
		  			}
		  			if(attribute_data['to'] != null ){
		  				value = 'Đến:'+ attribute_data['to']
		  			}

		  			if(attribute_data['from'] != null && attribute_data['to'] !=null){
		  				value = attribute_data['from']+' - ' + attribute_data['to']
		  			}

		  		}
		  		return  label+': ' + value;
		  	},
		  	removeFilter: function(filter_name){
		  		let filter_default = JSON.parse(JSON.stringify(window.account_setting.tracking_setting.order_filter_default));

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
		  	loadData () {
		        this.loading = true
		        var self = this;
		        self.isLoading = true;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options
		          	var filter_apply = this.filter_apply;
		          	this.options['filter_tracking'] = 1;
		          	this.options['filter_apply'] = filter_apply;
		          	this.options['search'] = this.search;
		          	//this.$cookie.set(window.account_setting.account_id+'filter_save_cookie_ordertracking',JSON.stringify(this.options), { expires: '1Y' });
		          	localStorage[window.account_setting.account_id+'filter_save_cookie_ordertracking'] = JSON.stringify(this.options);
		          	this.axios.post('/admin/order/list', this.options )
                    .then(function(response){
                        self.loading = false
                        self.isLoading = false;
                        let items = response.data.items;
                        let total = response.data.total;
                        self.convertDataAttribute(items);

                        var counting = response.data.counting;
                        self.result_tracking  = counting.total_order;
                        self.data_cod_table = counting.counting;

			            resolve({
			              items,
			              total
			            })
                    }).catch(error => {
	                   // alert('Xảy ra lỗi  load lại page')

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
	      	getDateString(date){
				var day = ('0' + date.getDate()).slice(-2);
				var month = ('0' + (date.getMonth() + 1)).slice(-2);
				var year = date.getFullYear();
				return year + '-' + month + '-' + day;
		  	},
	      	convertDataAttribute: function(items){
	      		let attribute_properties = this.attributes_filter_with_key;

	      		$.each(items,function(id,item){
	      			let r_item = JSON.parse(JSON.stringify(item));
      				item.order_status_key = parseInt(r_item.order_status);
      				if(typeof item.tracking_status !='undefined'){
      					item.tracking_status_key = parseInt(r_item.tracking_status);
      				}
      				item.new_comment = '';
      				item.user_note =  item.user_note == '' || item.user_note == null ? []:   JSON.parse(item.user_note);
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
		  	Loading
	  	},
	  	created: function(){
	  		var self = this;
	  		this.filter_apply = JSON.parse(JSON.stringify(window.account_setting.tracking_setting.order_filter_default));
	  		this.filter_default = JSON.parse(JSON.stringify(window.account_setting.tracking_setting.order_filter_default));
	  		this.headers = JSON.parse(JSON.stringify(window.account_setting.tracking_setting.order_header_default));


 			_.each(window.account_setting.quick_filter_status_tracking,function(el){
 				self.result_tracking['total_status_'+el.value] =  0;
 			});
 			this.result_tracking['checked'] = 0;
 			this.result_tracking['not_checked'] = 0;


	  		let savecookie = this.$cookie.get('user_header_cookie_tracking');
	  	 	 $('body').on('drawTable',function(){
                self.drawTable();
            });

	  	 	if(savecookie == null){
	  	 		savecookie = ['tracking_number','order_status','fulladdress','tracking_status','user_note','shipping_real','pick_money' ,'cod_received','cod_missing','cod_checked','tracking_created'];
	  	 		savecookie = JSON.stringify(savecookie);

	  	 	}
	  		if(savecookie != null && savecookie != '[]' ){

	  			let header_with_key =JSON.parse(JSON.stringify(window.account_setting.tracking_setting.order_header_default_with_key));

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
	  			this.$cookie.set('user_header_cookie_tracking', JSON.stringify(save_cookie), { expires: '1Y' });
	  		}

	  		let today = new Date();
	  		let firstday = new Date(today.getFullYear(), today.getMonth(), 1);


	  		this.filter_default.tracking_created.from = this.getDateString(firstday);
	  		this.filter_default.tracking_created.to = this.getDateString(today);
	  		this.filter_apply.tracking_created.from = this.getDateString(firstday);
	  		this.filter_apply.tracking_created.to = this.getDateString(today);

	  		var filter_cookie =   localStorage[window.account_setting.account_id+'filter_save_cookie_ordertracking']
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
 <style type="text/css">
 	.v-card__text{
 		padding: 0 16px;
 	}
 	.v-card__text.padding{
 		padding:  16px;
 		white-space: pre-line;
 	}
 	.card{
 		margin-bottom: 0;
 	}

 	td .v-input--dense > .v-input__control > .v-input__slot{
 		margin-bottom: 0;
 	}
   .cod_total_table thead tr th{
 		background: #000 !important;
 		color: #fff !important;
 		font-size: 1rem !important;
 	}
 	.v-application--is-ltr .v-timeline:not(.v-timeline--dense):not(.v-timeline--reverse):before{
 		left: calc(30% - 1px);
 	}
 	.v-timeline:not(.v-timeline--dense):not(.v-timeline--reverse) .v-timeline-item:nth-child(odd):not(.v-timeline-item--before) .v-timeline-item__body, .v-timeline:not(.v-timeline--dense):not(.v-timeline--reverse) .v-timeline-item--after .v-timeline-item__body {
	    max-width: calc(70% - 48px);
	}
	.v-timeline-item__opposite{
		max-width: calc(30% - 48px);
	}
 </style>
