/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */
 

window.Vue = require('vue');
 
import 'vue-loading-overlay/dist/vue-loading.css';
import axios from 'axios';
import router from './theme/router'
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
import VueCountdownTimer from 'vuejs-countdown-timer';
Vue.use(VueCountdownTimer);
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
router.beforeEach((to, from, next) => {
 
 
  // let rules = window.account_setting.all_rules;
  // rules.push('');
  // rules.push('/');
  // rules.push('denid');
  // let path = to.path;
  // if(path.charAt(0) == '/'){
  //   path = path.substring(1);
  // }
  // if (!rules.includes(path) && !a) { 
      

  //     next({
  //         path: '/denid'
  //     })
  // }

  // This goes through the matched routes from last to first, finding the closest route with a title.
  // eg. if we have /some/deep/nested/route and /some, /deep, and /nested have titles, nested's will be chosen.
  const nearestWithTitle = to.matched.slice().reverse().find(r => r.meta && r.meta.title);

  // Find the nearest route element with meta tags.
  const nearestWithMeta = to.matched.slice().reverse().find(r => r.meta && r.meta.metaTags);
  const previousNearestWithMeta = from.matched.slice().reverse().find(r => r.meta && r.meta.metaTags);

  // If a route with a title was found, set the document (page) title to that value.
  if(nearestWithTitle) document.title = nearestWithTitle.meta.title;

  // Remove any stale meta tags from the document using the key attribute we set below.
  Array.from(document.querySelectorAll('[data-vue-router-controlled]')).map(el => el.parentNode.removeChild(el));

  // Skip rendering meta tags if there are none.
  if(!nearestWithMeta) return next();

  // Turn the meta tag definitions into actual elements in the head.
  nearestWithMeta.meta.metaTags.map(tagDef => {
    const tag = document.createElement('meta');

    Object.keys(tagDef).forEach(key => {
      tag.setAttribute(key, tagDef[key]);
    });

    // We use this to track which meta tags we create, so we don't interfere with other ones.
    tag.setAttribute('data-vue-router-controlled', '');

    return tag;
  })
  // Add the meta tags to the document head.
  .forEach(tag => document.head.appendChild(tag));

  next();
});
const app = new Vue({
	router,store,
	i18n,
    el: '#application',
    vuetify,
});
Vue.config.devtools = false
