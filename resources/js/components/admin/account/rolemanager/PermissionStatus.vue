<template>
    <div class="custom-control custom-switch"> 
      	<input
		  type="checkbox"
		  @change="changeStatus"
		  class="custom-control-input"
		  v-model="data.has_role"
		  true-value="1"
		  v-bind:id="'status_permission'+data.id"
		  false-value="0"
		>
		<label class="custom-control-label" v-bind:for="'status_permission'+data.id" ></label>
    </div>
</template>
<script>
	export default {
	    props: {
	        data: {
	            type: Object,
	            default: () => ({})
	        }
	    },
	    methods:{
	    	changeStatus: function(){
	    		var self = this; 
	    		this.axios.post('/admin/role/addremovepermission',{role_id: self.data.role_id,permission: self.data.name,add: self.data.has_role})
                    .then(function(response){ 
                    	var stt = self.data.has_role == 1 ? 'Kích hoạt' : 'Vô hiệu hóa';
                         self.$toastr.s(
                            "Quyên '" + self.data.label + "' đã : " + stt
                        );                        
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
	    	}
	    },
    }
</script>
