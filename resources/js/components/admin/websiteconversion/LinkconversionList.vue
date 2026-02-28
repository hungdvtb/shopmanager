<template>
	<v-card> 
		<v-dialog v-model="dialog_delelte" persistent max-width="290"> 
		      <v-card>
		        <v-card-title class="headline">Xác nhận</v-card-title>
		        <v-card-text>
		         	<v-text-field
	                v-model="reason"    
	                label="Lý do"   
	            ></v-text-field></v-card-text>
		        <v-card-actions>
		          <v-spacer></v-spacer>
		          <v-btn color="green darken-1" text @click="dialog_delelte = false">Huỷ</v-btn>
		          <v-btn color="green darken-1" :disabled="!reason.length" text @click="removeSelected()">Xác nhận</v-btn>
		        </v-card-actions>
		      </v-card>
	    </v-dialog>
	    <v-dialog v-model="dialog_tag" persistent max-width="290"> 
		      <v-card>
		        <v-card-title class="headline">Thêm Tag</v-card-title>
		        <v-card-text>
		         	<v-text-field
	                v-model="new_tag"    
	                label="Tag mới"   
	            ></v-text-field></v-card-text>
		        <v-card-actions>
		          <v-spacer></v-spacer>
		          <v-btn color="green darken-1" text @click="dialog_tag = false">Huỷ</v-btn>
		          <v-btn color="green darken-1" :disabled="!new_tag.length" text @click="savetag()">Lưu</v-btn>
		        </v-card-actions>
		      </v-card>
	    </v-dialog>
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
	      	height="calc(100vh - 500px)"
	      	class="elevation-1"
	      	:footer-props="{
		       itemsPerPageOptions: [
		       	10,30,50
		       ]
	    	}"

	    >
	 
			 
		<template v-slot:top>
			<v-form ref="form"
                    v-model="valid"
                     >
			<v-card-title>
				
					<v-row>
						<v-col cols="4">
							<v-text-field
								v-model="data_form.link"
								dense
								label="Link"

							></v-text-field>
						</v-col>
						<v-col cols="3">
							<v-autocomplete
					            v-model="data_form.sku"
					            :items="list_product"
					             
					            dense
					            chips
					            small-chips
					            label="Sản phẩm"
					            
					          ></v-autocomplete>
						</v-col>
						<v-col cols="3">
							<v-autocomplete
					            v-model="data_form.tag"
					            :items="all_tag"
					             
					            dense
					            chips
					            small-chips
					            label="Tag"
					            multiple
					          ></v-autocomplete>
						</v-col>
						<v-col cols="2">
							<v-btn small  class="mx-2" fab dark color="primary" @click="addtag()" alt="Thêm tag" >
						      	<v-icon dark>mdi-tag-outline</v-icon>
						    </v-btn>
							<v-btn small  class="mx-2" fab dark color="primary" @click="savedata()" alt="Lưu" >
						      	<v-icon dark>mdi-content-save-all</v-icon>
						    </v-btn> 
						</v-col>
					</v-row>
				
			</v-card-title>
			</v-form>
			<v-card-title>
		      	<div class="btn-group text-right">
		      		<v-btn small  class="mx-2" fab :dark="selected.length > 0" color="primary" @click="confirmRemove()" :disabled="!selected.length" >
				      	<v-icon dark>mdi-delete</v-icon>
				    </v-btn> 
				</div> 
				
				<v-spacer></v-spacer>
				<v-autocomplete
		            v-model="tag_filter"
		            :items="all_tag"  
		            chips
		            small-chips
		            label="Lọc tag" 
		            multiple
		          ></v-autocomplete>
				<v-text-field
			        v-model="search" 
			        label="Tìm kiếm nhanh"
			       
			      ></v-text-field>
			</v-card-title> 
	    </template>
	    </v-data-table>
	</v-card> 
</template>
</template>
<script>  
 	import draggable from "vuedraggable"; 
 	import {_} from 'vue-underscore';
	export default {
	    data() {
		    return { 
		    	valid: true,
		    	data_form:{
		    		'link':'',
		    		'sku':'',
		    		'tag':[]

		    	},
		    	new_tag:'',
		    	dialog_tag: false,
		    	list_product: [],
		    	all_tag:[],
		     	dialog_delelte: false,
		    	reason: '',
	    	 	totalDesserts: 0,  
		    	dialog: false,
		    	draw: 1,
		        desserts: [],
		        search: '',
		        sortBy: 'id',
		        draw: 0,
        		sortDesc: true,
        		tag_filter:[], 
		        loading: true,
		        searchTimeout: {}, 
		        options: {},
		        selected: [],
		        headers: [ 
		          	{
		          		value: 'link',
		          		text: 'Link'
		          	},
		          	{
		          		value: 'sku',
		          		text: 'Mã sản phẩm'
		          	},
		          	{
		          		value: 'tag',
		          		text: 'Tag'
		          	}
		        ],
		    } 
	  	},
	  	watch: {
	  		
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
	  		tag_filter: {
		        handler () {
		          this.loadData()
		            .then(data => {
		             
		              this.desserts = data.items
		              this.totalDesserts = data.total
		            })
		        },
	        	deep: true,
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
	  		savedata: function(){
	  			var self = this;
	  			this.data_form.tag = this.data_form.tag.join(',');
	  			this.axios.post('/admin/websiteconversion/savelink',{data: this.data_form})
                    .then(function(response){
                    	self.data_form = {
				    		'link':'',
				    		'sku':'',
				    		'tag':[]

				    	};
                    	self.$toastr.s(
                                    'Thêm thành công' 
                        );  
                        self.drawTable();
                    });	
	  		},
	  		addtag: function(){
	  			this.dialog_tag = true;
	  		},
	  		savetag: function(){
	  			var self = this;
	  			this.axios.post('/admin/websiteconversion/savetag',{tag: this.new_tag})
                    .then(function(response){
                    	self.all_tag = response.data;
                    	self.dialog_tag = false;
                    	self.$toastr.s(
                                    'Thêm thành công' 
                        );  
                        
                    });	
	  		},
	  		removeSelected:function(){
	  			var self = this;
	  			this.dialog_delelte = false;
	  			this.reason_delete = '';
	  			var selected_id_delete = _.map(this.selected,function(slt){
	  				return slt.id;
	  			});
	  			this.axios.post('/admin/websiteconversion/removelink',{deleted_ids: selected_id_delete})
                    .then(function(response){
                    	self.$toastr.s(
                                    'Xoá thành công' 
                        ); 
                        self.drawTable();
                    });
	  		 
	  		},
	  		orderItems: function(item){
	  			let items = [];
	  			_.each(item.order_items,function(it){
	  				items.push('('+it.qty+')'+ it.sku);
	  			});
	  			return items.join(',');


	  		},
	  		confirmRemove: function(){
	  			this.dialog_delelte = true;
	  		},
	  	 
		   
		  	drawTable: function(){ 
		  		this.draw++;
		  	},
		  	loadData () {
		        this.loading = true
		        var self = this;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options  
		          	this.options['tag_filter'] = this.tag_filter;
		          	this.options['search'] = this.search;
		          	this.axios.post('/admin/websiteconversion/linklist', this.options )
                    .then(function(response){
                        self.loading = false
                        let items = response.data.items;
                        let total = response.data.total; 
			            resolve({
			              items,
			              total,
			            })
                    }).catch(error => {
	                   // alert('Xảy ra lỗi  load lại page')
	                   
	                });
		           
		        })
	      	},
	      	 
	  	},
	  	components:{ 
		  
	  	},   
	  	created: function(){
	  		var self = this;
	  		this.axios.get('/admin/websiteconversion/loadsetting' )
	            .then(function(response){
	                self.all_tag = response.data.all_tag;
	                self.list_product  = response.data.list_product;
	               
	            }).catch(error => {
	              
	               
	            });
	  	},
	}
 </script>