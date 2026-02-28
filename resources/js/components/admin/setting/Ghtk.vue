<template> 
 	<v-dialog v-model="ghtk_dialog"   max-width="800"> 
      	<v-card>
	        <v-card-title class="headline">Cấu hình giao hàng tiết kiệm</v-card-title>
	        <v-card-text> 
	         	<v-form  ref="form"
                    v-model="valid"
                    lazy-validation>
                    <h6>Thông tin kết nối</h6>	<v-spacer></v-spacer>
                	<v-text-field
                        v-model="data.api_token"   
                        label="API token key(*)"   
                        required :rules="rules" dense
                    ></v-text-field>
                    <v-text-field
                        v-model="data.email"   
                        label="Email(*)"   
                        required :rules="emailRules" dense
                    ></v-text-field>
                    <v-spacer></v-spacer>
                    <h6>Cấu hình mặc định</h6><v-spacer></v-spacer>
                  <v-row justify="space-around">

	                    <v-switch v-model="data.show_fee" color="green darken-1"  label="Hiển thị cước tạm tính"></v-switch>
	                    <v-switch v-model="data.pick_money"  color="green darken-1"   label="Thu hộ tiền hàng"></v-switch>
	                    <v-switch v-model="data.free_ship"   color="green darken-1"  label="Miễn phí ship"></v-switch>
	                    <v-switch v-model="data.pick_store"   color="green darken-1"  label="Lấy hàng tại shop"></v-switch> 
	                </v-row>
                 	<v-select
			            v-model="data.trans_time"
			            :items="setting_select.trans_time"
			              
			            dense
			            label="Ca giao hàng"
			             
		          	></v-select>
		          	<v-select
			            v-model="data.pick_time"
			            :items="setting_select.pick_time"
			           	dense
			            label="Ca lấy hàng"
			             
		          	></v-select>
		          	<v-select
			            v-model="data.trans_type"
			            :items="setting_select.trans_type"
			            dense
			            label="Phương thức vận chuyển"
			             
		          	></v-select>
		          	<v-textarea
			          	outlined 
			          	v-model="data.note"
			          	label="Ghi chú" 
			        ></v-textarea>
                </v-form>
     		</v-card-text>
	        <v-card-actions>
	          	<v-spacer></v-spacer>
	          	<v-btn color="green darken-1" text @click="ghtk_dialog = false">Huỷ</v-btn>
	          	<v-btn color="green darken-1" :disabled="!valid" text @click="save()">Lưu</v-btn>
	        </v-card-actions>
      	</v-card>
    </v-dialog>
</template>
<script> 
    import draggable from 'vuedraggable';
    export default {
       
        data(){
            return {
               	order_status: [],
               	setting_select:{
               		trans_type:[
               			{value: 'fly',text:'Đường bay'},
               			{value: 'road',text:'Đường bộ'}
               		],
               		trans_time:[
               			{value: '0',text:'Mặc định'},
               			{value: '1',text:'Sáng'},
               			{value: '2',text:'Chiều'},
               			{value: '3',text:'Tối'},
               		],
               		pick_time:[
               			{value: '0',text:'Mặc định'},
               			{value: '1',text:'Sáng'},
               			{value: '2',text:'Chiều'},
               			{value: '3',text:'Tối'},
               		]
               	},
                id: '',
               	data:{ 
               		api_token: '',
               		email: '',
               		show_fee: true,
               		pick_money: true,
               		free_ship: true,
               		pick_store: true,
               		trans_time: '0',
               		pick_time: '0',
               		trans_type: 'road',
               		note: ''
               	},
               	ghtk_dialog: false,
               	valid: false,
               	rules: [
                  	v => !!v || 'Trường bắt buộc'
                ], 
                emailRules: [
			        v => !!v || 'Trường bắt buộc',
			        v => /.+@.+/.test(v) || 'Sai định dạng email',
		      	],
            }
        },
        
        methods:{
            show(){
            	this.ghtk_dialog = true;
            },
            save(){
            	
            	var self = this;
              this.$refs.form.validate();
                var self = this;
                setTimeout(function(){
                    if(self.valid == false){
                        return false;
                    }
                    var data = self.data;
                      self.axios.post('/admin/transport/savesetting',{connect_setting:data,id:self.id,trans_type: 'ghtk',trans_name: self.data.email})
                      .then(function(response){
                        if(response.data.error){
                          self.$toastr.w(
                                      response.data.message
                                  );
                        }else{ 
                            self.$toastr.s(
                                  'Lưu thành công' 
                              );
                            $('body').trigger('reload_list_trans',[response.data.list_trans]);
                        }
                        self.ghtk_dialog = false; 
                      }); 
                },100);
               
            },
            setData: function(item){
              this.id = item.id;
              this.data = item.connect_setting;
            },
            setDataDefault: function(){
              this.id = '';
              this.data = { 
                  api_token: '',
                  email: '',
                  show_fee: true,
                  pick_money: true,
                  free_ship: true,
                  pick_store: true,
                  trans_time: '0',
                  pick_time: '0',
                  trans_type: 'fly',
                  note: ''
                }
            }
        },
        created: function(){
            this.order_status = window.order_status;
        }
    }
</script>