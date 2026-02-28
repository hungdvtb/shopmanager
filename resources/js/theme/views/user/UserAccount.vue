
<template>   
	<v-app class="account_background">
		<loading :active.sync="isLoading" :is-full-page="fullPage"></loading>
		<v-app-bar
		    id="app-bar"
		    absolute
		    app
		   
		     
		    color="transparent"
		    flat
		    height="75"> 
			<v-spacer /> 
			<v-btn
        class="ma-2"
        color="primary"
        dark   href="https://www.youtube.com/watch?v=xE10zOdEAXA&list=PL9O0QBCHDSnc0dBOHxbY8B-qgKnh4v5AO" target="_blank"
      >
        Youtube
        <v-icon
          dark
          right
        >
          mdi-youtube
        </v-icon>
      </v-btn>
		<v-chip class="ma-2" color="primary"><span>Zalo: 0364 697 093</span></v-chip>
		    <v-menu
		      	bottom
		      	left
		      	offset-y
		      	origin="top right"
		      	transition="scale-transition">
		      	<template v-slot:activator="{ attrs, on }">
			        <v-btn
			          class="ml-2"
			          min-width="0"
			          text
			          v-bind="attrs"
			          v-on="on"
			        > 
			          	<v-icon>mdi-account</v-icon> 
			        </v-btn>
		      	</template> 
		      	<v-list
		        	:tile="false"
		        	nav>
			       
			          	<v-list-item  
			            	v-for="(n, i) in links_user"
			            	:key="`item-${i}`"
			          	>
			            	<a v-bind:href="n.link" class="text-decoration-none deep-purple--text" >{{n.text}}</a>
			          	</v-list-item>
			     
		      	</v-list>
		    </v-menu> 
  		</v-app-bar>
  		<v-main> 
			<v-container class="fill-height main_content ">
				<v-dialog v-model="create_billing_account_dialog"   max-width="700"> 
			        <v-card>
			            <v-card-title class="headline">{{ billing_account.status == 0 ? 'Kích hoạt' : 'Gia hạn' }} tài khoản</v-card-title>
			            <v-divider></v-divider>
			            <v-card-text>
			                <v-form ref="form_billing_account" v-model="valid_bill" > 
		                        <v-select v-model="data_billing.plan" dense outlined :items="select_options.plans_select" @change="calTotal" :rules="rules.required" label="Gói tài khoản" >
		                        	
		                        </v-select>
		                        <v-select v-model="data_billing.total_month" dense outlined @change="calTotal" :items="select_options.months_select" :rules="rules.required" label="Thời gian">
		                        	
		                        </v-select> 
		                      
                                <v-textarea dense outlined
                                   
                                   v-model="data_billing.note"
                                    outlined
                                    label="Ghi chú"
                                    dense
                                   
                                ></v-textarea>
			                </v-form>
			                <v-divider></v-divider>
			                <br/>
                            <h3>
                                Tổng tiền: <strong>{{data_billing.billing_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ'}}</strong>
                                
                            </h3>
			            </v-card-text>
			            <v-divider></v-divider> 
			            <v-card-actions>
			              	<v-spacer></v-spacer>
			              	<v-btn color="primary darken-1" text @click="create_billing_account_dialog = false">Đóng</v-btn>
			              	<v-btn color="primary darken-1"    text @click="createBilling">Lưu</v-btn>  
			            </v-card-actions>
			        </v-card>
			        
			    </v-dialog> 
				<v-dialog v-model="create_account_dialog"   max-width="700"> 
			        <v-card>
			            <v-card-title class="headline">Thêm tài khoản</v-card-title>
			            <v-divider></v-divider>
			            <v-card-text>
			                <v-form ref="form_create_account" v-model="valid"> 
		                        <v-text-field v-model="data_account.account_name" :rules="rules.required" label="Tên tài khoản">
		                        	
		                        </v-text-field>
		                  		<!-- <v-select v-model="data_account.plan" :rule="rules.required" label="Gói tài khoản">
		                        	
		                        </v-select>
		                        <v-select v-model="data_account.time" :rule="rules.required" label="Thời gian sử dụng">
		                        	
		                        </v-select>
		                        <v-divider></v-divider> 
		                        <v-subheader>Lựa chọn thêm</v-subheader>
		                        <v-select v-model="data_account.user_addition">
		                        	
		                        </v-select>
		                        <v-select v-model="data_account.order_addition">
		                        	
		                        </v-select> -->
			                </v-form>
			            </v-card-text>
			            <v-divider></v-divider> 
			            <v-card-actions>
			              	<v-spacer></v-spacer>
			              	<v-btn color="primary darken-1" text @click="create_account_dialog = false">Đóng</v-btn>
			              	<v-btn color="primary darken-1" :disabled="!valid"  text @click="saveData">Lưu</v-btn>  
			            </v-card-actions>
			        </v-card>
			        
			    </v-dialog> 
		     	<v-card
			        class="mx-auto"
			        color="transparent"
			        min-width="100%"
			        outlined
		      	>
		      		<v-row>
		      			<v-col cols="12">
		      				<v-card-text>
			      				<h3>Lịch sử yêu cầu</h3>
				      			<v-simple-table   fixed-header  height="250px">
				      				<template v-slot:default>
								      	<thead>
									        <tr>
									        	<th class="text-left">
									            	Mã
									          	</th>
									          	<th class="text-left">
									            	Loại
									          	</th>
									          	<th class="text-left">
									            	Tài khoản
									          	</th>
									          	<th class="text-left">
									            	Plan
									          	</th>
									          	<th class="text-left">
									            	Thời hạn
									          	</th>
									          	<th class="text-left">
									            	Tông thanh toán
									          	</th>
									          	<th class="text-left">
									            	Trạng thái
									          	</th>
									          	<th class="text-left">
									            	Ngày tạo
									          	</th>
									        </tr>
								      	</thead>
								      	<tbody>
									        <tr
									          v-for="item in bill_his"
									          :key="item.id"
									        >
									        	<td>{{ item.billing_code }}</td>
									          	<td>{{ item.type_billing ?  bill_type[item.type_billing] : "" }}</td>
									          	<td>{{ item.account_name }}</td>
									          	<td>{{ item.plan ? 'Plan ' + item.plan : '' }}</td>
									          	<td>{{ item.total_month + ' Tháng'}}</td>
									          	<td>{{ item.billing_total}}</td>
									          	<td>{{ item.status == 1 ? 'Đã xác nhận' : 'Chờ xác nhận' }}</td>
									          	<td>{{ item.billing_date}}</td>
									        </tr>
								      	</tbody>
								    </template>
				      			</v-simple-table>
				      		</v-card-text>
			      		</v-col>
		      		</v-row>
			        <v-row
			        align="center"
			        justify="center">
				        <v-col  cols="12">
				        	<v-sheet
							    class="mx-auto"
							    color="transparent"
							    
							>
								<v-slide-group>
									<v-slide-item>
								        <v-card
								          color="#fff"
								          class="ma-4"
								          height="400"
								          width="250"
								          @click="createAccount()"
								        >	
								        <v-row class="text-center"
										      justify="center">
										      <v-col><v-icon  size="100" color="#5E35B1">mdi-plus-circle</v-icon></v-col>
									  	</v-row>
								        	
								        </v-card>
								    </v-slide-item>
								 	<v-slide-item
								        v-for="(account,key) in list_accounts"
								        :key="key"
								        v-slot:default="{ active, toggle }"
								      >
								        <v-card
								          color="#fff"
								          class="ma-4"
								          height="400"
								          width="250"
								          
								        >	<v-img
										      src="https://hungdv01.s3-ap-southeast-1.amazonaws.com/images/originals/GfxhzHpaxyr7YqdbaKq71DZEuMyK07KX7420oV1n.png"
										      height="100px"
										      dark
										    >
									          	<v-row
										            class="fill-height"
										          
									          	> 
										          	<v-card-title class="white--text pl-12 pt-12">
													  	<div class="">
													    	{{account.account_name}}
													  	</div>
													  </v-card-title>
												</v-row>
											</v-img> 
							          		<v-list two-line> 
										      	<v-list-item> 
											        <v-list-item-content>
											          	<v-list-item-title>Trạng thái</v-list-item-title>
											          	<v-list-item-subtitle>{{account_status[account.status]}}</v-list-item-subtitle>
											        </v-list-item-content> 
										      	</v-list-item>
										      	<v-list-item> 
											        <v-list-item-content>
											          	<v-list-item-title>Ngày hết hạn</v-list-item-title>
											          	<v-list-item-subtitle>{{account.end_time ? account.end_time : '~'}}</v-list-item-subtitle>
											        </v-list-item-content> 
										      	</v-list-item>
										      	<v-list-item> 
											        <v-list-item-content>
											        	<div class="btn-group text-left">
											        		<v-tooltip bottom v-if="[0].includes(account.status)"  >
															      <template v-slot:activator="{ on, attrs }">
															      	  <v-btn small  class="mx-2"  @click="selectAccount(account)"  dark color="primary"    v-bind="attrs"
															          v-on="on">
																	      	<span>Kích hoạt</span>
																	    </v-btn>  
															      </template>
															      <span>Kích hoạt</span>
														    </v-tooltip>
											        		<v-tooltip bottom v-if="[1,5,6].includes(account.status)"  >
															      <template v-slot:activator="{ on, attrs }">
															      	  <v-btn small  class="mx-2" fab  dark color="primary" @click="selectAccount(account)"   v-bind="attrs"
															          v-on="on">
																	      	<v-icon dark>mdi-import</v-icon>
																	    </v-btn>  
															      </template>
															      <span>Truy cập</span>
														    </v-tooltip> 
														    <v-tooltip bottom v-if="[1].includes(account.status)"  >
															      <template v-slot:activator="{ on, attrs }">
															      	  <v-btn small  class="mx-2" fab  dark color="primary"    v-bind="attrs"
															          v-on="on">
																	      	<v-icon dark>mdi-update</v-icon>
																	    </v-btn>  
															      </template>
															      <span>Gia hạn</span>
														    </v-tooltip>
														    <v-tooltip bottom v-if="[1].includes(account.status)"  >
															      <template v-slot:activator="{ on, attrs }">
															      	  <v-btn small  class="mx-2" fab  dark color="primary"    v-bind="attrs"
															          v-on="on">
																	      	<v-icon dark>mdi-database-arrow-up</v-icon>
																	    </v-btn>  
															      </template>
															      <span>Nâng cấp</span>
														    </v-tooltip>
											        	</div>
												        
											        </v-list-item-content> 
										      	</v-list-item>
										    </v-list> 
								        </v-card>
								    </v-slide-item>

								</v-slide-group>
							</v-sheet>
						</v-col>
					</v-row>
				</v-card>
  			</v-container>
  		</v-main>
	</v-app>	 
</template>
<script>  
  	import Loading from 'vue-loading-overlay'; 
	export default {
	    data() {
	        return {
	        	links_user: [
			        {
			          link: '/logout',
			          text: 'Đăng xuất'
			        },
		        
		      	],
		      	rules: {
	      		 	required:[ value => !!value || 'Trường bắt buộc'],
				    min:[ v => v.length >= 6 || 'Ít nhất 6 kí tự'],
		      	},
		      	bill_type:{
		      		1: 'Kich hoạt tài khoản',
		      		2: 'Gia hạn tài khoản',
		      		3: 'Nâng cấp tài khoản'
		      	},
		      	account_status: {
		      		0: 'Chưa kích hoạt',
		      		1: 'Đang hoạt động',
		      		2: 'Ngừng hoạt động',
		      		3: 'Chờ kích hoạt',
		      		4: 'Chờ xác nhận gia hạn',
		      		5: 'Chờ xác nhận nâng cấp',
		      		6: 'Chờ xác nhận gia hạn thêm'

		      	},
		      	bill_his: [],
		      	select_options: {
		      		plans_select: [
			      		{
			      			'value': 1,
			      			'fee': 0,
			      			'text': 'Plan 1 Free / 300 đơn hàng / 1 người dùng'
			      		},
			      		{

			      			'value': 2,
			      			'fee': 300,
			      			'text': 'Plan 2 300k / 1000 đơn hàng / 4 người dùng'
			      		},
			      		{
			      			'value': 3,
			      			'fee': 600,
			      			'text': 'Plan 3 600k / 3000 đơn hàng / 10 người dùng'
			      		},
			      		{
			      			'value': 4,
			      			'fee': 1000,
			      			'text': 'Plan 4 1000k / 10000 đơn hàng / 20 người dùng'
			      		},
			      		{
			      			'value': 5,
			      			'fee': 2000,
			      			'text': 'Plan 5 2000k / không giới hạn đơn hàng / 50 người dùng'
			      		} 
		      			
		      		],
		      		plans_select_fee:  {
		      			1: 0,
		      			2: 300000,
		      			3: 600000,
		      			4: 1000000,
		      			5: 2000000
		      		},
		      		 
		      		months_select: [
			      		{
			      			'value': 3,
			      			'text': '3 Tháng'
			      		},
			      		{
			      			'value': 6,
			      			'text': '6 Tháng'
			      		},
			      		{
			      			'value': 9,
			      			'text': '9 Tháng'
			      		},
			      		{
			      			'value': 12,
			      			'text': '12 Tháng'
			      		},
		      			

		      		],
		      	},
		      	data_billing:{
		      		type_billing: null, 
		      		billing_code: null, 
		      		billing_date: null, 
		      		account_id: null,
		      		note: null,
		      		billing_image: null,
		      		file: null,
		      		plan: null,
		      		status: 0,
		      		billing_total: 0, 
		      	},
		      	create_billing_account_dialog: false,
		      	billing_account: {},
		      	isLoading: false,
                fullPage: true, 
		      	valid: true,
		      	valid_bill: true,
		      	create_account_dialog: false,
		      	list_accounts:[],
		      	data_account: {
		      		account_name: '', 
		      	},
		      	draw: 0
	        }
	    },
	    watch:{
	    	draw:{
	  			handler(){
	  				 
	  				this.loadData()
			        .then(data => {
			          this.list_accounts = data.items 
			          this.bill_his = data.bill_his;
			        })
	  			},
	  			deep:true
	  		}, 
	    },
	    mounted () {
	      	this.loadData()
	        .then(data => {
	          this.list_accounts = data.items 
	          this.bill_his = data.bill_his;
	        })
	    },
	    components:{  
		  	Loading
	  	},
	    methods:{
	    	calTotal: function(){
	    		var total = 0;
	    		if(this.data_billing.type_billing && this.data_billing.total_month){
	    			var plan_fee = this.select_options.plans_select_fee[this.data_billing.plan];
	    		 
	    			var month = this.data_billing.total_month; 
	    			total = plan_fee * month; 
	    		}
	    		this.data_billing.billing_total = total;
	    		
	    	},
	    	createBilling: function(){
	    		 
	    		var self = this;

	    		this.$refs.form_billing_account.validate();
               
                var self = this;
                setTimeout(function(){
                    if(self.valid_bill == false){
                        return false;
                    }
                    self.isLoading = true;
                   	self.axios.post('/account/createbill',self.data_billing)
	                    .then(function(response){
	                        self.isLoading = false;
	                        self.reloadData(); 
	                        self.create_billing_account_dialog = false;
	                    }); 
                },100);

	    		
	    	},
	    	createAccount: function(){
	    		this.create_account_dialog = true;
	    	},
	    	selectAccount: function(account){
	    		if(account.status == 1){
	    			window.location.href = '/account/setsession/'+ account.account_id;
	    			return;
	    		}
	    		if(account.status == 0){
	    			this.create_billing_account_dialog = true;
	    			this.billing_account = account;
	    			this.data_billing = {
			      		type_billing: 1, 
			      		billing_code: null, 
			      		billing_date: null, 
			      		account_id: account.account_id,
			      		note: null,
			      		billing_image: null,
			      		file: null,
			      		plan: null,
			      		status: 0,
			      		billing_total: 0, 
			      	}
	    		}
	    		
	    	},
	    	saveData: function(){

	    		var self = this;

	    		this.$refs.form_create_account.validate();
               
                var self = this;
                setTimeout(function(){
                    if(self.valid == false){
                        return false;
                    }
                    self.isLoading = true;
                   	self.axios.post('/account/create',{data:self.data_account})
                    .then(function(response){
                        self.isLoading = false;
                        self.reloadData();
                        self.$toastr.s(
                                'Tạo thành công'
                                
                            );
                        self.create_account_dialog = false;
                    });
                },100); 
	    	},
	    	reloadData: function(){
	    		 this.draw = this.draw + 1;
	    	},
	    	loadData () { 
		        var self = this;
		        return new Promise((resolve, reject) => {

		          	 
		          	this.axios.post('/user/useraccount')
	                .then(function(response){ 
	                    let items = response.data.items;  
	                    var bill_his = response.data.bill_his;
			            resolve({
			              items,bill_his 
			            })
	                }).catch(error => {
	                   // alert('Xảy ra lỗi  load lại page')
	                   
	                });
		           
		        })
	      	}, 
	    }
	    
	}
 </script>
 <style type="text/css">
 	.theme--light.v-application.account_background{
	    background-color: #1976D2;
	    background-image: linear-gradient(35deg, #5E35B1 0%, #fff 50%, #1976D2 75%);
	    color: white;
	    opacity: 0.95;
 	}
 </style>