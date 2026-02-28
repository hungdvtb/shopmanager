<template>
    <div v-show="show">
        <h5>Chi tiết phân quyền</h5>
        <data-table
            :url="url_p"
            ref="user_permission_table"
            :order-by="orderBy_p"
            :columns="columns_p"
            :debounce-delay="500"
            :order-dir="orderDir"
            :filters="filters" 
            :per-page="perPage_p">
            <div slot="filters" slot-scope="{ tableData = {}, perPage = [] }" class="">
                <div class="row">
                   
                    <div class="col-md-2">
                        <select
                            v-model="tableData.length"
                            class="form-control">
                            <option
                                :key="index"
                                :value="records"
                                v-for="(records, index) in perPage">{{records}}</option>
                        </select> 
                    </div>  
                    <div class="col-md-4">
                        <input
                            placeholder="Tìm kiếm"
                            v-model="tableData.search"
                            class="form-control"/>
                    </div> 
                  
                </div>
                <br/>

            </div>
        </data-table> 
        <h5>Người dùng thuộc phân quyền</h5> 
        <data-table
            :url="url"
            ref="user_role_table"
            :order-by="orderBy"
            :columns="columns"
            :debounce-delay="500"
            :order-dir="orderDir_p"
            :filters="filters" 
            :per-page="perPage"
           >
            <div slot="filters" slot-scope="{ tableData = {}, perPage = [] }" class="">
                <div class="row">
                   
                    <div class="col-md-2">
                        <select
                            v-model="tableData.length"
                            class="form-control">
                            <option
                                :key="index"
                                :value="records"
                                v-for="(records, index) in perPage">{{records}}</option>
                        </select> 
                    </div>  
                    <div class="col-md-4">
                        <input
                            placeholder="Tìm kiếm"
                            v-model="tableData.search"
                            class="form-control"/>
                    </div> 
                  
                </div>
                <br/>

            </div>
        </data-table> 
    </div>
</template>
<script> 
    import PermissionStatus from './PermissionStatus.vue';
    export default {
        props: {
             
            show: {
                type:Boolean,
                default: false
            }       

        },
        data(){
            return {
                url_p: '/admin/role/permissionrole',
                perPage_p: ['5', '10', '15'],
                orderBy_p: 'id', 
                orderDir_p: 'desc',                                
                columns_p: [
                   
                     {
                        label: 'Check',
                        name: 'has_role', 
                        component:PermissionStatus,
                        width: 20,
                        filterable: false,
                        orderable: false,
                    },  
                    {
                        label: 'Tên',
                        name: 'label', 
                        filterable: true,
                        orderable: true,
                    }

                ],

                url: '/admin/role/roleuser',
                perPage: ['5', '10', '15'],
                orderBy: 'id', 
                orderDir: 'desc',
                filters: {
                    role_id: 0,
                },
                data: {id:0},
                columns: [
                   
                     {
                        label: 'Tên người dùng',
                        name: 'name', 
                        filterable: true,
                        orderable: true,
                    },  
                    {
                        label: 'Email',
                        name: 'email', 
                        filterable: true,
                        orderable: true,
                    }

                ],
            }
        },
        components:{
            PermissionStatus
        },
        methods:{
            removeUserRole: function(data) {

            },
            setData(data){
                this.data = data;
                this.filters.role_id = data.id;
            },
            drawTable(){
            
                this.$refs.user_role_table.getData();
            },
            clicktest(){ 
            }
             
        }   
    };
</script>