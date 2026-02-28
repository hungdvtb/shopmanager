<template>
	<div>  
		<h4>Danh sách người dùng</h4>
		<div v-slimscroll="tableScrollOption">
			<data-table
		    :url="url"
		    ref="account_user_table"
		    :order-by="orderBy"
		    :columns="columns"
		    :debounce-delay="500"
		    :filters="filters" 
		    :per-page="perPage"
		    :order-dir="orderDir"
		    @loading="isLoading = true"
	        @finishedLoading="isLoading = false">
	 			<div slot="filters" slot-scope="{ tableData = {}, perPage = [] }" class="">
	                <div class="row">
	                   
	                    <div class="col-md-2">
	                        <select
	                            v-model="tableData.length"
	                            class="form-control">
	                            <option
	                                :key="index"
	                                :value="records"
	                                v-for="(records, index) in perPage">{{records}}</option>
	                        </select> 
	                    </div>  
	                    <div class="col-md-6">
	                    	<input
	                            placeholder="Tìm kiếm"
	                            v-model="tableData.search"
	                            class="form-control"/>
	                    </div> 
	                    <div class="col-md-4">
	                    	<button 
	                    		class="btn bg-purple" v-on:click="addUser()">Tạo/Thêm</button>
	                    </div>
	                </div>
	                <br/>

	            </div>
			</data-table>
		</div>  
		<add-user :modal_id="modal_edit_id" ></add-user>
	</div> 
</template>
 <script > 
 	import ButtonAction from './../../../Button.vue';   
 	import addUser from './AddUser.vue';
 	import StatusUser from './StatusUser.vue';
 	import ColumnRole from './UserRoleColumn.vue';
	export default {
	    data() {
	        return { 
	        	tableScrollOption: {
	        		height:'calc(100vh - 200px)',
                    size:0
	        	},
	        	show_detail: false,
	        	filters: {
	                isActive: '',
	            },
	            modal_edit_id: 'form_edit_user',
	            url: '/admin/role/accountuser',
	            perPage: ['5', '10', '15'],
	            orderBy: 'user_accounts.id',
	           	seletedRole: {},
	           	orderDir: 'desc',
	            columns: [
		            {
		                label: 'Tên tài khoản',
		                name: 'name', 
		                columnName: 'users.name',
		                width: 30,
		                filterable: true,
		                orderable: true,
		            },
		             {
		                label: 'Email',
		                name: 'email', 
		                columnName: 'users.email',
		                filterable: true,
		                orderable: true,
		            }, 
		            {
		            	label: 'Quyền' ,
		            	name: 'role_name',
		                columnName: 'roles.name', 
		                component: ColumnRole,
		                filterable: false 
		            },
		            {
		            	label: 'Trạng thái' ,
		                name: 'status', 
		                component: StatusUser,
		                width: 15,
		                filterable: false 
		            } 
	             
	            ]
	        }
	    },
	    components: { 
	     	ButtonAction,
	     	StatusUser,
	     	ColumnRole,
	     	'add-user':addUser 
	    },
	    methods: {
	    	 
	        addUser() { 
	            $('#'+this.modal_edit_id).modal('show');
	        },
	        drawTable(){
	        	this.$refs.account_user_table.getData();
	        },
	        drawRoleTable(){
	        	this.$parent.drawTable(); 
	        },
	        drawDetailRoleTable(){
	        	this.$parent.drawRoleDetail();
	        },
	        removeRole(){ 
	        	var self = this;
	        	this.axios.delete('/admin/account/removerole'+data.id)
                    .then(function(response){
                        self.drawTable();
                    });
	        } 
	    },
	}
 </script>