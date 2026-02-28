<template>
    <div>
        <h4>Chi tiết thuộc tính</h4>  
   
        <div class="card card-info">
            <div class="card-body">
                <input type="hidden" v-model="data.id"/>
                <div class="form-group">
                    <label>Tên thuộc tính</label> 
                    <input type="text"  class="form-control"  v-model="data.attribute_label"/>  
                </div>
                <div class="form-group">
                    <label>Mã thuộc tính</label> 
                    <input type="text"  class="form-control" disabled="" v-model="data.attribute_code"/>  
                </div>
                <div class="form-group">
                    <div class="form-check">
                      <input class="form-check-input" id="show_on_l" type="checkbox" v-model="data.show_on_list">
                      <label class="form-check-label" for="show_on_l">Hiển thị ở bảng</label>
                    </div>
                    <div class="form-check">
                      <input class="form-check-input" id="show_on_f" type="checkbox" v-model="data.show_on_filter">
                      <label class="form-check-label" for="show_on_f">Hiển thị ở lọc</label>
                    </div>
                </div>
                <div class="form-group">
                    <label>Kiểu thuộc tính</label> 
                    <select class="form-control"  disabled="" v-model="data.attribute_type"> 
                            <option v-for="option in type_attributes" v-bind:value="option.value">
                                {{ option.label }}
                            </option>
                    </select>   
                </div>
                <div class="form-group" v-show="useOption">
                    <label>Thuộc tính lựa chọn</label>
                    <div class="row"> 
                        <div class="col-md-7">  
                            <draggable tag="ul" :list="data.options" class="list-group" handle=".handle">
                                <li
                                  class="list-group-item"
                                  v-for="(element, idx) in data.options"
                                  :key="idx"
                                >
                                    <div class='input-group'>
                                        <span class="input-group-prepend">
                                            <i class="fa fa-align-justify handle" style="padding: 10px"></i> 
                                        </span>
                                        <input type="text" class="form-control" v-model="element.value" />
                                        <span class="input-group-append">
                                            <i class="fa fa-times close" style="padding: 6px" @click="removeAt(idx,element.id)"></i>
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
            <div class="card-footer">
                <button class="btn bg-purple" @click="saveData">Lưu</button>
            </div>
        </div>
        
    </div>
</template>
<script>  
    import draggable from 'vuedraggable';
    export default { 
        data(){
            return {
                data: {
                    attribute_type: '',
                    object_type: window.object_type,
                    attribute_code: '',
                    attribute_label: '',
                     show_on_filter: true,
                    show_on_list: true,
                    options: []
                }, 
                type_attributes:[],
                useOption: false,
                remove_opt: []
            }
        },
       
        components:{
             draggable
        },
        methods:{
            setData(data){
                this.data = data; 
                this.remove_opt = [];
                this.useOption = this.data.attribute_type == 'select' || this.data.attribute_type == 'multiselect';
            },
            add: function() { 
                this.data.options.push({value:'',id:''});
            },
            removeAt(idx,id) {
                if(id!=''){
                    this.remove_opt.push(id);
                } 
                this.data.options.splice(idx, 1);

            },
            saveData: function(){

                var self = this;
                var data_post = this.data;
                data_post['remove_opt'] = this.remove_opt;
                this.axios.post('/admin/objectattribute/update',data_post)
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
                    }
                    
                }); 
            }
        },
        created: function(){
            this.type_attributes = window.type_attributes;
        }
    };
</script>