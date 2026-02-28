<template>
    <button :class="classes" @click="click(data)" title="Update"> 
        {{ name }}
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