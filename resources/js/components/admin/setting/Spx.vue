<template> 
    <v-dialog v-model="ghtk_dialog"   max-width="800"> 
         <v-card>
           <v-card-title class="headline">Cấu hình Spx</v-card-title>
           <v-card-text> 
                <v-form  ref="form"
                   v-model="valid"
                   lazy-validation>
                   <h6>Thông tin kết nối</h6>	<v-spacer></v-spacer>
                   <v-text-field
                       v-model="data.app_id"   
                       label="App Id"   
                          dense
                   ></v-text-field>
                   <v-text-field
                       v-model="data.app_secret"   
                       label="App Secret"   
                          dense
                   ></v-text-field>
                   <v-text-field
                       v-model="data.user_id"   
                       label="User Id"   
                          dense
                   ></v-text-field>
                   <v-text-field
                       v-model="data.user_secret"   
                       label="User  secret"   
                          dense
                   ></v-text-field>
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
                    app_id: '',
                    app_secret: '',
                    user_id: true,
                    user_secret: true, 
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
                     self.axios.post('/admin/transport/savesetting',{connect_setting:data,id:self.id,trans_type: 'spx',trans_name: self.data.user_id})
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