<template>
 
<div class="modal fade-scale" v-bind:id="modal_id" tabindex="-1" role="dialog">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
            <div class="modal-header"> 
                <h5 class="modal-title">TẠO / THÊM NGƯỜI DÙNG</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <loading :active.sync="isLoading"  
                    :is-full-page="fullPage"></loading>
                <div class="form-group" >
                    <label>Email</label>
                    <div class="input-group"> 
                        <input type="text" @change="needCheck" class="form-control" :class="{ 'is-invalid': $v.email.$error }" v-model.trim="$v.email.$model"/>

                        <span class="input-group-btn"><button type="button" @click="checkEmail()" class="btn btn-info">Kiểm tra</button></span>
                        <span class="error invalid-feedback" v-if="!$v.email.email">Định dạng email không đúng</span> 
                        <span class="error invalid-feedback" v-if="!$v.email.required">Email là bắt buộc</span> 
                    </div> 
                </div>
                <div class="form-content" v-show="isCheck">
                    
                    <div v-show="createNew">
                        <div class="callout callout-success">
                          <h5>Người dùng với email không tồn tại</h5> 
                          <p>Tạo và thêm vào danh sách người dùng</p>
                        </div>
                        <h6></h6>
                        <div class="form-group">
                            <label>Tên người dùng</label>
                            <input type="text"  class="form-control" :class="{ 'is-invalid': $v.name.$error }" v-model.trim="$v.name.$model"/> 
                            <span class="error invalid-feedback" v-if="!$v.name.required">Trường bắt buộc</span> 
                        </div>
                        <div class="form-group">
                            <label>Mật khẩu</label>
                            <input type="password"  class="form-control" :class="{ 'is-invalid': $v.password.$error }" v-model.trim="$v.password.$model"/>
                            <span class="error invalid-feedback" v-if="!$v.password.required">Trường bắt buộc</span>
                            <span class="error invalid-feedback" v-if="!$v.password.minLength">Mật khẩu ít nhất {{$v.password.$params.minLength.min}} kí tự.</span>

                        </div>
                        <div class="form-group">
                            <label>Nhập lại mật khẩu</label>
                            <input type="password"  class="form-control" :class="{ 'is-invalid': $v.repassword.$error }" v-model.trim="$v.repassword.$model"/>
                            <span class="error invalid-feedback" v-if="!$v.repassword.sameAs">Mật khẩu phải trùng khớp.</span>

                        </div>
                    </div>
                    <div class="form-group" >
                        <label>Quyền hạn</label> 

                        <select class="form-control" :class="{ 'is-invalid': $v.role.$error }" v-model.trim="$v.role.$model"> 
                            <option v-for="option in allRoles" v-bind:value="option.name">
                                {{ option.label }}
                            </option>
                        </select> 
                        <span class="error invalid-feedback" v-if="!$v.password.required">Trường bắt buộc</span>
                    </div>
                    <div class="form-group">
                        <button type="button" v-show="!createNew" class="btn bg-purple" @click="addUser()">Lưu</button>
                        <button type="button" v-show="createNew" class="btn bg-purple" @click="createUser()">Lưu</button>
                    </div>
                </div>
            </div>  
        </div>
    </div>
</div> 
</template>
<script>
    import Loading from 'vue-loading-overlay';
    import 'vue-loading-overlay/dist/vue-loading.css';
    import { required, email ,minLength ,sameAs} from 'vuelidate/lib/validators'; 
    export default {
        props: { 
            modal_id: ''
        },
        data(){
            return {
                email:'',
                role: '',
                password: '',
                repassword:'',
                name: '',
                isLoading: false,
                fullPage: true, 
                isCheck :false,
                allRoles: [],
                createNew: false,
            }
        },
        validations: {
            email: {
                email,
                required 
            },
            name: {
                required
            },
            role: {
                required
            },
            password: {
                required,
                minLength: minLength(6)
            },
            repassword: {
                sameAs: sameAs('password')
            } 
        },
        components:{
            Loading
        },
        methods:{
            createUser: function(){
                this.$v.$touch();

                if (this.$v.$error) {
                    return false;
                }
                this.isLoading = true;
                var self = this;
                this.axios.post('/admin/role/adduser',{is_new: true,email: self.email,role: self.role,name:self.name,password:self.password})
                    .then(function(response){
                        self.isLoading = false;
                        self.$parent.drawTable();  
                        self.email = '';
                        self.isCheck = '';
                        self.password = '';
                        self.role = '';
                        self.repassword = ''; 
                        $('#'+self.modal_id).modal('hide');                          
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
            },
            addUser: function(){
                var self = this;
                this.isLoading = true;
                this.axios.post('/admin/role/adduser',{email: self.email,role: self.role})
                    .then(function(response){
                        self.isLoading = false;
                        self.$parent.drawTable();  
                        self.email = '';
                        self.isCheck = '';
                        console.log()                                 
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
            },
            needCheck: function(){
                this.isCheck = false;
                this.createNew = false;
            },
            checkEmail: function(){  
                this.$v.email.$touch();

                if (this.$v.email.$error) {
                    return false;
                }
                this.isLoading = true;
                var self = this;
               
                this.axios.post('/admin/role/checkuser',{email: this.email})
                .then(function(response){
                    self.isLoading = false; 
                    var status = response.data.status;

                    if(status == 1){
                        self.$toastr.w(
                            "Người dùng đã có trong danh sách"
                        );
                    }
                    if(status == 2){ 
                        self.isCheck = true;
                        self.allRoles = response.data.all_role;
                    }
                    if(status == 3){
                         self.createNew = true;
                         self.isCheck = true;
                         self.allRoles = response.data.all_role;
                    }

                }).catch(error => {
                    console.log(error);
                    self.isLoading = false;

                });
            },
            saveData: function(){
 
            },
            onCancel() {
              console.log('User cancelled the loader.')
            }
        }
    }
</script>