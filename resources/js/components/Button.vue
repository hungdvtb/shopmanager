<template>
    <button :class="classes" @click="click(data)" v-html="name"> 
       
    </button>
</template>
<script type="text/javascript">
	export default {
		    props: {
		        data: {},
		        name: {},
		        click: {},
		        classes: {},
		    }
		}
</script>