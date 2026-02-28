import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

export default new Router({
    mode: 'hash',
    base: process.env.BASE_URL,
    routes: [
        {
            // path: '',
            // component: () => import('./views/manager/Index'),
            // children: [
            //
            //     // Dashboard
            //     {
            //         name: 'Dashboard',
            //         path: '/',
            //         component: () => import('./views/dashboard/Dashboard'),
            //         meta: {
            //             title: 'Dashboard'
            //         }
            //     },
            //     {
            //         name: 'Quản lý tài khoản',
            //         path: 'accoung',
            //         meta: {
            //             title: 'Quản lý tài khoản'
            //         },
            //         component: () => import('../components/manager/account/List.vue'),
            //     },
            // ],
        },
    ],
})
