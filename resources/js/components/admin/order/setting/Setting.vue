<template> 
	<v-app>
		<v-card>
			<v-card-title>Cài đặt khác</v-card-title>
			<v-row> 
	 
			<v-col cols="7">
				<v-card-text>
					<h5>Trạng thái đơn hàng</h5>
					<div>
						<draggable tag="ul" :list="order_status" class="list-group" handle=".handle">
			                <li
			                  class="list-group-item"
			                  v-for="(element, idx) in order_status"
			                  :key="idx"
			                >
			                    <div class='input-group'>
			                    	<div class="row">
			                    		<div class="col-md-2"> 
				                            <i class="fa fa-align-justify handle" style="padding: 10px"></i>  
			                    		</div>
			                    		<div class="col-md-4">
			                    			<input type="text" class="form-control" v-model="element.label" />
			                    		</div>
			                    		<div class="col-md-4">
			                    			 <v-menu
										        
										      	:close-on-content-click="false"
										      	 min-width="300px"
										      	 max-height="500px" 
										      	offset-y>
												<template v-slot:activator="{ on, attrs }">
											        <v-btn
											          :color="element.color"
											          small
											          dark
											          
											           
											          v-bind="attrs"
											          v-on="on" >
											           	 
											        </v-btn>
											  	</template> 
											  	<v-card light>
											  		<v-card-text>
												  		 <v-color-picker v-model="element.color"   hide-inputs ></v-color-picker>
												  	</v-card-text>
											  	</v-card>
										    </v-menu>  
			                    				
			                    		</div>
			                    		<div class="col-md-2">
			                    			<i class="fa fa-times close" v-if="element.is_new" style="padding: 6px" @click="removeAt(idx)"></i>
					                            <div class="custom-control custom-switch" v-if="!element.is_new"> 
											      	<input
													  type="checkbox"
													  
													  class="custom-control-input"
													  v-model="element.enable"
													  true-value="1"
													  v-bind:id="'xxx'+element.value"
													  false-value="0"
													>
													<label class="custom-control-label" v-bind:for="'xxx'+element.value" ></label>
											    </div>
										 </div>
			                    	</div> 
			                    </div>
			                </li>
			            </draggable>
			        </div>
			        <br/>
			        <div>
			        	<button class="btn bg-purple" @click="add">Thêm</button>
			            <button class="btn bg-purple" @click="saveData()">Lưu</button>
			        </div>
			    </v-card-text>
			</v-col> 
			<v-col cols="4">
				<h5>Phí vận chuyển mặc định</h5>
				<input type="number" class="form-control" v-model="shipping_default" @change="saveShippingDefault()"/>
			</v-col>
		</v-row>
 
</v-card>
		 </v-app>
</template>
<script> 
    import draggable from 'vuedraggable';
    export default {
        props: { 
            modal_id: ''
        },
        data(){
            return {
               order_status: [],
               mode: 'hex',
               shipping_default: window.account_setting.shipping_default
            }
        },
        
        methods:{
            removeAt(idx) {
                this.order_status.splice(idx, 1);
            },
            add: function() { 
            	var self = this;
            	var biggest_value = self.order_status.length ?  Math.max.apply(Math, self.order_status.map(function(o) { return o.value; })) : 1;
             
            	var value = biggest_value ?  ++biggest_value : 1;
                this.order_status.push({value:value,label:'',is_new: true,enable: 1,color: '#ffffff'});
            },
            saveData: function(){
                var self = this;
                var data_post = this.order_status;
                this.axios.post('/admin/objectattribute/saveorderstatus',{data:data_post})
                .then(function(response){
                     self.order_status = response.data;
                    self.$toastr.s(
                                'Lưu thành công'
                                
                            );
                }); 
            },
            saveShippingDefault: function(){
            	this.axios.post('/admin/setting/savesetting',{data:this.shipping_default,type:'shipping_default'})
                .then(function(response){
                     
                }); 
            }
        },
        created: function(){
            this.order_status = window.order_status;
        }
    }
</script>