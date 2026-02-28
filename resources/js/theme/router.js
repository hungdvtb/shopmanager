import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

export default new Router({
  mode: 'hash',
  base: process.env.BASE_URL,
  routes: [
    {
      path: '',
      component: () => import('./views/dashboard/Index'),
      children: [
        {
          name: 'Dashboard',
          path: 'denid',
          component: () => import('./views/dashboard/PermissionDenid'),
          meta: {
            title: 'Permission Denid' 
          }
        },
        // Dashboard
        {
          name: 'Dashboard',
          path: '/',
          component: () => import('./views/dashboard/Dashboard'),
          meta: {
            title: 'Dashboard' 
          }
        },
        // Pages 
        {
          name: 'Cài đặt người dùng',
          path: 'setting/user',
          meta: {
            title: 'Cài đặt người dùng' 
          },
          component: () => import('../components/admin/setting/User.vue'),
        },
        {
          name: 'Cài đặt thuộc tính',
          path: 'setting/attribute',
          meta: {
            title: 'Cài đặt thuộc tính' 
          },
          component: () => import('../components/admin/setting/Attribute.vue'),
        },
        {
          name: 'Cài đặt lead',
          path: 'setting/lead',
          meta: {
            title: 'Cài đặt Lead' 
          },
          component: () => import('../components/admin/setting/Lead.vue'),
        },
        {
          name: 'Cài đặt vận chuyển',
          path: 'setting/tracking',
          meta: {
            title: 'Cài đặt vận chuyển' 
          },
          component: () => import('../components/admin/setting/Tracking.vue'),
        },
        {
          name: 'Cài đặt kho',
          path: 'setting/warehouse',
          meta: {
            title: 'Cài đặt vận chuyển' 
          },
          component: () => import('../components/admin/setting/Warehouse.vue'),
        },
        // page chinhs
        {
          name: 'Quản lý sản phẩm',
          path: 'product',
          meta: {
            title: 'Quản lý sản phẩm' 
          },
          component: () => import('../components/admin/product/list/ProductListNew.vue'),
        },
        {
          name: 'Quản lý đơn hàng',
          path: 'order',
          meta: {
            title: 'Quản lý đơn hàng' 
          },
          component: () => import('../components/admin/order/list/OrderListNew.vue'),
        },
        {
          name: 'Xử lý lead',
          path: 'orderlead',
          meta: {
            title: 'Xử lý lead' 
          },
          
          component: () => import('../components/admin/order/list/Lead.vue'),
        },
        {
          name: 'Vận đơn',
          path: 'ordertracking',
          meta: {
            title: 'Quản lý vận đơn' 
          },
          component: () => import('../components/admin/tracking/TrackingListNew.vue'),
        },
        // Tables
        {
          name: 'Quản lý xuất nhập hàng',
          path: 'warehouse',
          meta: {
            title: 'Quản lý sản phẩm' 
          },
          component: () => import('../components/admin/inventory/List.vue'),
        },
        // Bao cao
        {
          name: 'Báo cáo doanh số',
          path: 'report/sale',
          meta: {
            title: 'Báo cáo doanh số' 
          },
          component: () => import('../components/admin/report/Sale.vue'),
        },
         {
          name: 'Marketing',
          path: 'marketing',
          meta: {
            title: 'Marketing' 
          },
          component: () => import('../components/admin/ads/DataList.vue'),
        },
        {
          name: 'Theo dõi đặt hàng',
          path: 'report/qty',
          meta: {
            title: 'Theo dõi đặt hàng' 
          },
          component: () => import('../components/admin/report/Inventory.vue'),
        },
        {
          name: 'Báo cáo Doanh số chi tiết theo ngày',
          path: 'report/saleproduct',
          meta: {
            title: 'Báo cáo Doanh số chi tiết theo ngày' 
          },
          component: () => import('../components/admin/report/ProductSaleByDate.vue'),
        },
        {
          name: 'Báo cáo tồn kho',
          path: 'report/stock',
          meta: {
            title: 'Báo cáo tồn kho' 
          },
          component: () => import('../components/admin/report/Stock.vue'),
        },
        {
          name: 'Thống kê doanh số',
          path: 'report/custom',
          meta: {
            title: 'Thống kê doanh số' 
          },
          component: () => import('../components/admin/report/Custom.vue'),
        },
      ],
    },
  ],
})
