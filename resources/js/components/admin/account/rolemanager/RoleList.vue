<template>
	<div> 
		<div class="row">
			<div class="col-md-5">
			 	<user-list></user-list>
			</div>
			<div class="col-md-3">
				<h4>Danh sách phân quyền</h4>
				<div v-slimscroll="tableScrollOption">
					<data-table
				    :url="url"
				    ref="roles_table"
				    :order-by="orderBy"
				    :columns="columns"
				    :debounce-delay="500"
				    :filters="filters" 
				    :order-dir="orderDir"
				    :per-page="perPage"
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
			                    		class="btn bg-purple" v-on:click="editRole({})">Tạo mới</button>
			                    </div>
			                </div>
			                <br/>

			            </div>
					</data-table>
				</div>
			</div>
			<div class="col-md-4">
				<h4>Chi tiết phân quyền</h4> 
				<role-detail  ref="role_detail" :show="show_detail"></role-detail>
			</div>
		</div> 
		<form-edit  :modal_id="modal_edit_id"></form-edit>
	 	
	</div> 
</template>
 <script > 
 	import ButtonAction from './../../../Button.vue';   
 	import FormEdit from './EditFormRole.vue';
 	import RoleDetail from './RoleDetail.vue';
 	import UserList from './UserList.vue';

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
	            modal_edit_id: 'form_edit_role',
	            url: '/admin/role/rolelist',
	            perPage: ['5', '10', '15'],
	            orderBy: 'id',
	            orderDir: 'desc',
	           	seletedRole: {},
	            columns: [
	            {
	                label: 'ID',
	                name: 'id', 
	                width: 15,
	                filterable: true,
	                orderable: true,
	            },
	             {
	                label: 'Tên quyền',
	                name: 'label', 
	                filterable: true,
	                orderable: true,
	            }, 
	            {
	            	label: '' ,
	                name: '<i class="fas fa-fw  fa-share "></i>', 
	                filterable: false,
	                width: 20,
	                component: ButtonAction,
	                event: "click",
	                handler: this.showDetail,
	                classes: { 
	                    'btn': true,
	                    'bg-purple': true,
	                    'btn-sm': true,
	                } 
	            },
	            {
	            	label: '' ,
	                name: '<i class="fas fa-fw  fa-trash "></i>', 
	                width: 10,
	                filterable: false,
	                component: ButtonAction,
	                event: "click",
	                handler: this.removeRole,
	                classes: { 
	                    'btn': true,
	                    'btn-danger': true,
	                    'btn-sm': true,
	                } 
	            } 
	             
	            ]
	        }
	    },
	    components: { 
	     	ButtonAction,
	     	'form-edit': FormEdit,
	     	'role-detail': RoleDetail,
	     	'user-list': UserList
	    },
	    methods: {
	    	showDetail: function(data){
	    		this.$refs.role_detail.setData(data);
	    		this.show_detail = true;
	    		this.drawRoleDetail();
	    	},
	        editRole(data) {
	            $('#'+this.modal_edit_id).modal('show');
	        },
	        drawTable(){
	        	this.$refs.roles_table.getData();
	        },
	        drawRoleDetail(){
	        	this.$refs.role_detail.drawTable();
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