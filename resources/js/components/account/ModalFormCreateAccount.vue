<template>
    <div class="modal" id="modal_form_account" tabindex="-1" role="dialog">
        <div class="modal-dialog" role="document">
            <div class="modal-content">
                <div class="modal-header"> 
                    <h5 class="modal-title">Tạo tài khoản</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label>Tên tài khoản</label>
                        <input type="text" class="form-control" v-model="data.account_name"/>
                    </div>
                    <div class="form-group">
                        <label>Khơi tạo</label>
                        <select class="form-control" v-model="data.default_shop">
                            <option></option>
                            <option value="closet">Thời trang</option>
                        </select> 
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" v-on:click="saveAccount">Tạo mới</button>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
    export default {
        props: {
            data: {
                type: Object,
                default: () => ({}),
            }
        },
        methods:{

            saveAccount: function(){

                var self = this;
                this.axios.post('/account/create',{data: this.data,default_shop: this.data.default_shop})
                    .then(function(response){
                        self.$parent.drawTable();
                        $('#modal_form_account').modal('hide');
                    }); 
            }
        }
    }
</script>