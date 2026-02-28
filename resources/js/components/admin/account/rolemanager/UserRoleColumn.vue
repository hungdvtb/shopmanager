<template>
    <select class="form-control" @change="changeRole()" v-model="data.role_name"> 
    	<option v-for="option in allRoles" v-bind:value="option.name">
            {{ option.label }}
        </option>
    </select>
</template>
<script>
	export default {
	    props: {
	        data: {
	            type: Object,
	            default: () => ({})
	        }
	    },
	    data(){
	    	return {
	    		allRoles:{}
	    	}
	    },
	    methods:{
	    	changeRole: function(){
	    		var self = this;
	    		this.axios.post('/admin/role/changeroleuser',{user_id: self.data.user_id,role: self.data.role_name})
                    .then(function(response){ 
                          self.$toastr.s(
                            "Quyền người dùng " + response.data.name + " được đổi thành : "+ response.data.roles[0].label
                        );                        
                    }).catch(error => {
                        console.log(error);
                        self.isLoading = false;

                });
	    	}
	    },
	    created: function(){
	     	this.allRoles = window.allRoles;
		}
    }
</script>
