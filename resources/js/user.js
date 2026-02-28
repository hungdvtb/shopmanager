/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */
 

window.Vue = require('vue');
 
import 'vue-loading-overlay/dist/vue-loading.css';
import axios from 'axios';
import router from './theme/routeruser';
import VueAxios from 'vue-axios';
import Vuex from 'vuex'
import store from './theme/store'

import './theme/plugins/base'
import './theme/plugins/chartist'
import './theme/plugins/vee-validate'
import vuetify from './theme/plugins/vuetify'
import i18n from './theme/i18n'
Vue.use(Vuex)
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
 
Vue.component('account-list', require('./theme/views/user/UserAccount.vue').default); 
Vue.use(PerfectScrollbar);
 
const app = new Vue({
	router,store,
	i18n,
    el: '#application',
    vuetify,
});
Vue.config.devtools = false
