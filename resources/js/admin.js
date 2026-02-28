/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */
 

window.Vue = require('vue');
import DataTable from 'laravel-vue-datatable';
import VueInternationalization from 'vue-i18n';
import Locale from './vue-i18n-locales.generated';
import axios from 'axios';
import VueAxios from 'vue-axios';
import VueSlimScroll from 'vue-slimscroll';
import Vuelidate from 'vuelidate';
import Loading from 'vue-loading-overlay';
    // Import stylesheet
import 'vue-loading-overlay/dist/vue-loading.css';
import VueToastr from "vue-toastr";
// use plugin
import VueConfirmDialog from 'vue-confirm-dialog';
import PerfectScrollbar from 'vue2-perfect-scrollbar';
import 'vue2-perfect-scrollbar/dist/vue2-perfect-scrollbar.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-vue/dist/bootstrap-vue.css';
import './admincustom.scss';
 import { BootstrapVue,FormFilePlugin , FormGroupPlugin,FormInputPlugin } from 'bootstrap-vue';

 import Vuetify from '../plugins/vuetify';
Vue.use(BootstrapVue);
Vue.use(FormFilePlugin)
Vue.use(FormGroupPlugin)
Vue.use(FormInputPlugin)
Vue.use(PerfectScrollbar);
Vue.use(VueConfirmDialog);
Vue.component('vue-confirm-dialog', VueConfirmDialog.default);
Vue.use(VueToastr, {
 	  defaultTimeout: 3000,
	  defaultProgressBar: false,
	  defaultProgressBarValue: 0,
	  defaultType: "error",
	  defaultPosition: "toast-top-center",
	  defaultCloseOnHover: false, 
	  defaultClassNames: ["animated", "zoomInUp"]
});
Vue.use(Vuelidate);
Vue.use(VueSlimScroll);

Vue.use(DataTable);
Vue.use(VueAxios, axios);
Vue.config.productionTip = false
const i18n = new VueInternationalization({
    locale: 'en',
    messages: Locale
}); 

Vue.use(Loading);
// Role manager 
Vue.component('example-component', require('./components/ExampleComponent.vue').default);
Vue.component('role-list', require('./components/admin/account/rolemanager/RoleList.vue').default); 
Vue.component('attribute-list', require('./components/admin/attribute/AttributeList.vue').default);  
Vue.component('attribute-base', require('./components/admin/attribute/AttributeBase.vue').default);  
Vue.component('productcode-list', require('./components/admin/product/productcode/ProductCodeList.vue').default);  
Vue.component('order-setting', require('./components/admin/order/setting/Setting.vue').default);  


const app = new Vue({
	vuetify: Vuetify,
    el: '#app',
    i18n,
});

 
