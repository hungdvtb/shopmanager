<template>
  	<div class="row">
    	<div class="col-6">
      		<h6>Bật</h6>
      		<draggable class="list-group list-group-attribute" @end="saveData" :list="enable_attributes" group="attribute">
            
        		<div
		          class="list-group-item"
		          v-for="(element, index) in enable_attributes"
		          :key="element.id"
		        >
		          	<span>{{ element.attribute_label }}</span> <span class="badge badge-info right">{{ index+1}}</span>
		        </div>
      		</draggable>
    	</div>
    	<div class="col-6">
      		<h6>Tắt</h6>
      		<draggable class="list-group list-group-attribute" @end="saveData" :list="disable_attributes" group="attribute">
            
        		<div
		          class="list-group-item"
		          v-for="(element, index) in disable_attributes"
		          :key="element.id"
		        >
		          	<span>{{ element.attribute_label }}</span></span>
		        </div>
      		</draggable>
    	</div>  
  	</div>
</template>
<script>
import draggable from "vuedraggable";
export default { 
  	components: {
	    draggable
  	},
  	data() {
	    return {
	      	disable_attributes: [ ],
	      	enable_attributes: [ ]
	    	};
	  	},
  	methods: {
	    saveData: function(){
        var self = this;
        this.axios.post('/admin/objectattribute/saveattributeorder',{'object_type': window.object_type, 'disable_attributes':self.disable_attributes,'enable_attributes':this.enable_attributes})
            .then(function(response){ 
              self.$parent.drawTable();
            }).catch(error => { 
               
            });
	    },
	    loadData: function(){
	    	var self = this;
	    	this.axios.post('/admin/objectattribute/getattributestatus',{'object_type':object_type})
                .then(function(response){ 
                	let data = response.data;
                	self.disable_attributes = data.disable_attributes;
                	self.enable_attributes = data.enable_attributes;
                                     
                }).catch(error => { 
                   
                });
	    }
  	},
  	created: function(){
      this.loadData();
  	}
};
</script>