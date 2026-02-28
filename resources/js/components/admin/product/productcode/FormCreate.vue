<template>
 
<div class="modal fade-scale" v-bind:id="modal_id" tabindex="-1" role="dialog">
    <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header"> 
                <h5 class="modal-title">Tạo mã</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body"> 
                <input type="hidden" v-model="id">
                <div class="form-group">
                    <label>Tên mã</label> 
                    <input type="text"  class="form-control" :class="{ 'is-invalid': $v.title.$error }" v-model.trim="$v.title.$model"/> 
                    <span class="error invalid-feedback" v-if="!$v.title.required">Trường bắt buộc</span> 
                </div>
                <div class="form-group">
                    <label>Mã</label> 
                    <input type="text"  class="form-control" :class="{ 'is-invalid': $v.code.$error }" v-model.trim="$v.code.$model"/> 
                    <span class="error invalid-feedback" v-if="!$v.code.required">Trường bắt buộc</span> 
                </div>
                <div class="form-group">
                    <label>Số bắt đầu</label> 
                    <input type="number" :disabled="id ? true : false"  class="form-control" :class="{ 'is-invalid': $v.start.$error }" v-model.trim="$v.start.$model"/> 
                    
                    <span class="error invalid-feedback" v-if="!$v.start.required">Trường bắt buộc</span> 
                </div> 
            </div>
            <div class="modal-footer">
                <button type="button" class="btn bg-purple" v-on:click="saveData">Lưu</button>
            </div>
        </div>
    </div>
</div> 
</template>
<script>
    import { required} from 'vuelidate/lib/validators'; 
    import draggable from 'vuedraggable';
    export default {
        props: { 
            modal_id: ''
        },
        data(){
            return {
                code:"",
                title:"",
                start:0,
                id:''
            }
        },
     
        validations:{
            code: {
                required
            },
            title: {
                required
            },
            start: {
                required
            },
 
        },
        methods:{
            setData: function(data){
                this.code = data.code;
                this.title = data.title;
                this.start = data.start;
                this.id = data.id;
            },
            saveData: function(){
                this.$v.$touch();

                if (this.$v.$error) {
                    return false;
                }
                var self = this;
                var data_post = {
                    'title': this.title,
                    'code': this.code,
                    'start': this.start,
                    'id': this.id 

                };
                this.axios.post('/admin/productcode/edit',data_post)
                .then(function(response){
                    if(response.data.error){
                        $.each(response.data.message,function(idx,message){
                             
                            self.$toastr.w(
                                message
                            );
                        });
                        
                    }else{
                        self.$toastr.s(
                                response.data.message
                                
                            );
                        self.$parent.drawTable();
                        $('#'+self.modal_id).modal('hide');    
                    }
                    
                }); 
            }
        } 
    }
</script>