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

import PerfectScrollbar from 'vue2-perfect-scrollbar';
import 'vue2-perfect-scrollbar/dist/vue2-perfect-scrollbar.css';
import './admincustom.scss';
Vue.use(PerfectScrollbar);

Vue.component('report-sale', require('./components/admin/report/Sale.vue').default); 

Vue.component('report-inventory', require('./components/admin/report/InventoryReport.vue').default); 
Vue.component('report-saleproduct', require('./components/admin/report/ProductSaleByDate.vue').default); 

const app = new Vue({
    el: '#app',
    vuetify: Vuetify,
});
