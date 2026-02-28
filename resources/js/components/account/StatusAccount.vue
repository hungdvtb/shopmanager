<template>
    <span :class="badgeColor">
        {{ data.status ? "Kích hoạt" : "Dừng" }}
    </span>
</template>
<script>
	export default {
	    props: {
	        data: {
	            type: Object,
	            default: () => ({})
	        }
	    },
	    computed: {
	        badgeColor() {
	            return  { 
	                "bg-green-200": this.data.status,
	                "bg-red-200": !this.data.status
	            }
	        }
	    }
	}
</script>
