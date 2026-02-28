<template>
 
<div class="modal fade-scale" v-bind:id="modal_id" tabindex="-1" role="dialog">
    <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header"> 
                <h5 class="modal-title">Tạo mới thuộc tính</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body"> 
                <div class="form-group">
                    <label>Tên thuộc tính</label> 
                    <input type="text"  class="form-control" :class="{ 'is-invalid': $v.attribute_label.$error }" v-model.trim="$v.attribute_label.$model"/> 
                    <span class="error invalid-feedback" v-if="!$v.attribute_label.required">Trường bắt buộc</span> 
                </div>
                <div class="form-group">
                    <label>Mã thuộc tính</label> 
                    <input type="text"  class="form-control" :class="{ 'is-invalid': $v.attribute_code.$error }" v-model.trim="$v.attribute_code.$model"/> 
                    <span class="error invalid-feedback" v-if="!$v.attribute_code.required">Trường bắt buộc</span> 
                </div>
                <div class="form-group">
                    <div class="form-check">
                      <input class="form-check-input" id="show_on_list" type="checkbox" v-model="show_on_list">
                      <label class="form-check-label" for="show_on_list">Hiển thị ở bảng</label>
                    </div>
                    <div class="form-check">
                      <input class="form-check-input" id="show_on_filter" type="checkbox" v-model="show_on_filter">
                      <label class="form-check-label" for="show_on_filter">Hiển thị ở lọc</label>
                    </div>
                </div>
                <div class="form-group">
                    <label>Kiểu thuộc tính</label> 
                    <select class="form-control" :class="{ 'is-invalid': $v.attribute_type.$error }" v-model.trim="$v.attribute_type.$model"> 
                            <option v-for="option in type_attributes" v-bind:value="option.value">
                                {{ option.label }}
                            </option>
                    </select>  
                    <span class="error invalid-feedback" v-if="!$v.attribute_type.required">Trường bắt buộc</span> 
                </div>
                <div class="form-group" v-show="useOption">
                    <label>Thuộc tính lựa chọn</label>
                    <div class="row"> 
                        <div class="col-md-7">  
                            <draggable tag="ul" :list="attribute_options" class="list-group" handle=".handle">
                            <li
                              class="list-group-item"
                              v-for="(element, idx) in attribute_options"
                              :key="idx"
                            >
                                <div class='input-group'>
                                    <span class="input-group-prepend">
                                        <i class="fa fa-align-justify handle" style="padding: 10px"></i> 
                                    </span>
                                    <input type="text" class="form-control" v-model="element.value" />
                                    <span class="input-group-append">
                                        <i class="fa fa-times close" style="padding: 6px" @click="removeAt(idx)"></i>
                                    </span>
                                </div>
                            </li>
                        </draggable>
                        </div> 
                        <div class="col-md-3">
                            <button class="btn bg-purple btn-sm" @click="add"><i class="fas fa-fw  fa-plus "></i></button>
                        </div>
                    </div>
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
    import draggable from 'vuedraggable';
    export default {
        props: { 
            modal_id: ''
        },
        data(){
            return {
                object_type: window.object_type,
                attribute_code:"",
                attribute_label:"",
                attribute_type:"text",
                show_on_filter: true,
                show_on_list: true,
                attribute_options: [{value:''}],
                type_attributes: []
            }
        },
        computed: {
            useOption: function(){
                return this.attribute_type == 'select' || this.attribute_type == 'multiselect';
            }
        },
        validations:{
            attribute_code: {
                required
            },
            attribute_label: {
                required
            },
            attribute_type: {
                required
            },
 
        },
        methods:{
            removeAt(idx) {
                this.attribute_options.splice(idx, 1);
            },
            add: function() { 
                this.attribute_options.push({value:''});
            },
            saveData: function(){

                var self = this;
                var data_post = {
                    'attribute_label': this.attribute_label,
                    'attribute_code': this.attribute_code,
                    'attribute_options': this.attribute_options,
                    'attribute_type': this.attribute_type,
                    'object_type': this.object_type,
                    'show_on_list': this.show_on_list ? 1 : 0,
                    'show_on_filter': this.show_on_filter ? 1 : 0

                };
                this.axios.post('/admin/objectattribute/create',data_post)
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
                        self.attribute_code="";
                        self.attribute_label="";
                        self.attribute_type="text";
                        self.attribute_options= [{value:''}]; 
                     
                    }
                    
                }); 
            }
        },
        created: function(){
            this.type_attributes = window.type_attributes;
        }
    }
</script>