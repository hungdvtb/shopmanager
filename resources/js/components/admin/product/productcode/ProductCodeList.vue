<template> 
	<div class="row">
		<loading :active.sync="isLoading"  
                    :is-full-page="fullPage"></loading>
		<div class="col-md-5">
			<h4>Danh sách mã</h4>
		 
				<data-table
			    :url="url"
			    ref="attribute_table"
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
		                    		class="btn bg-purple" v-on:click="create({})">Tạo mới</button>
		                    </div>
		                </div>
		                <br/>

		            </div>
				</data-table>
		 
			<productcode-form-create ref="from_create" :modal_id="modal_edit_id"></productcode-form-create>
		</div>
		 
	</div> 
		 
</template>
 <script> 
 	import Loading from 'vue-loading-overlay';
    import 'vue-loading-overlay/dist/vue-loading.css'; 
 	import FormCreate from './FormCreate.vue';
 	import ButtonAction from './Button.vue';   
  
 	 
	export default {
	    data() {
	        return { 
	        	tableScrollOption: {
	        		height:'calc(100vh - 200px)',
                    size:0
	        	},
	        	tableScrollOption2: {
	        		height:'calc(100vh - 200px)',
                    size:0
	        	},
	        	isLoading: false,
                fullPage: true, 
	        	show_detail: false,
	        	filters: {
	                isActive: '',
	            },
	            modal_edit_id: 'form_create_code',
	            url: '/admin/productcode/list',
	            perPage: ['5', '10', '15'],
	            orderBy: 'id',
	            orderDir: 'desc',
	           	seletedRole: {},
	            columns: [
	            {
	                label: 'Tên kiểu mã',
	                name: 'title', 
	                width: 30,
	                filterable: true,
	                orderable: true,
	            },
	            {
	                label: 'Mã',
	                name: 'code', 
	                filterable: true,
	                 width: 30,
	                orderable: true,
	            },
	            {
	                label: 'Số bắt đầu',
	                name: 'start', 
	                width: 20,
	                filterable: true,
	                orderable: true,
	            }, 
	            {
	            	label: '' ,
	                name: '<i class="fas fa-fw  fa-edit "></i>', 
	                filterable: false,
	            
	                component: ButtonAction,
	                event: "click",
	                handler: this.showDetail,
	                classes: { 
	                    'btn': true,
	                    'bg-purple': true,
	                    'btn-sm': true,
	                } 
	            },
	             
	            ]
	        }
	    },
	    components: {   
	     	'productcode-form-create': FormCreate,
	     	ButtonAction,
	     	Loading 
	    },
	    methods: {
	    	showDetail: function(data){
	    	  	this.$refs.from_create.setData(data);
	    	  	$('#'+this.modal_edit_id).modal('show');
	    	},
	    	test: function(){
	    		this.columns.push({
            		label: 'test' ,
	                name: 'created_at', 
	                 width: 20,
	                
	            
	                filterable: false 
	            });
	    	},
	    	create: function(){
	    		this.$refs.from_create.setData({
	    			id:'',
	    			code: '',
	    			title:'',
	    			start: 0

	    		});
	    	 	$('#'+this.modal_edit_id).modal('show');
	    	},
	    	drawTable: function(){
	    		this.$refs.attribute_table.getData(); 
	    	} 
	    }
	}
 </script>