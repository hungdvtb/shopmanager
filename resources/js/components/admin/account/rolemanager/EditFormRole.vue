<template>
 
<div class="modal fade-scale" v-bind:id="modal_id" tabindex="-1" role="dialog">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
            <div class="modal-header"> 
                <h5 class="modal-title">Thêm/Sửa Quyền</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body"> 
                <div class="form-group">
                    <label>Tên quyền</label> 
                    <input type="text"  class="form-control" :class="{ 'is-invalid': $v.label.$error }" v-model.trim="$v.label.$model"/> 
                            <span class="error invalid-feedback" v-if="!$v.label.required">Trường bắt buộc</span> 
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" v-on:click="saveData">Lưu</button>
            </div>
        </div>
    </div>
</div> 
</template>
<script>
    import { required} from 'vuelidate/lib/validators'; 
    export default {
        props: {
            label:'', 
            modal_id: ''
        },
        validations:{
            label: {
                required
            },
        },
        methods:{

            saveData: function(){

                var self = this;
                this.axios.post('/admin/role/createrole',{label:self.label})
                .then(function(response){
                    if(response.data.status){
                        self.$toastr.w(
                            response.data.message
                        );
                    }else{
                        self.$parent.drawTable();
                        $('#'+self.modal_id).modal('hide');    
                    }
                    
                }); 
            }
        }
    }
</script>