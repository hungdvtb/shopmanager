
<template>   
	<v-container> 
	 	<v-row>
		 	<v-col cols="4">
		 		<v-card> 
		 			<v-card-text>
			 		 	<h3>URL đồng bộ</h3>
					 		<v-chip
					      class="ma-2" 
					      color="indigo darken-3"
					      outlined

					      @click="copyUrl(conversion_url)"
					    > 
					      	{{conversion_url}} 
					      	<v-icon right>mdi-fire</v-icon>
						    </v-chip> 
							  
					 		<h3>Trường dữ liệu</h3> 
					 		<v-card>
						 		<v-simple-table fixed-header height="calc(50vh - 190px)"  >
							    	<template v-slot:default>
							      		<thead>
									        <tr>
									          <th class="text-left">Tên</th>
									          <th class="text-left">Mã</th> 
									          <th>Xoá</th>
									        </tr>
							      		</thead>
						      			<tbody>
							        		<tr v-for="(item,key) in conversion_input_setting" :key="key">
								          		<td><v-text-field hide-details outlined dense v-model="item.label"/> </td>
								          		<td><v-text-field hide-details outlined dense v-model="item.input_code"/> </td> 
								          		<td> <v-icon v-if="item.is_main == 0"
											        small
											        @click="removeItem(item)"
											      >
											        mdi-delete
										      	</v-icon></td>
						        			</tr>
							      		</tbody>
							    	</template>
							  	</v-simple-table> 
						  	</v-card>
						  	<br/>
					  		<v-btn small  class="mx-2" fab dark color="primary" @click="addItem()" >
						      	<v-icon dark>mdi-plus</v-icon>
						    </v-btn> 
							<v-btn small  class="mx-2" fab dark color="primary" @click="saveinput('conversion_input_setting')" >
						      	<v-icon dark>mdi-content-save-all</v-icon>
						    </v-btn> 
						    <v-row>
						    	<v-col cols="6">
						    		<h3>Trạng thái</h3>
						    		<v-card>
								 		<v-simple-table fixed-header height="calc(50vh - 190px)"  >
									    	<template v-slot:default>
									      		<thead>
											        <tr>
											          <th class="text-left">Tên</th> 
											          <th>Xoá</th>
											        </tr>
									      		</thead>
								      			<tbody>
									        		<tr v-for="(item,key) in conversion_status_setting" :key="key">
										          		<td><v-text-field hide-details outlined dense v-model="item.label"/> </td> 
										          		<td> <v-icon v-if="item.is_main == 0"
													        small
													        @click="removeStatus(item)"
													      >
													        mdi-delete
												      	</v-icon></td>
								        			</tr>
									      		</tbody>
									    	</template>
									  	</v-simple-table> 
								  	</v-card>
								  	<br/>
							  		<v-btn small  class="mx-2" fab dark color="primary" @click="addStatusItem()" >
								      	<v-icon dark>mdi-plus</v-icon>
								    </v-btn> 
								    <v-btn small  class="mx-2" fab dark color="primary" @click="saveinput('conversion_status_setting')" >
								      	<v-icon dark>mdi-content-save-all</v-icon>
								    </v-btn> 
						    	</v-col>
						    	<v-col cols="6">
						    		<h3>Nhân viên</h3>
						    		<v-card>
								 		<v-simple-table fixed-header height="calc(50vh - 190px)"  >
									    	<template v-slot:default>
									      		<thead>
											        <tr>
											          <th class="text-left">Tên</th>								           
											          <th>Xoá</th>
											        </tr>
									      		</thead>
								      			<tbody>
									        		<tr v-for="(item,key) in conversion_employ" :key="key">
										          		<td><v-text-field hide-details outlined dense v-model="item.label"/> </td> 
										          		<td> <v-icon 
													        small
													        @click="removeEmploy(item)"
													      >
													        mdi-delete
												      	</v-icon></td>
								        			</tr>
									      		</tbody>
									    	</template>
									  	</v-simple-table> 
								  	</v-card>
								  	<br/>
							  		<v-btn small  class="mx-2" fab dark color="primary" @click="addEmploy()" >
								      	<v-icon dark>mdi-plus</v-icon>
								    </v-btn> 
								    <v-btn small  class="mx-2" fab dark color="primary" @click="saveinput('conversion_employ')" >
								      	<v-icon dark>mdi-content-save-all</v-icon>
								    </v-btn> 
						    	</v-col>
					    </v-row>
					</v-card-text>
				</v-card>
		 	</v-col>
		 	<v-col cols="8"> 
		 		<link-list></link-list>
		 	</v-col>
	 	</v-row> 
	</v-container>	 
</template>
 <script>   
 	import {_} from 'vue-underscore';
 	import LinkconversionList from './LinkconversionList.vue';  
	export default {
	    data() {
		    return { 
		    	conversion_url: window.account_setting.conversion_setting.conversion_url,
		    	conversion_input_setting: window.account_setting.conversion_setting.conversion_input_setting,
		    	conversion_status_setting: window.account_setting.conversion_setting.conversion_status_setting,
		    	conversion_employ: window.account_setting.conversion_setting.conversion_employ
		    }
	  	},
	  	watch: {
	  		 
	    },
	    components:{
	    	'link-list': LinkconversionList
	    },
	 
	  	methods: {
	  		removeStatus: function(item){
	  			const index = this.conversion_status_setting.indexOf(item) // ko cần thiết
        		if (index >= 0) this.conversion_status_setting.splice(index, 1)
	  		},
	  		removeEmploy: function(item){
	  			const index = this.conversion_employ.indexOf(item) // ko cần thiết
        		if (index >= 0) this.conversion_employ.splice(index, 1)
	  		},
	  		removeItem: function(item){
  			  	const index = this.conversion_input_setting.indexOf(item) // ko cần thiết
        		if (index >= 0) this.conversion_input_setting.splice(index, 1)
	  		},
	  		addItem: function(){
	  			this.conversion_input_setting.push({label:'',name:'',input_code: '',is_main: 0});
	  		},
	  		addEmploy: function(){
	  			var self = this;
	  			var biggest_value = self.conversion_employ.length ?  Math.max.apply(Math, self.conversion_employ.map(function(o) { return o.value; })) : 1;
             
            	var value = biggest_value ?  ++biggest_value : 1;
	  			this.conversion_employ.push({label:'',value: value,is_main: 0});
	  		},
	  		addStatusItem: function(){
	  			var self = this;
	  			var biggest_value = self.conversion_status_setting.length ?  Math.max.apply(Math, self.conversion_status_setting.map(function(o) { return o.value; })) : 1;
             
            	var value = biggest_value ?  ++biggest_value : 1;
	  			this.conversion_status_setting.push({label:'',value: value,is_main: 0});
	  		},
	  		copyUrl: function(url){
	  			var $temp = $("<input>");
				$("body").append($temp);
				$temp.val(url).select();
				document.execCommand("copy");
				$temp.remove();
				this.$toastr.s(
                            'Copy url thành công: '+ url
                            
                );  
	  		},
	  		saveinput: function(type){
	  			var self = this;
                var data_post = this[type];
                this.axios.post('/admin/websiteconversion/savesetting',{data:data_post,type: type})
                .then(function(response){
                	if(response.data.error){
                		self.$toastr.w(
                                response.data.message
                            );
                	}else{
                		self[type] = response.data.data;
	                    self.$toastr.s(
                            'Lưu thành công' 
                        );
                	}

                 	
                }); 
	  		}
	  	}
		    
	}
 </script>