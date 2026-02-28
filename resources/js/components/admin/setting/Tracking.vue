<template>   
	<v-container>
		<ghtk ref="ghtk"></ghtk>
		<spx ref="spx"></spx>
		<v-card-text>
		 <v-row>
		 	<v-col cols="12">
		 		<h4>Các đơn vị vận chuyển</h4>
		 		<v-row>
		 			<v-col cols="2">
		 				<v-responsive @click="createNew('ghtk')"
					      class="text-center grey lighten-2 rounded-circle d-inline-flex align-center justify-center ma-3"
					      height="150"
					      width="150"
					    >
					      	<v-img src="/image/ghtk.jpg" aspect-ratio="1"></v-img>
					    </v-responsive>
		 			</v-col>
					 <v-col cols="2">
		 				<v-responsive @click="createNew('spx')"
					      class="text-center grey lighten-2 rounded-circle d-inline-flex align-center justify-center ma-3"
					      height="150"
					      width="150"
					    >
					      	SPX
					    </v-responsive>
		 			</v-col>
		 		</v-row>
		 	</v-col> 
		 </v-row>
		 </v-card-text>
		 <v-card-text>
		 <v-row>
		 	<v-col cols="12">
		 		<h4>Danh sách kết nối</h4>
		 	 	<v-simple-table>
				    <template v-slot:default>
				      	<thead>
					        <tr>
					          	<th class="text-left">STT</th>
					          	<th class="text-left">Đơn vị vận chuyển</th>
					          	<th class="text-left">Thông tin khách hàng</th>
					          	<th class="text-left">Thao tác</th>
					        </tr>
				      	</thead>
				      	<tbody>
					        <tr v-for="(item,key) in list_trans" :key="key">
						          	<td>{{ key+1 }}</td>
						          	<td>{{ item.trans_type_name }}</td>
						          	<td>{{ item.trans_name }}</td>
						          	<td> <v-icon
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
								      </td>

					        </tr>
				      	</tbody>
				    </template>
			  	</v-simple-table>
		 	</v-col> 
		 </v-row>
		 </v-card-text>
	</v-container>	 
</template>
 <script>   
 	import {_} from 'vue-underscore'; 
 	import Ghtk from './Ghtk.vue';  
	 import Spx from './Spx.vue';  
	export default {
	    data() {
		    return { 
		    	 list_trans: []
		    }
	  	},
	  	watch: {
	  		 
	    },
	    components:{
	     	'ghtk': Ghtk,
			'spx': Spx
	    },
	 
	  	methods: {
	  		createNew: function(type){
	  			this.$refs[type].show();
	  			this.$refs[type].setDataDefault(); 
	  		},
	  		editItem: function(item){
	  			this.$refs[item.trans_type].show();
	  			this.$refs[item.trans_type].setData(item);
	  		},
	  		deleteItem:function(item){
	  			if(confirm('Xác nhận xoá')){
		  			let id = item.id;
	  				var self = this;
	  				this.axios.delete('/admin/transport/remove/'+id)
                    .then(function(response){
                        $('body').trigger('reload_list_trans',[response.data.list_trans]);
                    });
	  			}
	  		}
	  	},
	  	created: function() { 
			this.list_trans = window.account_setting.list_trans;
			var self = this;
			$('body').on('reload_list_trans',function(e,list_tr){
				self.list_trans = list_tr;
			});
		}
	}
 </script>	  	
