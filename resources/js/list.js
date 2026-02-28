/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */
 

window.Vue = require('vue');

import Vuetify from '../plugins/vuetify';
import 'vue-loading-overlay/dist/vue-loading.css';
import axios from 'axios';
import VueAxios from 'vue-axios';
Vue.use(VueAxios, axios);
var VueCookie = require('vue-cookie');
Vue.use(VueCookie);
import VueToastr from "vue-toastr";
Vue.use(VueToastr)

import VueConfirmDialog from 'vue-confirm-dialog';

Vue.use(VueConfirmDialog);
 
import Loading from 'vue-loading-overlay';
Vue.use(Loading);
import underscore from 'vue-underscore'; 
 
Vue.use(underscore);
import excel from 'vue-excel-export'
 
Vue.use(excel)
import PerfectScrollbar from 'vue2-perfect-scrollbar';
import 'vue2-perfect-scrollbar/dist/vue2-perfect-scrollbar.css';
import './admincustom.scss';
Vue.use(PerfectScrollbar);

Vue.component('product-list', require('./components/admin/product/list/ProductList.vue').default);  
Vue.component('order-list', require('./components/admin/order/list/OrderList.vue').default);  
Vue.component('order-conversion-list', require('./components/admin/order/list/OrderConversionList.vue').default);  
Vue.component('conversion-setting', require('./components/admin/websiteconversion/Setting.vue').default);
Vue.component('transport-setting', require('./components/admin/transport/Setting.vue').default);  
Vue.component('warehouse-setting', require('./components/admin/warehouse/Setting.vue').default);  
Vue.component('tracking-list', require('./components/admin/tracking/TrackingList.vue').default);  
Vue.component('inventory-list', require('./components/admin/inventory/List.vue').default);  
Vue.component('adsdata-list', require('./components/admin/ads/DataList.vue').default);   
const app = new Vue({
    el: '#app',
    vuetify: Vuetify,
});
Vue.config.devtools = false
