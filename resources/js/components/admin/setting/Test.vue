
<template>   
	<v-container>
		<loading :active.sync="isLoading"  
                    :is-full-page="fullPage"></loading>
		 
	</v-container>	 
</template>
<script>  
 	import draggable from "vuedraggable";
 	import Loading from 'vue-loading-overlay';
 	import FormOrder from './../order/list/FormOrderNew.vue'; 
 	import {_} from 'vue-underscore';
	export default {
	    data() {
		    return {  
		    	isLoading: false,
                fullPage: true, 
		    	 
		    	totalDesserts: 0,
		    	hide_column: [],
		    	image_zoom: '',
		    	zoomfull: false,
		    	dialog: false,
		        desserts: [],
		        search: null,
		        sortBy: 'id',
		        draw: 0,
        		sortDesc: true,  
		        loading: true,
		        searchTimeout: {},
		        filters: {},   
		        options: {},
		        selected: [],
		        headers: [ 
		          	
		        ],
		    } 
	  	},
	  	watch: { 
	  		draw:{
	  			handler(){
	  				 
	  				this.loadData()
		            .then(data => {
		             
		              this.desserts = data.items
		              this.totalDesserts = data.total
		            }); 
	  			},
	  			deep:true
	  		}, 
	  		search:{
	  			handler(){ 
	  				var self = this;
	  				clearTimeout(this.searchTimeout);
	  				this.searchTimeout = setTimeout(function(){
	  					self.loadData()
			            .then(data => {
			           
			              self.desserts = data.items
			              self.totalDesserts = data.total
			            }) 
	  				},500);
	  				
	  			},
	  			deep:true
	  		}, 
	      	options: {
		        handler () { 
		          this.loadData()
		            .then(data => {
		             
		              	this.desserts = data.items
		              	this.totalDesserts = data.total
		            })
		        },
	        	deep: true,
	      	},
	    },
	    mounted () {
	      
	    },
	  	methods: {
	  		 
		  	drawTable: function(){
		  		this.draw = this.draw + 1;
		  	},
		  	loadData () {
		        this.loading = true
		        var self = this; 
		        self.isLoading = true;
		        return new Promise((resolve, reject) => {

		          	const { sortBy, sortDesc, page, itemsPerPage } = this.options  
		          	this.options['search'] = this.search;
		          	this.axios.post('/admin/order/list', this.options )
                    .then(function(response){
                        self.loading = false
                        self.isLoading = false;
                        let items = response.data.items;
                        let total = response.data.total;  

			            resolve({
			              items,
			              total 
			            })
                    }).catch(error => {
	                   // alert('Xảy ra lỗi  load lại page')
	                   
	                });
		           
		        })
	      	},
	      
	  	},
	  	components:{  
		  	Loading
	  	},
	  	created: function(){ 
	  		 
	  	} 	
		    
	}
 </script> 