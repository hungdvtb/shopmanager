<template> 
	<div class="row">
		<loading :active.sync="isLoading"  
                    :is-full-page="fullPage"></loading>
		<div class="col-md-3">
			<h4>Danh sách thuộc tính</h4>
		 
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
		                    		class="btn bg-purple" v-on:click="createAttribute({})">Tạo mới</button>
		                    </div>
		                </div>
		                <br/>

		            </div>
				</data-table>
		 
			<attribute-form-create :modal_id="modal_edit_id"></attribute-form-create>
		</div> 
		<div class="col-md-3">
			<h4>Sắp xếp</h4>
			<attribute-group ref="attribute_order"></attribute-group>
		</div>
		<div class="col-md-3" > 
			<h4>Thuộc tính gốc</h4>
			<table class="table table-bordered">
              	<thead>                  
                    <tr>
                      	<th>Tên</th>
                      	<th>Hiện lọc</th>
                      	<th>Hiện bảng</th>
                 	 	
                    </tr>
              	</thead>
              	<tbody>
                    <tr v-for="(attr,code ) in base_attr" :key="code">
                    	<td><input class="form-control"  v-model="attr.label"></td>
                    	<td><input type="checkbox" v-model="attr.show_on_filter"></td>
                    	<td><input type="checkbox"    v-model="attr.show_on_list"></td>
                    </tr>
              	</tbody>
            </table> 
            <br/>
            <button class="btn bg-purple" @click="savebaseattribute">Lưu</button>

		</div>
		<div class="col-md-3" v-show="show_detail"> 
			<attribute-detail  ref="attribute_detail" ></attribute-detail> 
		</div>
	</div> 
		 
</template>
 <script> 
 	import Loading from 'vue-loading-overlay';
    import 'vue-loading-overlay/dist/vue-loading.css';
 	import AttributeDetail from './AttributeDetail.vue';
 	import FormCreateAttribute from './FormCreateAttribute.vue';
 	import ButtonAction from './../../Button.vue';   
 	import AttributeGroup from './AttributeGroup';
 	import StatusAttribute from './StatusAttribute.vue';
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
                base_attr: window.base_attribute,
	        	show_detail: false,
	        	filters: {
	                object_type: window.object_type,
	            },
	            modal_edit_id: 'form_create_attribute',
	            url: '/admin/objectattribute/list',
	            perPage: ['5', '10', '15'],
	            orderBy: 'id',
	            orderDir: 'desc',
	           	seletedRole: {},
	            columns: [
	            {
	                label: 'Tên thuộc tính',
	                name: 'attribute_label', 
	                width: 30,
	                filterable: true,
	                orderable: true,
	            },
	            {
	                label: 'Mã  thuộc tính',
	                name: 'attribute_code', 
	                filterable: true,
	                 width: 30,
	                orderable: true,
	            },
	            {
	                label: 'Sắp xếp',
	                name: 'order', 
	                 width: 20,
	                filterable: true,
	                orderable: true,
	            },
	            {
            		label: 'Kích hoạt' ,
	                name: 'enable', 
	                 width: 20,
	                component: StatusAttribute,
	            
	                filterable: false 
	            },
	            {
	            	label: '' ,
	                name: '<i class="fas fa-fw  fa-pencil-alt "></i>', 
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
	     	'attribute-detail': AttributeDetail,
	     	'attribute-form-create': FormCreateAttribute,
	     	ButtonAction,
	     	Loading,
	     	StatusAttribute,
	     	'attribute-group': AttributeGroup
	    },
	     
	    methods: {
	    	savebaseattribute(){
	    		var self = this;
	    		this.axios.post('/admin/objectattribute/savebaseattribute',{data:self.base_attr,type: window.object_type})
                .then(function(response){ 
                	self.$toastr.s(
                                'Lưu thành công'
                            );
                });
	    	},
	    	showDetail: function(data){
	    		var self = this;
	    		self.isLoading  = true;
	    		var attribute_id = data.id; 
	    		this.axios.post('/admin/objectattribute/getdata',{'attribute_id': attribute_id})
	                .then(function(response){ 
	                	let attribute_detail = response.data;
	                 
	             		self.$refs.attribute_detail.setData(attribute_detail);
	             		self.isLoading = false;
	    			 	self.show_detail = true;                      
	                }).catch(error => { 
	                    self.isLoading = false;
	                    self.$toastr.w(
                                'Có lỗi kiểm tra lại'
                            );
	                });
	    		
	     
	    	},
	    	test: function(){
	    		this.columns.push({
            		label: 'test' ,
	                name: 'created_at', 
	                 width: 20,
	                
	            
	                filterable: false 
	            });
	    	},
	    	createAttribute: function(){
	    	 	$('#'+this.modal_edit_id).modal('show');
	    	},
	    	drawTable: function(){
	    		this.$refs.attribute_table.getData();
	    		this.$refs.attribute_order.loadData();
	    	} 
	    }
	}
 </script>