<template>   
	<div>
		<v-autocomplete
	        v-model="district_select_item"
	        :items="data_district" 
	        item-text="description"
	        item-value="_name"
	        label="Quận huyện"
	        dense
	        placeholder="Tìm kiếm quận/huyện"
	        prepend-icon="mdi-database-search" 
	        return-object
	      ></v-autocomplete>

	      <v-autocomplete
	        v-model="ward"
	        :items="data_ward" 
	        item-text="_name"
	        item-value="_name"
	        label="Phường/Xã"
	        dense
	        :disabled="district == ''"
	        placeholder="Tìm kiếm phường/xã"
	        prepend-icon="mdi-database-search" 
	      ></v-autocomplete>
	</div> 
</template>
 <script>   
 	import {_} from 'vue-underscore';  
	export default {
		props: {
            province: {
                type: String,
                default: '',
            },
            district: {
                type: String,
                default: '',
            },
            ward: {
                type: String,
                default: '',
            },
        },
        watch:{
        	district_select_item(val){
        	 
        		if(val){
        			this.data_ward = _.filter(this.data_ward_all,function(dt){
        				return dt._district_id == val.id;
        			});
        			this.district = val._name;
        			this.province = val.province_name;

        		}else{
        			this.district = '';
        			this.province = '';
        			this.data_ward = [];
        		}
        		
        	}
        },
	    data() {
		    return { 
		    	data_district: [],
		    	district_select_item: {},
		    	data_ward: [],
		    	data_ward_all:[]
		    }
	  	}, 
	    
	 
	  	methods: {
	  		 
	  	},
	  	created: function() { 
	  		var self = this;
			this.axios.post('/admin/helper/datadistrict')
            .then(function(response){
                
                let data_district = response.data.data_district;
                _.each(data_district,function(item){
                	item.description  = item._prefix + ' ' + item._name + ' - ' + item.province_name;
                });
                self.data_district = data_district;
                self.data_ward_all = response.data.data_ward;
                
            }).catch(error => {
                alert('Xảy ra lỗi  load lại page')
               
            });
		}
	}
 </script>	  	
