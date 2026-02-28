<template>
    <div class="custom-control custom-switch"> 
      	<input
		  type="checkbox"
		  disabled="true"
		  class="custom-control-input"
		  v-model="data.enable"
		  true-value="1"
		  v-bind:id="'attribute_status'+data.id"
		  false-value="0"
		>
		<label class="custom-control-label" v-bind:for="'attribute_status'+data.id" ></label>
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
	    	 
	    },
    }
</script>
