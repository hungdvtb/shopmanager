<template>
    <div class="custom-control custom-switch"> 
      	<input
		  type="checkbox"
		  @change="changeStatus"
		  class="custom-control-input"
		  v-model="data.status"
		  true-value="1"
		  v-bind:id="'status_user'+data.user_id"
		  false-value="0"
		>
		<label class="custom-control-label" v-bind:for="'status_user'+data.user_id" ></label>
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
	    		this.axios.post('/admin/role/changestatus',{user_id: self.data.user_id,status: self.data.status})
                    .then(function(response){ 
                    	var stt = self.data.status == 1 ? 'Kích hoạt' : 'Vô hiệu hóa';
                         self.$toastr.s(
                            "Trạng thái nguời dùng '" + self.data.name + "' được đổi thành : " +stt
                        );                        
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
	    	}
	    } 
    }
</script>
