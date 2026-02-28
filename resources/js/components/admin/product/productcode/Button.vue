<template>
	<div>
	    <button :class="classes" @click="click(data)" v-html="name"> 
	       
	    </button>
	    <button :class="classes" @click="remove(data)" >
	    	<i class="fas fa-fw  fa-trash "></i> 
	    </button>
	</div>
</template>
<script type="text/javascript">
	export default {
		    props: {
		        data: {},
		        name: {},
		        click: {},
		        classes: {},
		    },
		    methods:{
		    	remove: function(data){
		    		if(confirm('Chắc chắn xoá')){
		    			
		    		}
		    	}
		    }
		}
</script>