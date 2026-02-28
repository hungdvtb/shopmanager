<template>
	<v-container>
		<loading :active.sync="isLoading" :is-full-page="fullPage"></loading>
		<v-dialog v-model="form_user"   max-width="700">
	        <v-card>
	            <v-card-title class="headline">Thêm người dùng</v-card-title>
	            <v-divider></v-divider>
	            <v-card-text>
	                <v-form ref="form" v-model="valid">
                        <v-text-field
					      v-model="data_form.email" dense
					      :rules="rules.emailRules"
					      label="E-mail"
					      outlined
					        :append-outer-icon="'mdi-send'"
					        @click:append-outer="checkEmail"
					        @change="needCheck"
					      required
					    ></v-text-field>
                        <div v-show="isCheck">

                        	<div v-if="createNew">
		                         <v-alert
								      outlined dense
								      type="success"
								      text
								    >
								    	<div class="title">
									        Người dùng với email trên chưa tồn tại
								      	</div>
		                          		<div>Có thể tạo và thêm vào danh sách người dùng</div>
							    </v-alert>
							    <v-text-field
							      v-model="data_form.name" outlined dense
							      :rules="[rules.required,rules.min]"
							      label="Tên người dùng"
							      required
							    ></v-text-field>
							    <v-text-field
							      v-model="data_form.password" outlined dense
							      :rules="[rules.required,rules.min]"
							      type="password"
							      label="Mật khẩu"
							      required
							    ></v-text-field>

		                    </div>
		                    <v-alert
								      outlined dense
								      type="success"
								      text v-show="!createNew"
								    >
								    	<div class="title">
									        Người dùng với email đã tồn tại
								      	</div>
		                          		<div>Có thể thêm vào danh sách người dùng</div>
							    </v-alert>
		                    <v-select item-text="label" item-value="name"   outlined :items="allRoles" dense v-model="data_form.role" :rules="[rules.required]" required label="Quyền hạn"></v-select>
                        </div>
	                </v-form>
	            </v-card-text>
	            <v-divider></v-divider>
	            <v-card-actions>
	              <v-spacer></v-spacer>
	              <v-btn color="primary darken-1" text @click="form_user = false">Đóng</v-btn>
	              <v-btn color="primary darken-1" :disabled="!isCheck || !valid"  text @click="saveData">Lưu</v-btn>
	            </v-card-actions>
	        </v-card>

	    </v-dialog>
		<v-row>
			<v-col cols="7">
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

			      	height="calc(100vh - 220px)"
			      	class="elevation-1"
			      	:footer-props="{
				       	itemsPerPageOptions: [
					       		 30,50
					       ] }">
			    	<template v-slot:top>

			    		<v-card-title>
					      	<div class="btn-group text-right">
						  		<v-tooltip bottom >
								      <template v-slot:activator="{ on, attrs }">
								      	  <v-btn small  class="mx-2" fab dark color="primary"  @click="createUser()"  v-bind="attrs"
								          v-on="on">
										      	<v-icon dark>mdi-plus</v-icon>
										    </v-btn>
								      </template>
								      <span>Tạo nguời dùng</span>
							    </v-tooltip>
							    <v-btn small  class="mx-2" fab  dark  color="primary" @click="drawTable()"  >
							      	<v-icon dark>mdi-reload</v-icon>
							    </v-btn>
							</div>
							<v-spacer></v-spacer>
							<v-text-field
						        v-model="search"
						        append-icon="mdi-magnify"
						        label="Tìm kiếm"
						        single-line
						        hide-details
						      ></v-text-field>
						</v-card-title>
						<v-card-text>
						</v-card-text>
				    </template>
			     	<template v-slot:item.status="{ item }">
       				 	<v-switch
					      v-model="item.status"
					      @change="changeStatus(item)"
					      :true-value="1"
					      :false-value="0"
					      :disabled="current_user_id == item.user_id"
					    ></v-switch>
      				</template>
      				<template v-slot:item.role_name="{ item }">
       				 	<v-select
                            v-model="item.role_code" :disabled="current_user_id == item.user_id"
                            :items="allRoles"    hide-details
                            dense
                      	 	item-text="label"
					        item-value="name"

                            outlined
                          @change="changeRole(item)"
                          ></v-select>
      				</template>
			    </v-data-table>
			</v-col>
			<v-col cols="5">
			 	<rule-list></rule-list>
			</v-col>
		</v-row>
	</v-container>
</template>
<script>
 	import draggable from "vuedraggable";
 	import Loading from 'vue-loading-overlay';
 	import {_} from 'vue-underscore';
 	import RuleList from './RuleList.vue';
	export default {
	    data() {
		    return {
		    	current_user_id: window.account_setting.current_user.id,
		    	isLoading: false,
                fullPage: true,
                isCheck :false,
                allRoles: [],
                valid: true,
                createNew: false,
		    	rules: {
		    		emailRules: [
				        v => !!v || 'Email là bắt buộc',
				        v => /.+@.+\..+/.test(v) || 'Email phải đúng định dạng',
				      ],
				    required: value => !!value || 'Trường bắt buộc',
				    min: v => v.length >= 6 || 'Ít nhất 6 kí tự',

		    	},

		    	form_user: false,
		    	data_form:{
		    		email: '',
		    		name: '',
		    		password:'',
		    		repassword: '',
		    		role:'',
		    		id:null,
		    		is_new: true

		    	},
		    	data_form_default:{
		    		email: '',
		    		name: '',
		    		password:'',
		    		repassword: '',
		    		role:'',
		    		id:null,
		    		is_new: true
		    	},
		    	totalDesserts: 0,
		    	zoomfull: false,
		    	dialog: false,
		        desserts: [],
		        search: null,
		        sortBy: 'id',
		        draw: 0,
        		sortDesc: true,
		        loading: true,
		        searchTimeout: {},
		        filters: {},
		        options: {},
		        selected: [],
		        headers: [
		          	{
		          		'text': 'ID',
		          		'value': 'id',
		          		'sortable': false,
		          		'width': 50
		          	},
		          	{
		          		'text': 'Tên',
		          		'sortable': false,
		          		'value': 'name'
		          	},
		          	{
		          		'text': 'Email',
		          		'sortable': false,
		          		'value': 'email'
		          	},
		          	{
		          		'text': 'Quyền hạn',
		          		'sortable': false,
		          		'value': 'role_name'
		          	},
		          	{
		          		'text': 'Trạng thái',
		          		'sortable': false,
		          		'value': 'status'
		          	}

		        ],
		    }
	  	},
	  	computed: {
            useOption: function(){
                return this.attribute_type == 'select' || this.attribute_type == 'multiselect';
            }
        },
	  	watch: {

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
	  		changeRole: function(user){
	    		var self = this;
	    		this.axios.post('/admin/role/changeroleuser',{user_id: user.user_id,role: user.role_code})
                    .then(function(response){
                          self.$toastr.s(
                            "Quyền người dùng " + response.data.name + " được đổi thành : "+ response.data.roles[0].label
                        );
                        self.drawTable();
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
	    	},
	  		changeStatus: function(user){
	    		var self = this;

	    		this.axios.post('/admin/role/changestatus',{user_id: user.user_id,status: user.status})
                    .then(function(response){

                        if(response.data.error){
                            self.$toastr.w(
                                response.data.message
                            );
                            return;
                        }
                    	var stt = user.status == 1 ? 'Kích hoạt' : 'Vô hiệu hóa';
                         self.$toastr.s(
                            "Trạng thái nguời dùng '" + user.name + "' được đổi thành : " +stt
                        );
                    }).catch(error => {
                        self.$toastr.w(
                            'Xảy ra '
                        );

                });
	    	},
	  		checkEmail: function(){
	  			if(!this.data_form.email){
	  				return false;
	  			}
	  			this.isLoading = true;
                var self = this;

                this.axios.post('/admin/role/checkuser',{email: this.data_form.email})
                .then(function(response){
                    self.isLoading = false;
                    var status = response.data.status;

                    if(status == 1){
                        self.$toastr.w(
                            "Người dùng đã có trong danh sách"
                        );
                    }
                    if(status == 2){
                        self.isCheck = true;
                        self.allRoles = response.data.all_role;
                        self.data_form.is_new = false;
                    }
                    if(status == 3){
                         self.createNew = true;
                         self.data_form.is_new = true;
                         self.isCheck = true;
                         self.allRoles = response.data.all_role;
                    }

                }).catch(error => {
                    console.log(error);
                    self.isLoading = false;

                });
	  		},
	  		drawTable: function(){
		  		this.draw = this.draw + 1;
		  	},
	  		saveData: function(){
	  			this.$refs.form.validate();
                var self = this;

                setTimeout(function(){
                    if(self.valid == false){
                        return false;
                    }
                    self.isLoading = true;

                    self.axios.post('/admin/role/adduser',self.data_form)
                    .then(function(response){lỗi
                        if(response.data.error){
                            self.$toastr.w(
                                response.data.message
                            );
                            return;
                        }
                        self.isLoading = false;
                        self.form_user = false;
                      	self.drawTable()
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;
                        self.$toastr.w(
                            'Xảy ra lỗi'
                        );
                });

                },100);

            },
	  		needCheck: function(){
                this.isCheck = false;
                this.createNew = false;
            },
            createUser:function(){
	  			var data_form = JSON.parse(JSON.stringify(this.data_form_default));
	  			this.data_form = data_form;
	  			this.form_user = true;
	  		},
		  	loadData () {
		        this.loading = true
		        var self = this;

		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options
		          	this.options['search'] = this.search;

		          	this.axios.post('/admin/role/accountuser', this.options )
                    .then(function(response){
                        self.loading = false;
                        var data = response.data;
                        let items = response.data.items;
                        let total = response.data.total;
                        self.allRoles  = response.data.allRoles;
			            resolve({
			              items,
			              total
			            })
                    }).catch(error => {
	                   // alert('')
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
		  	RuleList
	  	},
	  	created: function(){

	  	}

	}
 </script>
 <style scoped>
 	.col-xl, .col-xl-auto, .col-xl-12, .col-xl-11, .col-xl-10, .col-xl-9, .col-xl-8, .col-xl-7, .col-xl-6, .col-xl-5, .col-xl-4, .col-xl-3, .col-xl-2, .col-xl-1, .col-lg, .col-lg-auto, .col-lg-12, .col-lg-11, .col-lg-10, .col-lg-9, .col-lg-8, .col-lg-7, .col-lg-6, .col-lg-5, .col-lg-4, .col-lg-3, .col-lg-2, .col-lg-1, .col-md, .col-md-auto, .col-md-12, .col-md-11, .col-md-10, .col-md-9, .col-md-8, .col-md-7, .col-md-6, .col-md-5, .col-md-4, .col-md-3, .col-md-2, .col-md-1, .col-sm, .col-sm-auto, .col-sm-12, .col-sm-11, .col-sm-10, .col-sm-9, .col-sm-8, .col-sm-7, .col-sm-6, .col-sm-5, .col-sm-4, .col-sm-3, .col-sm-2, .col-sm-1, .col, .col-auto, .col-12, .col-11, .col-10, .col-9, .col-8, .col-7, .col-6, .col-5, .col-4, .col-3, .col-2, .col-1{
	padding: 0 12px;
}
 	.v-input--selection-controls{
 		margin-top: 0;
 	}
 </style>
