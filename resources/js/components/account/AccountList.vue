<template>
	<div> 
	 	<data-table
	    :url="url"
	    ref="account_table"
	    :order-by="orderBy"
	    :columns="columns"
	    :order-dir="orderDir"
	    :filters="filters" 
	    :per-page="perPage">
 			<div slot="filters" slot-scope="{ tableData = {}, perPage = [] }" class="">
                <div class="row">
                   
                    <div class="col-md-1">
                        <select
                            v-model="tableData.length"
                            class="form-control">
                            <option
                                :key="index"
                                :value="records"
                                v-for="(records, index) in perPage">{{records}}</option>
                        </select> 
                    </div> 
                    <div class="col-md-4">
                        <select
                            v-model="tableData.filters.isActive"
                            class="form-control">
                            <option value="">Tất cả</option>
                            <option value="1">Kích hoạt</option>
                            <option value="0">Ngừng</option>
                        </select> 
                    </div> 
                    <div class="col-md-4">
                    	<input
                            placeholder="Tìm kiếm"
                            v-model="tableData.search"
                            class="form-control"/>
                    </div> 
                    <div class="col-md-2">
                    	<button 
                    		class="btn btn-primary" 
                    		data-toggle="modal"
                    		data-target="#modal_form_account">New</button>
                    </div>
                </div>
                <br/>

            </div>
		</data-table> 
		<form-edit></form-edit>
	</div> 
</template>
 <script > 
 	import StatusAccount from './StatusAccount.vue';  
 	import AccountButton from './AccessButton.vue';
 	import ModalFormCreateAccount from './ModalFormCreateAccount';
	export default {
	    data() {
	        return {
	        	filters: {
	                isActive: '',
	            },
	            url: 'user/useraccount',
	            perPage: ['5', '10', '15'],
	            orderBy: 'accounts.id',
	           	orderDir: 'desc',
	            columns: [
	             {
	                label: 'Name',
	                name: 'account_name',
	                columnName: 'accounts.account_name',
	                filterable: true,
	                orderable: true,
	            },
	            {
	                label: 'Status',
	                name: 'status',
	                columnName: 'accounts.status',
	                filterable: true,
	                component: StatusAccount,
	                orderable: true,
	            }, 
	            {
	            	label: '' ,
	                name: 'CHỌN', 
	                filterable: false,
	                component: AccountButton,
	                event: "click",
	                handler: this.chooseAccount,
	                classes: { 
	                    'btn': true,
	                    'btn-primary': true,
	                    'btn-sm': true,
	                } 
	            }
	            //  ,
	            // {
	            // 	label: '' ,
	            //     name: 'Xoá', 
	            //     filterable: false,
	            //     component: AccountButton,
	            //     event: "click",
	            //     handler: this.removeAccount,
	            //     classes: { 
	            //         'btn': true,
	            //         'btn-primary': true,
	            //         'btn-sm': true,
	            //     } 
	            // }   
	             
	            ]
	        }
	    },
	    components: { 
	     	AccountButton,
	    	StatusAccount,
	    	'form-edit': ModalFormCreateAccount
	    },
	    methods: {
	        chooseAccount(data) {
	            window.location.href = '/account/setsession/'+ data.account_id;
	        },
	        drawTable(){
	        	this.$refs.account_table.getData();
	        },
	        newAccount(){

	        },
	        removeAccount(data){
	        	var self = this;
	        	this.axios.delete('/account/remove/'+data.account_id)
                    .then(function(response){
                        self.drawTable();
                    });
	        }
	    },
	}
 </script>