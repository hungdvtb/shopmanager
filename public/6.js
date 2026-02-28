(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[6],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/DeleteList.vue?vue&type=script&lang=js&":
/*!*********************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/DeleteList.vue?vue&type=script&lang=js& ***!
  \*********************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vue_underscore__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue-underscore */ "./node_modules/vue-underscore/index.js");
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue-loading-overlay/dist/vue-loading.css */ "./node_modules/vue-loading-overlay/dist/vue-loading.css");
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_2__);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//



/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      isLoading: false,
      expanded: [],
      fullPage: true,
      totalDesserts: 0,
      desserts: [],
      search: '',
      sortBy: 'time_deleted',
      draw: 0,
      sortDesc: true,
      loading: false,
      searchTimeout: {},
      deletelistdialog: false,
      options: {},
      selected: [],
      headers: [{
        'text': 'Mã đơn hàng',
        'value': 'order_code',
        'width': 150
      }, {
        'text': 'Sản phẩm',
        'value': 'order_items'
      }, {
        'text': 'Tên khách hàng',
        'value': 'customer_name'
      }, {
        'text': 'Số điện thoại',
        'value': 'customer_phone'
      }, {
        'text': 'Địa chỉ',
        'value': 'customer_address'
      }, {
        'text': '',
        'value': 'action',
        'width': 150
      }]
    };
  },
  watch: {
    draw: {
      handler: function handler() {
        var _this = this;

        this.loadData().then(function (data) {
          _this.desserts = data.items;
          _this.totalDesserts = data.total;
        });
      },
      deep: true
    },
    search: {
      handler: function handler() {
        var self = this;
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(function () {
          self.loadData().then(function (data) {
            self.desserts = data.items;
            self.totalDesserts = data.total;
          });
        }, 500);
      },
      deep: true
    },
    options: {
      handler: function handler() {
        var _this2 = this;

        this.loadData().then(function (data) {
          _this2.desserts = data.items;
          _this2.totalDesserts = data.total;
        });
      },
      deep: true
    }
  },
  mounted: function mounted() {},
  methods: {
    revertItem: function revertItem(item) {
      this.isLoading = true;
      var self = this;
      this.axios.post('/admin/order/revertdelete', {
        id: item.id
      }).then(function (response) {
        self.isLoading = false;
        self.drawTable();
      })["catch"](function (error) {
        self.isLoading = false;
      });
    },
    orderItems: function orderItems(item) {
      var items = [];
      var order_items = JSON.parse(item.order_item_data);

      vue_underscore__WEBPACK_IMPORTED_MODULE_1__["_"].each(order_items, function (it) {
        items.push('(' + it.qty + ')' + it.sku);
      });

      return items.join(',');
    },
    drawTable: function drawTable() {
      this.draw = this.draw + 1;
    },
    show: function show() {
      this.drawTable();
      this.deletelistdialog = true;
    },
    loadData: function loadData() {
      var _this3 = this;

      this.loading = true;
      var self = this;
      return new Promise(function (resolve, reject) {
        var _this3$options = _this3.options,
            sortBy = _this3$options.sortBy,
            sortDesc = _this3$options.sortDesc,
            page = _this3$options.page,
            itemsPerPage = _this3$options.itemsPerPage;
        var filter_apply = _this3.filters;
        _this3.options['search'] = _this3.search;

        _this3.axios.post('/admin/order/deletelist', _this3.options).then(function (response) {
          self.loading = false;
          var items = response.data.items;
          var total = response.data.total;
          resolve({
            items: items,
            total: total
          });
        })["catch"](function (error) {
          // alert('Xảy ra lỗi  load lại page')
          self.loading = false;
        });
      });
    }
  },
  components: {
    Loading: vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default.a
  },
  created: function created() {
    var self = this;
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=script&lang=js&":
/*!***********************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "./node_modules/@babel/runtime/regenerator/index.js");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue-loading-overlay/dist/vue-loading.css */ "./node_modules/vue-loading-overlay/dist/vue-loading.css");
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vuedraggable */ "./node_modules/vuedraggable/dist/vuedraggable.common.js");
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(vuedraggable__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _FormOrderNew_vue__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./FormOrderNew.vue */ "./resources/js/components/admin/order/list/FormOrderNew.vue");
/* harmony import */ var _DeleteList_vue__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./DeleteList.vue */ "./resources/js/components/admin/order/list/DeleteList.vue");
/* harmony import */ var _inventory_Form_vue__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../inventory/Form.vue */ "./resources/js/components/admin/inventory/Form.vue");
/* harmony import */ var vue_underscore__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vue-underscore */ "./node_modules/vue-underscore/index.js");


function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _createForOfIteratorHelper(o) { if (typeof Symbol === "undefined" || o[Symbol.iterator] == null) { if (Array.isArray(o) || (o = _unsupportedIterableToArray(o))) { var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var it, normalCompletion = true, didErr = false, err; return { s: function s() { it = o[Symbol.iterator](); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//







/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      isLoading: false,
      attributes_filter_with_key: window.account_setting.order_attributes_filter_with_key,
      attributes_filter: window.account_setting.order_attributes_filter,
      filter_default: [],
      import_result: {
        message: '',
        items: []
      },
      export_columns_available: [],
      export_column_selected: [],
      hide_import_column: [],
      hide_header_export: [],
      fail_data: [],
      update_attribute_dialog: false,
      export_columns: {},
      total_base_price: 0,
      total_sale_price: 0,
      import_result_dialog: false,
      import_dialog: false,
      file_import: null,
      type_import_order: 'default',
      type_import_order_option: [{
        value: 'default',
        text: 'Mặc định'
      }, {
        value: 'shopee',
        text: 'Shopee'
      }, {
        value: 'status',
        text: 'Cập nhật trạng thái'
      }],
      order_status_options: window.account_setting.order_status_options,
      order_status_options_setting: window.account_setting.order_status_options_setting,
      list_trans: window.account_setting.list_trans,
      list_warehouse: window.account_setting.list_warehouse,
      create_shipment_dialog: false,
      status_change: '',
      change_status_dialog: false,
      attribute_change: null,
      attribute_change_code: '',
      attribute_change_value: null,
      attribute_change_list: [],
      result_tracking: [],
      height_table: 210,
      result_traking_dialog: false,
      setting_select: {
        trans_type: [{
          value: 'fly',
          text: 'Đường bay'
        }, {
          value: 'road',
          text: 'Đường bộ'
        }],
        trans_time: [{
          value: '0',
          text: 'Mặc định'
        }, {
          value: '1',
          text: 'Sáng'
        }, {
          value: '2',
          text: 'Chiều'
        }, {
          value: '3',
          text: 'Tối'
        }],
        pick_time: [{
          value: '0',
          text: 'Mặc định'
        }, {
          value: '1',
          text: 'Sáng'
        }, {
          value: '2',
          text: 'Chiều'
        }, {
          value: '3',
          text: 'Tối'
        }]
      },
      fullPage: true,
      data_tracking: {
        trans_id: null,
        warehouse: null,
        pick_money: true,
        free_ship: true,
        easy_break: true,
        api_token: null,
        pick_store: true,
        trans_time: '0',
        pick_time: '0',
        trans_type: 'fly',
        note: '',
        dvvc: ''
      },
      singleExpand: true,
      expanded: [],
      dialog_delelte: false,
      rules: [function (v) {
        return !!v || 'Trường bắt buộc';
      }],
      valid_traking: true,
      reason: '',
      filter_text: ['text', 'textarea', 'link'],
      totalDesserts: 0,
      hide_column: [],
      image_zoom: '',
      zoomfull: false,
      dialog: false,
      result_complete: 0,
      total_send: 0,
      desserts: [],
      search: '',
      sortBy: 'order_date',
      draw: 0,
      sortDesc: true,
      filter_apply: {},
      menu_filter: '',
      menu_column: '',
      loading: true,
      searchTimeout: {},
      filters: {},
      options: {},
      selected: [],
      update_price_dialog: false,
      change_price_option: {
        start_date: null,
        end_date: null,
        step: 1,
        data_price: []
      },
      headers: [],
      quick_send_tracking_dialog: false,
      item_send_tracking: {
        'id': null,
        'order_code': '',
        'tracking_number': '',
        'pick_money': '',
        'trans_id': ''
      }
    };
  },
  watch: {
    attribute_change: function attribute_change(newvalue) {
      this.attribute_change_value = null;
    },
    export_column_selected: function export_column_selected(newValue) {
      this.export_columns = {};
      var savecookie = [];
      var self = this;

      vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(newValue, function (col) {
        self.export_columns[col.text] = col.value;
        savecookie.push(col.value);
      });

      localStorage[window.account_setting.account_id + 'export_columns'] = JSON.stringify(savecookie);
    },
    headers: function headers(newValue) {
      var savecookie = [];
      $.each(newValue, function (i, h) {
        savecookie.push(h.value);
      });
      localStorage[window.account_setting.account_id + 'user_header_cookie_order'] = JSON.stringify(savecookie);
    },
    draw: {
      handler: function handler() {
        var _this = this;

        this.loadData().then(function (data) {
          _this.desserts = data.items;
          _this.totalDesserts = data.total;
        });
      },
      deep: true
    },
    search: {
      handler: function handler() {
        var self = this;
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(function () {
          self.loadData().then(function (data) {
            self.desserts = data.items;
            self.totalDesserts = data.total;
          });
        }, 1000);
      },
      deep: true
    },
    options: {
      handler: function handler() {
        var _this2 = this;

        this.loadData().then(function (data) {
          _this2.desserts = data.items;
          _this2.totalDesserts = data.total;
        });
      },
      deep: true
    }
  },
  mounted: function mounted() {// this.loadData()
    //  .then(data => {
    //    this.desserts = data.items
    //    this.totalDesserts = data.total
    //  })
  },
  methods: {
    selectedAttribute: function selectedAttribute() {
      this.attribute_change_value = null;
    },
    updateAttribute: function updateAttribute() {
      this.update_attribute_dialog = true;
      this.attribute_change = null;
      this.attribute_change_value = null;
    },
    coloraddress: function coloraddress(item) {
      return item.district && item.province && item.ward ? 'secondary--text' : '';
    },
    createinventoryform: function createinventoryform() {
      var result_tracking = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].map(this.result_tracking, function (slt) {
        if (slt.error == false) {
          return slt.order_code;
        }
      });

      var selected_orders = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].filter(this.selected, function (slt) {
        return result_tracking.includes(slt.order_code);
      });

      this.showFormInventory(selected_orders);
    },
    uncheckselect: function uncheckselect() {
      this.selected = [];
    },
    copyorder: function copyorder() {
      var item = this.selected[0];
      item = JSON.parse(JSON.stringify(item));
      item.id = null;
      this.editItem(item);
    },
    settracking: function settracking() {
      var self = this;
      this.axios.post('/admin/order/settracking', {
        item_data: this.item_send_tracking
      }).then(function (response) {
        self.$toastr.s('Cài đặt  vận đơn thành công');
        self.quick_send_tracking_dialog = false;
        self.drawTable();
      });
    },
    changePrice: function changePrice() {
      var self = this;
      self.axios.post('/admin/order/updatepriceorderitem', {
        data: self.change_price_option
      }).then(function (response) {
        self.change_price_option = {
          start_date: null,
          end_date: null,
          step: 1,
          data_price: []
        };
        self.update_price_dialog = false;
        self.isLoading = false;
      })["catch"](function (error) {
        self.$toastr.w(error.response.data.message);
        self.isLoading = false;
      });
    },
    loadListItemChangePrice: function loadListItemChangePrice() {
      var self = this;
      this.isLoading = true;
      self.axios.post('/admin/order/listitemupdate', {
        data: self.change_price_option
      }).then(function (response) {
        self.change_price_option.data_price = response.data;
        self.change_price_option.step = 2;
        self.isLoading = false;
      })["catch"](function (error) {
        self.$toastr.w(error.response.data.message);
        self.isLoading = false;
      });
    },
    quicksendtracking: function quicksendtracking() {
      var item = this.selected[0];
      item = JSON.parse(JSON.stringify(item));
      this.item_send_tracking = {
        'id': item.id,
        'order_code': item.order_code,
        'tracking_number': '',
        'pick_money': item.order_grand_total,
        'trans_id': null
      };
      this.quick_send_tracking_dialog = true;
    },
    showdeleteList: function showdeleteList() {
      this.$refs.deletelist.show();
    },
    showUpdatePrice: function showUpdatePrice() {
      this.update_price_dialog = true;
    },
    showFormInventory: function showFormInventory(orders) {
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!

      var yyyy = today.getFullYear();
      today = yyyy + '-' + mm + '-' + dd;
      var data_form = {
        id: null,
        warehouse: null,
        shipping_fee: 0,
        qty_total_success: 0,
        grand_total_success: 0,
        grand_total: 0,
        qty_total: 0,
        note: '',
        type: null,
        status: 1,
        created_date: today
      };

      if (orders) {
        data_form.type = 2;
      }

      var item_selected = {};
      var note_selected = [];
      var order_ids = [];
      var selected = this.selected;

      if (orders) {
        selected = orders;
      }

      vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(JSON.parse(JSON.stringify(selected)), function (slt) {
        note_selected.push(slt.order_code);
        order_ids.push(slt.id);
        var order_item_data = JSON.parse(slt.order_item_data);

        vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(order_item_data, function (order_item) {
          if (typeof item_selected[order_item.sku] == 'undefined') {
            item_selected[order_item.sku] = {
              id: '',
              purchase_id: '',
              sku: order_item.sku,
              parent_sku: order_item.parent_sku,
              price: order_item.base_price,
              qty: order_item.qty,
              qty_success: 0,
              name: order_item.name,
              sub_total: 0,
              shipping_fee: 0,
              status: 1,
              item_note: ''
            };
            item_selected[order_item.sku].sub_total = item_selected[order_item.sku].qty * item_selected[order_item.sku].price;
          } else {
            item_selected[order_item.sku].qty -= -order_item.qty;
          }
        });
      });

      data_form.data_item = JSON.stringify(vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].map(item_selected, function (it) {
        return it;
      }));
      data_form.note = note_selected.join(',');
      data_form.order_ids = order_ids;
      this.$refs.form_inventory.setData(data_form);
      this.$refs.form_inventory.show();
    },
    importdata: function importdata() {
      var self = this;
      var data_import = this.file_import;

      if (!data_import) {
        return false;
      }

      var data = new FormData();
      data.append('file', data_import);
      data.append('type', self.type_import_order);
      this.isLoading = true;
      self.axios.post('/admin/order/importdata', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }).then(function (response) {
        self.import_result_dialog = true;
        self.import_result = response.data.result;
        self.drawTable();
        self.import_dialog = false;
        self.file_import = null;
        self.isLoading = false;
        self.fail_data = response.data.all_item_missing;
      })["catch"](function (error) {
        self.$toastr.w(error.response.data.message);
        self.isLoading = false;
      });
    },
    changAttributeConfirm: function changAttributeConfirm() {
      var self = this;

      var selected_ids = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].map(this.selected, function (slt) {
        return slt.id;
      });

      console.log(this.attribute_change_value);
      this.axios.post('/admin/order/changeattribute', {
        ids: selected_ids,
        attribute_change: this.attribute_change.attribute_code,
        value: this.attribute_change_value
      }).then(function (response) {
        self.$toastr.s('Cập nhật thông tin thành công');
        self.update_attribute_dialog = false;
        self.drawTable();
      });
    },
    changSattusConfirm: function changSattusConfirm() {
      var self = this;

      var selected_ids = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].map(this.selected, function (slt) {
        return slt.id;
      });

      this.axios.post('/admin/order/changestatus', {
        status: this.status_change,
        ids: selected_ids
      }).then(function (response) {
        self.$toastr.s('Chuyển trạng thái thành công');
        self.change_status_dialog = false;
        self.drawTable();
      });
    },
    changeStatus: function changeStatus() {
      this.change_status_dialog = true;
    },
    sendtracking: function () {
      var _sendtracking = _asyncToGenerator( /*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee2() {
        var self;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                self = this;
                this.$refs.form_tracking.validate();
                self = this;
                setTimeout( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee() {
                  var slt, _self$options, sortBy, sortDesc, page, itemsPerPage, currentSort, isDesc, selected_orders, _iterator, _step, order, order_code, data_post;

                  return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
                    while (1) {
                      switch (_context.prev = _context.next) {
                        case 0:
                          if (!(self.valid_traking == false)) {
                            _context.next = 2;
                            break;
                          }

                          return _context.abrupt("return", false);

                        case 2:
                          slt = JSON.parse(JSON.stringify(self.selected));
                          _self$options = self.options, sortBy = _self$options.sortBy, sortDesc = _self$options.sortDesc, page = _self$options.page, itemsPerPage = _self$options.itemsPerPage;
                          currentSort = sortBy[0];
                          isDesc = sortDesc[0];

                          if (isDesc) {
                            slt = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].sortBy(slt, currentSort).reverse();
                          } else {
                            slt = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].sortBy(slt, currentSort);
                          }

                          console.log(slt);
                          selected_orders = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].map(slt, function (slt) {
                            var dt_order = {
                              products: [],
                              order: {}
                            };
                            var order_items = JSON.parse(slt.order_item_data);

                            vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(order_items, function (it) {
                              dt_order.products.push({
                                name: '(' + it.qty + ')' + it.name,
                                weight: it.weight > 9 ? parseInt(it.weight) / 1000 : 0.01,
                                quantity: it.qty,
                                product_code: it.id
                              });
                              total_weight += parseInt(it.weight);
                            });

                            var total_weight = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].reduce(dt_order.product, function (mm, order_item) {
                              return mm + (parseInt(order_item.weight) || 0);
                            }, 0);

                            total_weight = total_weight == 0 ? 0.1 : total_weight;
                            var dt_warehouse = self.data_tracking.warehouse;
                            var dt_trans = self.data_tracking;
                            dt_order.order = {
                              id: slt.order_code,
                              pick_name: dt_warehouse.name,
                              pick_address: dt_warehouse.address,
                              pick_province: dt_warehouse.province,
                              pick_district: dt_warehouse.district,
                              pick_ward: dt_warehouse.ward,
                              pick_tel: dt_warehouse.phone,
                              tel: slt.customer_phone,
                              name: slt.customer_name,
                              address: slt.customer_address,
                              province: slt.province,
                              district: slt.district,
                              ward: slt.ward,
                              hamlet: 'Khác',
                              street: slt.customer_address,
                              email: 'test@gmail.com',
                              value: slt.order_grand_total,
                              //total_weight: total_weight,
                              is_freeship: dt_trans.free_ship ? 1 : 0,
                              pick_money: slt.order_grand_total,
                              note: dt_trans.note,
                              transport: dt_trans.trans_type,
                              tags: [dt_trans.easy_break ? 1 : null]
                            };
                            return dt_order;
                          });
                          self.result_tracking = [];
                          self.create_shipment_dialog = false;
                          self.result_traking_dialog = true;
                          self.total_send = selected_orders.length;
                          console.log(selected_orders);
                          _iterator = _createForOfIteratorHelper(selected_orders);
                          _context.prev = 15;

                          _iterator.s();

                        case 17:
                          if ((_step = _iterator.n()).done) {
                            _context.next = 25;
                            break;
                          }

                          order = _step.value;
                          order_code = order.order.id;
                          data_post = {
                            order_data: order,
                            tracking_option: self.data_tracking
                          };
                          _context.next = 23;
                          return self.axios.post('/admin/order/sendtracking', data_post).then(function (response) {
                            var or_c = response.data.order_code;
                            self.result_tracking.push(response.data);
                          });

                        case 23:
                          _context.next = 17;
                          break;

                        case 25:
                          _context.next = 30;
                          break;

                        case 27:
                          _context.prev = 27;
                          _context.t0 = _context["catch"](15);

                          _iterator.e(_context.t0);

                        case 30:
                          _context.prev = 30;

                          _iterator.f();

                          return _context.finish(30);

                        case 33:
                        case "end":
                          return _context.stop();
                      }
                    }
                  }, _callee, null, [[15, 27, 30, 33]]);
                })), 100);

              case 4:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this);
      }));

      function sendtracking() {
        return _sendtracking.apply(this, arguments);
      }

      return sendtracking;
    }(),
    inittrackingoption: function inittrackingoption() {
      var tracking_selected = this.data_tracking.trans_id;

      if (tracking_selected) {
        var tracking = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].find(JSON.parse(JSON.stringify(this.list_trans)), function (tr) {
          return tr.id == tracking_selected;
        });

        var data_tracking = JSON.parse(JSON.stringify(tracking.connect_setting));

        if (tracking.trans_type == 'spx') {
          this.data_tracking.dvvc = tracking.trans_type;
          this.data_tracking = _objectSpread(_objectSpread({}, this.data_tracking), data_tracking);
        } else {
          this.data_tracking.pick_money = data_tracking.pick_money;
          this.data_tracking.free_ship = data_tracking.free_ship;
          this.data_tracking.api_token = data_tracking.api_token;
          this.data_tracking.pick_store = data_tracking.pick_store;
          this.data_tracking.trans_time = data_tracking.trans_time;
          this.data_tracking.pick_time = data_tracking.pick_time;
          this.data_tracking.trans_type = data_tracking.trans_type;
          this.data_tracking.note = data_tracking.note;
          this.data_tracking.dvvc = tracking.trans_type;
        }
      }
    },
    removeshippment: function removeshippment() {
      var self = this;

      var selected_ids = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].map(this.selected, function (slt) {
        return slt.id;
      });

      var checking = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].filter(this.desserts, function (slt) {
        return selected_ids.includes(slt.id) && slt.is_send_tracking == 0;
      });

      if (checking.length) {
        vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(checking, function (ck) {
          self.$toastr.w('Đơn hàng: ' + ck.order_code + ' chưa được gửi vận chuyển');
        });

        return false;
      } else {
        if (confirm('Xác nhận huỷ gửi vận chuyển')) {
          self.axios.post('/admin/order/removeshippment', {
            ids: selected_ids
          }).then(function (response) {
            self.$toastr.s('Huỷ vận chuyển thành công');
            self.drawTable();
          });
        }
      }
    },
    createshipment: function createshipment() {
      var self = this;

      var selected_id_delete = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].map(this.selected, function (slt) {
        return slt.id;
      });

      var checking = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].filter(this.desserts, function (slt) {
        return selected_id_delete.includes(slt.id) && (slt.district == null || slt.ward == null || slt.province == null);
      });

      if (checking.length) {
        vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(checking, function (ck) {
          self.$toastr.w('Đơn hàng: ' + ck.order_code + ' chưa chọn quận/huyện phường/xã');
        });

        return false;
      }

      var checking = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].filter(this.desserts, function (slt) {
        return selected_id_delete.includes(slt.id) && slt.is_send_tracking == 1;
      });

      if (checking.length) {
        vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(checking, function (ck) {
          self.$toastr.w('Đơn hàng: ' + ck.order_code + ' đã được gửi vận chuyển');
        });

        return false;
      }

      this.create_shipment_dialog = true;
    },
    removeSelected: function removeSelected() {
      var self = this;
      this.dialog_delelte = false;
      this.reason = '';

      var selected_id_delete = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].map(this.selected, function (slt) {
        return slt.id;
      });

      this.axios.post('/admin/order/removemany', {
        deleted_ids: selected_id_delete
      }).then(function (response) {
        self.$toastr.s('Xoá thành công');
        self.selected = [];
        self.drawTable();
      });
    },
    orderItems: function orderItems(item) {
      var items = [];
      var order_items = JSON.parse(item.order_item_data);

      vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(order_items, function (it) {
        items.push('(' + it.qty + ')' + it.sku);
      });

      return items.join(',');
    },
    confirmRemove: function confirmRemove() {
      this.dialog_delelte = true;
    },
    changezoom: function changezoom() {
      if (this.zoomfull == false) {
        this.zoomfull = true;
      } else {
        this.zoomfull = false;
      }
    },
    viewImage: function viewImage(url) {
      this.image_zoom = url;
      this.dialog = true;
    },
    deleteItem: function deleteItem(item) {
      if (confirm('Xác nhận xoá')) {
        var id = item.id;
        var self = this;
        this.axios["delete"]('/admin/order/remove/' + id).then(function (response) {
          self.$toastr.s('Xoá thành công');
          self.drawTable();
        });
      }
    },
    dbclickEvent: function dbclickEvent(event, _ref2) {
      var item = _ref2.item;
      this.editItem(item);
    },
    editItem: function editItem(item) {
      item = JSON.parse(JSON.stringify(item));
      item = this.revertDataAttribute(item);
      this.$refs.order_form.setData(item);
      this.$refs.order_form.show();
    },
    showFormEdit: function showFormEdit() {
      this.$refs.order_form.setData();
      this.$refs.order_form.show();
    },
    getFilterLabel: function getFilterLabel(attribute_data, attribute_code) {
      var attribute_properties = this.attributes_filter_with_key[attribute_code];
      var label = attribute_properties.attribute_label;
      var value = attribute_data;

      if (attribute_properties.attribute_type == 'boolean' || attribute_properties.attribute_type == 'select' || attribute_properties.attribute_type == 'multiselect') {
        value = [];
        $.each(attribute_data, function (id, vl) {
          value.push(attribute_properties.options[vl]);
        });
        value = value.join();
      }

      if (attribute_properties.attribute_type == 'date' || attribute_properties.attribute_type == 'number') {
        if (attribute_data['from'] != null) {
          value = 'Sau:' + attribute_data['from'];
        }

        if (attribute_data['to'] != null) {
          value = 'Trước:' + attribute_data['to'];
        }

        if (attribute_data['from'] != null && attribute_data['to'] != null) {
          value = attribute_data['from'] + ' - ' + attribute_data['to'];
        }
      }

      return label + ': ' + value;
    },
    removeFilter: function removeFilter(filter_name) {
      var filter_default = JSON.parse(JSON.stringify(window.account_setting.order_filter_default));
      this.filter_apply[filter_name] = filter_default[filter_name];
      this.filter_default[filter_name] = filter_default[filter_name];
      this.drawTable();
    },
    applyfilter: function applyfilter() {
      this.menu_filter = false;
      this.filter_apply = JSON.parse(JSON.stringify(this.filter_default));
      this.drawTable();
    },
    viewPurchaseForm: function viewPurchaseForm(id) {
      var self = this;
      self.isLoading = true;
      this.axios.post('/admin/inventory/getinfo', {
        id: id
      }).then(function (response) {
        var item = response.data;
        var dtitem = JSON.parse(JSON.stringify(item));
        self.$refs.form_inventory.setData(dtitem);
        self.$refs.form_inventory.show();
        self.isLoading = false;
      });
    },
    showFilter: function showFilter(attribute_data, attribute_code) {
      if (attribute_data == null) {
        return false;
      }

      var attribute_properties = this.attributes_filter_with_key[attribute_code];
      var type = attribute_properties.attribute_type;

      if (type == 'date' || type == 'number') {
        if (attribute_data['from'] == null && attribute_data['to'] == null) {
          return false;
        }
      }

      return true;
    },
    drawTable: function drawTable() {
      this.draw = this.draw + 1;
    },
    loadData: function loadData() {
      var _this3 = this;

      this.loading = true;
      var self = this;
      return new Promise(function (resolve, reject) {
        var _this3$options = _this3.options,
            sortBy = _this3$options.sortBy,
            sortDesc = _this3$options.sortDesc,
            page = _this3$options.page,
            itemsPerPage = _this3$options.itemsPerPage;
        var filter_apply = _this3.filter_apply;
        _this3.options['filter_apply'] = filter_apply;
        _this3.options['search'] = _this3.search;
        localStorage[window.account_setting.account_id + 'filter_save_cookie_order'] = JSON.stringify(_this3.options);

        _this3.axios.post('/admin/order/list', _this3.options).then(function (response) {
          self.loading = false;
          var items = response.data.items;
          var total = response.data.total;
          self.convertDataAttribute(items);
          var items_with_key = {};

          vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(items, function (item) {
            item.customer_phone = '0' + item.customer_phone;
            var order_item_data = JSON.parse(item.order_item_data);
            item.qty_total = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].reduce(order_item_data, function (mm, order_item) {
              return mm + (parseInt(order_item.qty) || 0);
            }, 0);
            item.weight_total = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].reduce(order_item_data, function (mm, order_item) {
              return mm + (parseInt(order_item.weight) || 0) * (parseInt(order_item.qty) || 0);
            }, 0);
            items_with_key[item.id] = item;
          });

          self.total_base_price = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].reduce(items, function (memo, item) {
            return memo + (parseInt(item.order_sub_total) || 0); // var order_item_data = JSON.parse(item.order_item_data);
            //    return memo + _.reduce(order_item_data, function (mm, order_item) {
            //     return mm + (parseInt(order_item.base_price)* parseInt(order_item.qty) || 0);
            // }, 0);
          }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
          self.total_sale_price = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].reduce(items, function (mm, item) {
            return mm + (parseInt(item.order_grand_total) || 0);
          }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';

          vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(self.selected, function (itslt, key) {
            if (typeof items_with_key[itslt.id] != 'undefined') {
              self.selected[key] = items_with_key[itslt.id];
            }
          });

          resolve({
            items: items,
            total: total
          });
        })["catch"](function (error) {
          // alert('Xảy ra lỗi  load lại page')
          self.$toastr.w('Xảy ra lỗi  load lại page');
          self.loading = false;
        });
      });
    },
    revertDataAttribute: function revertDataAttribute(item) {
      var attribute_properties = this.attributes_filter_with_key;
      $.each(item, function (attr_code, value) {
        if (value != null) {
          if (typeof attribute_properties[attr_code] != 'undefined') {
            var attr_pro = attribute_properties[attr_code];

            if (attr_pro.attribute_type == 'select' || attr_pro.attribute_type == 'multiselect') {
              var vl = value;
              vl = vl.toString();
              vl = vl.split(',');
              var optt = {};
              $.each(attr_pro.options, function (iddd, vvvv) {
                optt[vvvv] = parseInt(iddd);
              });
              $.each(vl, function (i, v) {
                vl[i] = optt[v];
              });

              if (attr_pro.attribute_type == 'select') {
                vl = vl[0];
              }

              item[attr_code] = vl;
            }
          }
        } else {
          item[attr_code] = '';
        }
      });
      return item;
    },
    convertDataAttribute: function convertDataAttribute(items) {
      var attribute_properties = this.attributes_filter_with_key;
      $.each(items, function (id, item) {
        var r_item = JSON.parse(JSON.stringify(item));
        item.order_status_key = r_item.order_status;
        $.each(item, function (attr_code, value) {
          if (value != null) {
            if (typeof attribute_properties[attr_code] != 'undefined') {
              var attr_pro = attribute_properties[attr_code];

              if (attr_pro.attribute_type == 'select' || attr_pro.attribute_type == 'multiselect') {
                var vl = value;
                vl = vl.toString();
                vl = vl.split(',');
                $.each(vl, function (i, v) {
                  vl[i] = attr_pro.options[v];
                });
                vl = vl.join();
                items[id][attr_code] = vl;
              }
            }
          }
        });
      });
    }
  },
  components: {
    'form-order': _FormOrderNew_vue__WEBPACK_IMPORTED_MODULE_4__["default"],
    'loading': vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1___default.a,
    'deletelist': _DeleteList_vue__WEBPACK_IMPORTED_MODULE_5__["default"],
    'form-inventory': _inventory_Form_vue__WEBPACK_IMPORTED_MODULE_6__["default"]
  },
  created: function created() {
    var self = this;
    this.attribute_change_list = window.account_setting.order_attributes;
    this.filter_apply = JSON.parse(JSON.stringify(window.account_setting.order_filter_default));
    this.filter_default = JSON.parse(JSON.stringify(window.account_setting.order_filter_default));
    this.headers = JSON.parse(JSON.stringify(window.account_setting.order_header_default));
    this.export_column_selected = JSON.parse(JSON.stringify(window.account_setting.order_header_default));
    var filter_cookie = localStorage[window.account_setting.account_id + 'filter_save_cookie_order'];

    var old_filter_apply_key = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].keys(this.filter_apply);

    var default_filter = this.filter_apply;

    if (filter_cookie) {
      var filter_apply = JSON.parse(filter_cookie).filter_apply;

      var newfilter_apply = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].keys(filter_apply);

      var diff = vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].difference(newfilter_apply, old_filter_apply_key).concat(vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].difference(old_filter_apply_key, newfilter_apply));

      vue_underscore__WEBPACK_IMPORTED_MODULE_7__["_"].each(diff, function (dif) {
        if (dif in filter_apply) {
          delete filter_apply[dif];
        } else {
          filter_apply[dif] = default_filter[dif];
        }
      });

      this.filter_apply = filter_apply;
      this.filter_default = filter_apply;
      this.search = JSON.parse(filter_cookie).search;
    }

    var export_columns_save = localStorage[window.account_setting.account_id + 'export_columns'];

    if (export_columns_save != null || export_columns_save == '[]') {
      var header_import_with_key = JSON.parse(JSON.stringify(window.account_setting.order_header_default_with_key));
      export_columns_save = JSON.parse(export_columns_save);
      var header_export = [];
      var headerorder_export = [];
      var hide_header_export = [];
      var svcookie = [];
      $.each(header_import_with_key, function (key, item) {
        if (export_columns_save.includes(key)) {} else {
          hide_header_export.push(item);
        }
      });
      $.each(export_columns_save, function (i, v) {
        if (typeof header_import_with_key[v] != 'undefined') {
          header_export.push(header_import_with_key[v]);
          svcookie.push(header_import_with_key[v]['value']);
        }
      });
      this.export_column_selected = header_export;
      this.hide_header_export = hide_header_export;
      localStorage[window.account_setting.account_id + 'export_columns'] = JSON.stringify(svcookie);
    }

    var savecookie = localStorage[window.account_setting.account_id + 'user_header_cookie_order'];
    $('body').on('drawTable', function () {
      self.drawTable();
    }); //  if(savecookie == null){
    // 	savecookie = ['tracking_number','order_status','fulladdress','tracking_status','user_note','shipping_real','pick_money' ,'cod_received','cod_missing','cod_checked','tracking_created'];
    // 	savecookie = JSON.stringify(savecookie);
    // }

    if (savecookie != null && savecookie != '[]') {
      var header_with_key = JSON.parse(JSON.stringify(window.account_setting.order_header_default_with_key));
      savecookie = JSON.parse(savecookie);
      var header = [];
      var headerorder = [];
      var hide_header = [];
      var save_cookie = [];
      $.each(header_with_key, function (key, item) {
        if (savecookie.includes(key)) {} else {
          hide_header.push(item);
        }
      });
      $.each(savecookie, function (i, v) {
        if (typeof header_with_key[v] != 'undefined') {
          header.push(header_with_key[v]);
          save_cookie.push(header_with_key[v]['value']);
        }
      });
      this.headers = header;
      this.hide_column = hide_header;
      localStorage[window.account_setting.account_id + 'user_header_cookie_order'] = JSON.stringify(save_cookie);
    }
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/DeleteList.vue?vue&type=template&id=31070fc4&":
/*!*************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/DeleteList.vue?vue&type=template&id=31070fc4& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function() {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "v-dialog",
    {
      attrs: { "max-width": "1600" },
      model: {
        value: _vm.deletelistdialog,
        callback: function($$v) {
          _vm.deletelistdialog = $$v
        },
        expression: "deletelistdialog"
      }
    },
    [
      _c("loading", {
        attrs: { active: _vm.isLoading, "is-full-page": _vm.fullPage },
        on: {
          "update:active": function($event) {
            _vm.isLoading = $event
          }
        }
      }),
      _vm._v(" "),
      _c(
        "v-card",
        [
          _c("v-card-title", { staticClass: "headline" }, [
            _vm._v("Đơn đã xóa")
          ]),
          _vm._v(" "),
          _c(
            "v-card-text",
            [
              _c("v-data-table", {
                staticClass: "elevation-1",
                attrs: {
                  headers: _vm.headers,
                  items: _vm.desserts,
                  options: _vm.options,
                  "item-key": "id",
                  "show-select": "",
                  search: _vm.search,
                  "sort-by": _vm.sortBy,
                  "sort-desc": _vm.sortDesc,
                  "server-items-length": _vm.totalDesserts,
                  loading: _vm.loading,
                  "fixed-header": "",
                  height: "calc(100vh - 300px)",
                  "footer-props": {
                    itemsPerPageOptions: [30, 50, 100, 500]
                  }
                },
                on: {
                  "update:options": function($event) {
                    _vm.options = $event
                  },
                  "update:sortBy": function($event) {
                    _vm.sortBy = $event
                  },
                  "update:sort-by": function($event) {
                    _vm.sortBy = $event
                  },
                  "update:sortDesc": function($event) {
                    _vm.sortDesc = $event
                  },
                  "update:sort-desc": function($event) {
                    _vm.sortDesc = $event
                  }
                },
                scopedSlots: _vm._u([
                  {
                    key: "top",
                    fn: function() {
                      return [
                        _c(
                          "v-card-title",
                          [
                            _c(
                              "div",
                              { staticClass: "btn-group text-right" },
                              [
                                _c(
                                  "v-btn",
                                  {
                                    staticClass: "mx-2",
                                    attrs: {
                                      small: "",
                                      fab: "",
                                      dark: "",
                                      color: "primary"
                                    },
                                    on: {
                                      click: function($event) {
                                        return _vm.drawTable()
                                      }
                                    }
                                  },
                                  [
                                    _c("v-icon", { attrs: { dark: "" } }, [
                                      _vm._v("mdi-reload")
                                    ])
                                  ],
                                  1
                                )
                              ],
                              1
                            ),
                            _vm._v(" "),
                            _c("v-spacer"),
                            _vm._v(" "),
                            _c("v-text-field", {
                              attrs: {
                                "append-icon": "mdi-magnify",
                                label: "Tìm kiếm nhanh(Mã sản phẩm,tên camp)",
                                "single-line": "",
                                "hide-details": ""
                              },
                              model: {
                                value: _vm.search,
                                callback: function($$v) {
                                  _vm.search = $$v
                                },
                                expression: "search"
                              }
                            })
                          ],
                          1
                        ),
                        _vm._v(" "),
                        _c(
                          "v-card-title",
                          [
                            _c(
                              "v-chip",
                              {
                                directives: [
                                  {
                                    name: "show",
                                    rawName: "v-show",
                                    value: _vm.selected.length > 0,
                                    expression: "selected.length > 0"
                                  }
                                ],
                                attrs: {
                                  close: "",
                                  "text-color": "white",
                                  color: "teal"
                                },
                                on: {
                                  "click:close": function($event) {
                                    _vm.selected = []
                                  }
                                }
                              },
                              [_vm._v("Đã chọn " + _vm._s(_vm.selected.length))]
                            )
                          ],
                          1
                        )
                      ]
                    },
                    proxy: true
                  },
                  {
                    key: "item.order_items",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _vm._v(
                          "\n       \t\t\t\t " +
                            _vm._s(_vm.orderItems(item)) +
                            "\n      \t\t\t"
                        )
                      ]
                    }
                  },
                  {
                    key: "item.action",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _c(
                          "v-btn",
                          {
                            attrs: {
                              small: "",
                              fab: "",
                              dark: "",
                              color: "primary"
                            },
                            on: {
                              click: function($event) {
                                return _vm.revertItem(item)
                              }
                            }
                          },
                          [
                            _c("v-icon", { attrs: { dark: "" } }, [
                              _vm._v("mdi-backup-restore")
                            ])
                          ],
                          1
                        )
                      ]
                    }
                  }
                ]),
                model: {
                  value: _vm.selected,
                  callback: function($$v) {
                    _vm.selected = $$v
                  },
                  expression: "selected"
                }
              })
            ],
            1
          )
        ],
        1
      )
    ],
    1
  )
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=template&id=1508092e&":
/*!***************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=template&id=1508092e& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function() {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "v-container",
    [
      _c("loading", {
        attrs: { active: _vm.isLoading, "is-full-page": _vm.fullPage },
        on: {
          "update:active": function($event) {
            _vm.isLoading = $event
          }
        }
      }),
      _vm._v(" "),
      _c("form-inventory", { ref: "form_inventory" }),
      _vm._v(" "),
      _c("deletelist", { ref: "deletelist" }),
      _vm._v(" "),
      _c(
        "div",
        { staticClass: "card card-primary" },
        [
          _c(
            "v-dialog",
            {
              attrs: { "max-width": "500" },
              model: {
                value: _vm.import_dialog,
                callback: function($$v) {
                  _vm.import_dialog = $$v
                },
                expression: "import_dialog"
              }
            },
            [
              _c(
                "v-card",
                [
                  _c("v-card-title", { staticClass: "headline" }, [
                    _vm._v("Import đơn hàng")
                  ]),
                  _vm._v(" "),
                  _c("v-divider"),
                  _vm._v(" "),
                  _c(
                    "v-card-text",
                    [
                      _c("v-select", {
                        attrs: { items: _vm.type_import_order_option },
                        model: {
                          value: _vm.type_import_order,
                          callback: function($$v) {
                            _vm.type_import_order = $$v
                          },
                          expression: "type_import_order"
                        }
                      }),
                      _vm._v(" "),
                      _c("v-file-input", {
                        attrs: {
                          dense: "",
                          "show-size": "",
                          label: "File import",
                          accept: ".xls,.xlsx,.csv"
                        },
                        model: {
                          value: _vm.file_import,
                          callback: function($$v) {
                            _vm.file_import = $$v
                          },
                          expression: "file_import"
                        }
                      })
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _c(
                    "v-card-actions",
                    [
                      _c("v-spacer"),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.import_dialog = false
                            }
                          }
                        },
                        [_vm._v("Đóng")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              return _vm.importdata()
                            }
                          }
                        },
                        [_vm._v("Xác nhận")]
                      )
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c(
            "v-dialog",
            {
              attrs: { "max-width": "700" },
              model: {
                value: _vm.update_price_dialog,
                callback: function($$v) {
                  _vm.update_price_dialog = $$v
                },
                expression: "update_price_dialog"
              }
            },
            [
              _c(
                "v-card",
                [
                  _c("v-card-title", { staticClass: "headline" }, [
                    _vm._v("Cập nhật giá nhập")
                  ]),
                  _vm._v(" "),
                  _c("v-divider"),
                  _vm._v(" "),
                  _c(
                    "v-card-text",
                    [
                      _c(
                        "v-row",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: _vm.change_price_option.step == 1,
                              expression: "change_price_option.step == 1"
                            }
                          ],
                          attrs: { justify: "space-around", align: "center" }
                        },
                        [
                          _c("v-date-picker", {
                            attrs: { flat: "" },
                            model: {
                              value: _vm.change_price_option.start_date,
                              callback: function($$v) {
                                _vm.$set(
                                  _vm.change_price_option,
                                  "start_date",
                                  $$v
                                )
                              },
                              expression: "change_price_option.start_date"
                            }
                          }),
                          _vm._v(" "),
                          _c("v-date-picker", {
                            attrs: { elevation: "5" },
                            model: {
                              value: _vm.change_price_option.end_date,
                              callback: function($$v) {
                                _vm.$set(
                                  _vm.change_price_option,
                                  "end_date",
                                  $$v
                                )
                              },
                              expression: "change_price_option.end_date"
                            }
                          })
                        ],
                        1
                      ),
                      _vm._v(" "),
                      _c(
                        "v-row",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: _vm.change_price_option.step == 2,
                              expression: "change_price_option.step == 2"
                            }
                          ],
                          attrs: { justify: "space-around", align: "center" }
                        },
                        [
                          _c("v-simple-table", {
                            directives: [
                              {
                                name: "show",
                                rawName: "v-show",
                                value:
                                  _vm.change_price_option.data_price.length,
                                expression:
                                  "change_price_option.data_price.length"
                              }
                            ],
                            attrs: { "fixed-header": "", height: "400px" },
                            scopedSlots: _vm._u([
                              {
                                key: "default",
                                fn: function() {
                                  return [
                                    _c("thead", [
                                      _c("tr", [
                                        _c("th", { staticClass: "text-left" }, [
                                          _vm._v("STT")
                                        ]),
                                        _vm._v(" "),
                                        _c("th", { staticClass: "text-left" }, [
                                          _vm._v("Sản phẩm  ")
                                        ]),
                                        _vm._v(" "),
                                        _c("th", { staticClass: "text-left" }, [
                                          _vm._v("Giá nhập")
                                        ])
                                      ])
                                    ]),
                                    _vm._v(" "),
                                    _c(
                                      "tbody",
                                      _vm._l(
                                        _vm.change_price_option.data_price,
                                        function(item, key) {
                                          return _c("tr", { key: key }, [
                                            _c("td", [_vm._v(_vm._s(key + 1))]),
                                            _vm._v(" "),
                                            _c("td", [
                                              _vm._v(_vm._s(item.sku))
                                            ]),
                                            _vm._v(" "),
                                            _c("td", [
                                              _c("input", {
                                                directives: [
                                                  {
                                                    name: "model",
                                                    rawName: "v-model",
                                                    value:
                                                      item.product_base_price,
                                                    expression:
                                                      "item.product_base_price"
                                                  }
                                                ],
                                                attrs: { type: "number" },
                                                domProps: {
                                                  value: item.product_base_price
                                                },
                                                on: {
                                                  input: function($event) {
                                                    if (
                                                      $event.target.composing
                                                    ) {
                                                      return
                                                    }
                                                    _vm.$set(
                                                      item,
                                                      "product_base_price",
                                                      $event.target.value
                                                    )
                                                  }
                                                }
                                              })
                                            ])
                                          ])
                                        }
                                      ),
                                      0
                                    )
                                  ]
                                },
                                proxy: true
                              }
                            ])
                          }),
                          _vm._v(" "),
                          _c(
                            "p",
                            {
                              directives: [
                                {
                                  name: "show",
                                  rawName: "v-show",
                                  value: !_vm.change_price_option.data_price
                                    .length,
                                  expression:
                                    "!change_price_option.data_price.length"
                                }
                              ]
                            },
                            [_vm._v("Không có đơn")]
                          )
                        ],
                        1
                      )
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _c(
                    "v-card-actions",
                    [
                      _c("v-spacer"),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.update_price_dialog = false
                            }
                          }
                        },
                        [_vm._v("Đóng")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: _vm.change_price_option.step == 2,
                              expression: "change_price_option.step == 2"
                            }
                          ],
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.change_price_option.step = 1
                            }
                          }
                        },
                        [_vm._v("Quay lại")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: _vm.change_price_option.step == 1,
                              expression: "change_price_option.step == 1"
                            }
                          ],
                          attrs: {
                            color: "primary darken-1",
                            text: "",
                            disabled:
                              !_vm.change_price_option.start_date ||
                              !_vm.change_price_option.end_date
                          },
                          on: {
                            click: function($event) {
                              return _vm.loadListItemChangePrice()
                            }
                          }
                        },
                        [_vm._v("Tiếp")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: _vm.change_price_option.step == 2,
                              expression: "change_price_option.step == 2"
                            }
                          ],
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              return _vm.changePrice()
                            }
                          }
                        },
                        [_vm._v("Xác nhận")]
                      )
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c(
            "v-dialog",
            {
              attrs: { persistent: "", "max-width": "500" },
              model: {
                value: _vm.import_result_dialog,
                callback: function($$v) {
                  _vm.import_result_dialog = $$v
                },
                expression: "import_result_dialog"
              }
            },
            [
              _c(
                "v-card",
                [
                  _c("v-card-title", { staticClass: "headline" }, [
                    _vm._v("Kết quả tải lên")
                  ]),
                  _vm._v(" "),
                  _c("v-divider"),
                  _vm._v(" "),
                  _c("v-card-text", [
                    _vm._v(_vm._s(_vm.import_result.message))
                  ]),
                  _vm._v(" "),
                  _c(
                    "v-card-text",
                    [
                      _c("v-simple-table", {
                        directives: [
                          {
                            name: "show",
                            rawName: "v-show",
                            value: _vm.import_result.items.length,
                            expression: "import_result.items.length"
                          }
                        ],
                        attrs: { "fixed-header": "", height: "400px" },
                        scopedSlots: _vm._u([
                          {
                            key: "default",
                            fn: function() {
                              return [
                                _c("thead", [
                                  _c("tr", [
                                    _c("th", { staticClass: "text-left" }, [
                                      _vm._v("STT")
                                    ]),
                                    _vm._v(" "),
                                    _c("th", { staticClass: "text-left" }, [
                                      _vm._v("Mã đơn")
                                    ]),
                                    _vm._v(" "),
                                    _c("th", { staticClass: "text-left" }, [
                                      _vm._v("Thông báo")
                                    ])
                                  ])
                                ]),
                                _vm._v(" "),
                                _c(
                                  "tbody",
                                  _vm._l(_vm.import_result.items, function(
                                    item,
                                    key
                                  ) {
                                    return _c("tr", { key: key }, [
                                      _c("td", [_vm._v(_vm._s(key + 1))]),
                                      _vm._v(" "),
                                      _c("td", [
                                        _vm._v(_vm._s(item.order_code))
                                      ]),
                                      _vm._v(" "),
                                      _c("td", [_vm._v(_vm._s(item.message))])
                                    ])
                                  }),
                                  0
                                )
                              ]
                            },
                            proxy: true
                          }
                        ])
                      })
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _c(
                    "v-card-actions",
                    [
                      _c("v-spacer"),
                      _vm._v(" "),
                      _c(
                        "export-excel",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: _vm.import_result.items.length,
                              expression: "import_result.items.length"
                            }
                          ],
                          attrs: {
                            data: _vm.import_result.items,
                            name: "kết quả.xls",
                            field: {
                              "Mã đơn hàng": "order_code",
                              "Thông báo": "message"
                            }
                          }
                        },
                        [
                          _c(
                            "v-btn",
                            { attrs: { color: "primary darken-1", text: "" } },
                            [_vm._v("Xuất kết quả")]
                          )
                        ],
                        1
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.import_result_dialog = false
                            }
                          }
                        },
                        [_vm._v("Đóng")]
                      )
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c(
            "v-dialog",
            {
              attrs: { fullscreen: _vm.zoomfull, "max-width": "800px" },
              model: {
                value: _vm.dialog,
                callback: function($$v) {
                  _vm.dialog = $$v
                },
                expression: "dialog"
              }
            },
            [
              _vm.image_zoom
                ? _c("v-img", { attrs: { src: _vm.image_zoom } })
                : _vm._e()
            ],
            1
          ),
          _vm._v(" "),
          _c(
            "v-dialog",
            {
              attrs: { "max-width": "290" },
              model: {
                value: _vm.dialog_delelte,
                callback: function($$v) {
                  _vm.dialog_delelte = $$v
                },
                expression: "dialog_delelte"
              }
            },
            [
              _c(
                "v-card",
                [
                  _c("v-card-title", { staticClass: "headline" }, [
                    _vm._v("Xác nhận")
                  ]),
                  _vm._v(" "),
                  _c("v-divider"),
                  _vm._v(" "),
                  _c(
                    "v-card-text",
                    [
                      _c("v-text-field", {
                        attrs: { label: "Lý do" },
                        model: {
                          value: _vm.reason,
                          callback: function($$v) {
                            _vm.reason = $$v
                          },
                          expression: "reason"
                        }
                      })
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _c(
                    "v-card-actions",
                    [
                      _c("v-spacer"),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.dialog_delelte = false
                            }
                          }
                        },
                        [_vm._v("Huỷ")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: {
                            color: "primary darken-1",
                            disabled: !_vm.reason.length,
                            text: ""
                          },
                          on: {
                            click: function($event) {
                              return _vm.removeSelected()
                            }
                          }
                        },
                        [_vm._v("Xác nhận")]
                      )
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c(
            "v-dialog",
            {
              attrs: { "max-width": "290" },
              model: {
                value: _vm.change_status_dialog,
                callback: function($$v) {
                  _vm.change_status_dialog = $$v
                },
                expression: "change_status_dialog"
              }
            },
            [
              _c(
                "v-card",
                [
                  _c("v-card-title", { staticClass: "headline" }, [
                    _vm._v("Chọn trạng thái")
                  ]),
                  _vm._v(" "),
                  _c("v-divider"),
                  _vm._v(" "),
                  _c(
                    "v-card-text",
                    [
                      _c("v-select", {
                        attrs: { items: _vm.order_status_options },
                        model: {
                          value: _vm.status_change,
                          callback: function($$v) {
                            _vm.status_change = $$v
                          },
                          expression: "status_change"
                        }
                      })
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _c(
                    "v-card-actions",
                    [
                      _c("v-spacer"),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.change_status_dialog = false
                            }
                          }
                        },
                        [_vm._v("Huỷ")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: {
                            color: "primary darken-1",
                            disabled: !_vm.status_change,
                            text: ""
                          },
                          on: {
                            click: function($event) {
                              return _vm.changSattusConfirm()
                            }
                          }
                        },
                        [_vm._v("Xác nhận")]
                      )
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c(
            "v-dialog",
            {
              attrs: { "max-width": "800" },
              model: {
                value: _vm.update_attribute_dialog,
                callback: function($$v) {
                  _vm.update_attribute_dialog = $$v
                },
                expression: "update_attribute_dialog"
              }
            },
            [
              _c(
                "v-card",
                [
                  _c("v-card-title", { staticClass: "headline" }, [
                    _vm._v("Cập nhật thuộc tính hàng loạt")
                  ]),
                  _vm._v(" "),
                  _c("v-divider"),
                  _vm._v(" "),
                  _c(
                    "v-card-text",
                    [
                      _c("v-select", {
                        attrs: {
                          items: _vm.attribute_change_list,
                          "item-text": "attribute_label",
                          "return-object": ""
                        },
                        model: {
                          value: _vm.attribute_change,
                          callback: function($$v) {
                            _vm.attribute_change = $$v
                          },
                          expression: "attribute_change"
                        }
                      })
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _vm.attribute_change
                    ? _c(
                        "v-card-text",
                        [
                          _vm.attribute_change.attribute_type == "text" ||
                          _vm.attribute_change.attribute_type == "date"
                            ? _c("v-text-field", {
                                attrs: {
                                  outlined: "",
                                  dense: "",
                                  type: _vm.attribute_change.attribute_type
                                },
                                model: {
                                  value: _vm.attribute_change_value,
                                  callback: function($$v) {
                                    _vm.attribute_change_value = $$v
                                  },
                                  expression: "attribute_change_value"
                                }
                              })
                            : _vm._e(),
                          _vm._v(" "),
                          _vm.attribute_change.attribute_type == "link"
                            ? _c("v-text-field", {
                                attrs: { outlined: "", dense: "" },
                                model: {
                                  value: _vm.attribute_change_value,
                                  callback: function($$v) {
                                    _vm.attribute_change_value = $$v
                                  },
                                  expression: "attribute_change_value"
                                }
                              })
                            : _vm._e(),
                          _vm._v(" "),
                          _vm.attribute_change.attribute_type == "textarea"
                            ? _c("v-textarea", {
                                attrs: {
                                  outlined: "",
                                  dense: "",
                                  type: _vm.attribute_change.attribute_type,
                                  rows: "4"
                                },
                                model: {
                                  value: _vm.attribute_change_value,
                                  callback: function($$v) {
                                    _vm.attribute_change_value = $$v
                                  },
                                  expression: "attribute_change_value"
                                }
                              })
                            : _vm._e(),
                          _vm._v(" "),
                          _vm.attribute_change.attribute_type == "boolean"
                            ? _c("v-switch", {
                                attrs: {
                                  outlined: "",
                                  label: _vm.attribute_change.attribute_label
                                },
                                model: {
                                  value: _vm.attribute_change_value,
                                  callback: function($$v) {
                                    _vm.attribute_change_value = $$v
                                  },
                                  expression: "attribute_change_value"
                                }
                              })
                            : _vm._e(),
                          _vm._v(" "),
                          _vm.attribute_change.attribute_type == "select" ||
                          _vm.attribute_change.attribute_type == "multiselect"
                            ? _c("v-autocomplete", {
                                attrs: {
                                  outlined: "",
                                  items: _vm.attribute_change.options,
                                  dense: "",
                                  chips: "",
                                  "small-chips": "",
                                  multiple:
                                    _vm.attribute_change.attribute_type ==
                                    "multiselect"
                                },
                                model: {
                                  value: _vm.attribute_change_value,
                                  callback: function($$v) {
                                    _vm.attribute_change_value = $$v
                                  },
                                  expression: "attribute_change_value"
                                }
                              })
                            : _vm._e()
                        ],
                        1
                      )
                    : _vm._e(),
                  _vm._v(" "),
                  _c(
                    "v-card-actions",
                    [
                      _c("v-spacer"),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.update_attribute_dialog = false
                            }
                          }
                        },
                        [_vm._v("Huỷ")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              return _vm.changAttributeConfirm()
                            }
                          }
                        },
                        [_vm._v("Xác nhận")]
                      )
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c(
            "v-dialog",
            {
              attrs: { "max-width": "590" },
              model: {
                value: _vm.quick_send_tracking_dialog,
                callback: function($$v) {
                  _vm.quick_send_tracking_dialog = $$v
                },
                expression: "quick_send_tracking_dialog"
              }
            },
            [
              _c(
                "v-card",
                [
                  _c("v-card-title", { staticClass: "headline" }, [
                    _vm._v("Chuyển vận đơn")
                  ]),
                  _vm._v(" "),
                  _c("v-divider"),
                  _vm._v(" "),
                  _c(
                    "v-card-text",
                    [
                      _c("v-text-field", {
                        attrs: {
                          outlined: "",
                          label: "Mã đơn hàng",
                          disabled: true
                        },
                        model: {
                          value: _vm.item_send_tracking.order_code,
                          callback: function($$v) {
                            _vm.$set(_vm.item_send_tracking, "order_code", $$v)
                          },
                          expression: "item_send_tracking.order_code"
                        }
                      }),
                      _vm._v(" "),
                      _c("v-text-field", {
                        attrs: { outlined: "", label: "Mã vận đơn" },
                        model: {
                          value: _vm.item_send_tracking.tracking_number,
                          callback: function($$v) {
                            _vm.$set(
                              _vm.item_send_tracking,
                              "tracking_number",
                              $$v
                            )
                          },
                          expression: "item_send_tracking.tracking_number"
                        }
                      }),
                      _vm._v(" "),
                      _c("v-select", {
                        attrs: {
                          items: _vm.list_trans,
                          "item-text": "trans_name",
                          "item-value": "id",
                          outlined: "",
                          dense: "",
                          clearable: "",
                          label: "Chọn tài khoản"
                        },
                        model: {
                          value: _vm.item_send_tracking.trans_id,
                          callback: function($$v) {
                            _vm.$set(_vm.item_send_tracking, "trans_id", $$v)
                          },
                          expression: "item_send_tracking.trans_id"
                        }
                      }),
                      _vm._v(" "),
                      _c("v-text-field", {
                        attrs: { outlined: "", label: "COD" },
                        model: {
                          value: _vm.item_send_tracking.pick_money,
                          callback: function($$v) {
                            _vm.$set(_vm.item_send_tracking, "pick_money", $$v)
                          },
                          expression: "item_send_tracking.pick_money"
                        }
                      })
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _c(
                    "v-card-actions",
                    [
                      _c("v-spacer"),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.quick_send_tracking_dialog = false
                            }
                          }
                        },
                        [_vm._v("Huỷ")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: {
                            color: "primary darken-1",
                            disabled:
                              !_vm.item_send_tracking.tracking_number != "",
                            text: ""
                          },
                          on: {
                            click: function($event) {
                              return _vm.settracking()
                            }
                          }
                        },
                        [_vm._v("Xác nhận")]
                      )
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c(
            "v-dialog",
            {
              attrs: { persistent: "", "max-width": "800" },
              model: {
                value: _vm.result_traking_dialog,
                callback: function($$v) {
                  _vm.result_traking_dialog = $$v
                },
                expression: "result_traking_dialog"
              }
            },
            [
              _c(
                "v-card",
                [
                  _c("v-card-title", { staticClass: "headline" }, [
                    _vm._v(
                      "Kết quả gửi đơn " +
                        _vm._s(
                          _vm.result_tracking.length + "/" + _vm.total_send
                        )
                    )
                  ]),
                  _vm._v(" "),
                  _c(
                    "v-card-text",
                    [
                      _c("v-simple-table", {
                        attrs: { "fixed-header": "", height: "400px" },
                        scopedSlots: _vm._u([
                          {
                            key: "default",
                            fn: function() {
                              return [
                                _c("thead", [
                                  _c("tr", [
                                    _c("th", { staticClass: "text-left" }, [
                                      _vm._v("Mã đơn")
                                    ]),
                                    _vm._v(" "),
                                    _c("th", { staticClass: "text-left" }, [
                                      _vm._v("Trạng thái")
                                    ]),
                                    _vm._v(" "),
                                    _c("th", { staticClass: "text-left" }, [
                                      _vm._v("Tin nhắn")
                                    ])
                                  ])
                                ]),
                                _vm._v(" "),
                                _c(
                                  "tbody",
                                  _vm._l(_vm.result_tracking, function(
                                    item,
                                    key
                                  ) {
                                    return _c("tr", { key: key }, [
                                      _c("td", [
                                        _vm._v(_vm._s(item.order_code))
                                      ]),
                                      _vm._v(" "),
                                      _c(
                                        "td",
                                        [
                                          _c(
                                            "span",
                                            {
                                              directives: [
                                                {
                                                  name: "show",
                                                  rawName: "v-show",
                                                  value:
                                                    item.status == "pending",
                                                  expression:
                                                    "item.status == 'pending'"
                                                }
                                              ]
                                            },
                                            [_vm._v("Đang đẩy đơn")]
                                          ),
                                          _vm._v(" "),
                                          _c(
                                            "v-chip",
                                            {
                                              directives: [
                                                {
                                                  name: "show",
                                                  rawName: "v-show",
                                                  value:
                                                    item.status != "pending",
                                                  expression:
                                                    "item.status != 'pending'"
                                                }
                                              ],
                                              staticClass: "ma-2",
                                              attrs: {
                                                color: item.error
                                                  ? "red"
                                                  : "primary",
                                                "text-color": "white"
                                              }
                                            },
                                            [
                                              _vm._v(
                                                "\n\t\t\t\t\t\t\t\t\t\t\t      \t" +
                                                  _vm._s(
                                                    item.error
                                                      ? "Lỗi"
                                                      : "Thành công"
                                                  ) +
                                                  "\n\t\t\t\t\t\t\t\t\t\t\t    "
                                              )
                                            ]
                                          )
                                        ],
                                        1
                                      ),
                                      _vm._v(" "),
                                      _c("td", [
                                        _vm._v(
                                          "\n\t\t\t\t\t\t\t\t          \t\t" +
                                            _vm._s(item.message) +
                                            "\n\t\t\t\t\t\t\t\t\t      \t"
                                        )
                                      ])
                                    ])
                                  }),
                                  0
                                )
                              ]
                            },
                            proxy: true
                          }
                        ])
                      })
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _c(
                    "v-card-actions",
                    [
                      _c("v-spacer"),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              return _vm.createinventoryform()
                            }
                          }
                        },
                        [_vm._v("Tạo phiếu xuất")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.result_traking_dialog = false
                              _vm.drawTable()
                            }
                          }
                        },
                        [_vm._v("Đóng")]
                      )
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c(
            "v-dialog",
            {
              attrs: { "max-width": "800" },
              model: {
                value: _vm.create_shipment_dialog,
                callback: function($$v) {
                  _vm.create_shipment_dialog = $$v
                },
                expression: "create_shipment_dialog"
              }
            },
            [
              _c(
                "v-card",
                [
                  _c("v-card-title", { staticClass: "headline" }, [
                    _vm._v("GỬI VẬN ĐƠN")
                  ]),
                  _vm._v(" "),
                  _c(
                    "v-card-text",
                    [
                      _c(
                        "v-form",
                        {
                          ref: "form_tracking",
                          attrs: { "lazy-validation": "" },
                          model: {
                            value: _vm.valid_traking,
                            callback: function($$v) {
                              _vm.valid_traking = $$v
                            },
                            expression: "valid_traking"
                          }
                        },
                        [
                          _c("v-select", {
                            attrs: {
                              items: _vm.list_trans,
                              "item-text": "trans_name",
                              "item-value": "id",
                              outlined: "",
                              rules: _vm.rules,
                              clearable: "",
                              label: "Chọn tài khoản"
                            },
                            on: {
                              change: function($event) {
                                return _vm.inittrackingoption()
                              }
                            },
                            model: {
                              value: _vm.data_tracking.trans_id,
                              callback: function($$v) {
                                _vm.$set(_vm.data_tracking, "trans_id", $$v)
                              },
                              expression: "data_tracking.trans_id"
                            }
                          }),
                          _vm._v(" "),
                          _c("v-select", {
                            attrs: {
                              items: _vm.list_warehouse,
                              "item-text": "name",
                              outlined: "",
                              rules: _vm.rules,
                              "return-object": "",
                              label: "Chọn kho hàng"
                            },
                            model: {
                              value: _vm.data_tracking.warehouse,
                              callback: function($$v) {
                                _vm.$set(_vm.data_tracking, "warehouse", $$v)
                              },
                              expression: "data_tracking.warehouse"
                            }
                          }),
                          _vm._v(" "),
                          _c(
                            "v-row",
                            {
                              directives: [
                                {
                                  name: "show",
                                  rawName: "v-show",
                                  value: _vm.data_tracking.dvvc == "ghtk",
                                  expression: "data_tracking.dvvc == 'ghtk'"
                                }
                              ],
                              attrs: { justify: "space-around" }
                            },
                            [
                              _c("v-switch", {
                                attrs: {
                                  color: "primary darken-1",
                                  label: "Hàng dễ vỡ"
                                },
                                model: {
                                  value: _vm.data_tracking.easy_break,
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_tracking,
                                      "easy_break",
                                      $$v
                                    )
                                  },
                                  expression: "data_tracking.easy_break"
                                }
                              }),
                              _vm._v(" "),
                              _c("v-switch", {
                                attrs: {
                                  color: "primary darken-1",
                                  label: "Thu hộ tiền hàng"
                                },
                                model: {
                                  value: _vm.data_tracking.pick_money,
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_tracking,
                                      "pick_money",
                                      $$v
                                    )
                                  },
                                  expression: "data_tracking.pick_money"
                                }
                              }),
                              _vm._v(" "),
                              _c("v-switch", {
                                attrs: {
                                  color: "primary darken-1",
                                  label: "Miễn phí ship"
                                },
                                model: {
                                  value: _vm.data_tracking.free_ship,
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_tracking,
                                      "free_ship",
                                      $$v
                                    )
                                  },
                                  expression: "data_tracking.free_ship"
                                }
                              }),
                              _vm._v(" "),
                              _c("v-switch", {
                                attrs: {
                                  color: "primary darken-1",
                                  label: "Lấy hàng tại shop"
                                },
                                model: {
                                  value: _vm.data_tracking.pick_store,
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_tracking,
                                      "pick_store",
                                      $$v
                                    )
                                  },
                                  expression: "data_tracking.pick_store"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "div",
                            {
                              directives: [
                                {
                                  name: "show",
                                  rawName: "v-show",
                                  value: _vm.data_tracking.dvvc == "ghtk",
                                  expression: "data_tracking.dvvc == 'ghtk'"
                                }
                              ]
                            },
                            [
                              _c("v-select", {
                                attrs: {
                                  items: _vm.setting_select.trans_time,
                                  outlined: "",
                                  dense: "",
                                  label: "Ca giao hàng"
                                },
                                model: {
                                  value: _vm.data_tracking.trans_time,
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_tracking,
                                      "trans_time",
                                      $$v
                                    )
                                  },
                                  expression: "data_tracking.trans_time"
                                }
                              }),
                              _vm._v(" "),
                              _c("v-select", {
                                attrs: {
                                  items: _vm.setting_select.pick_time,
                                  dense: "",
                                  outlined: "",
                                  label: "Ca lấy hàng"
                                },
                                model: {
                                  value: _vm.data_tracking.pick_time,
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_tracking,
                                      "pick_time",
                                      $$v
                                    )
                                  },
                                  expression: "data_tracking.pick_time"
                                }
                              }),
                              _vm._v(" "),
                              _c("v-select", {
                                attrs: {
                                  items: _vm.setting_select.trans_type,
                                  dense: "",
                                  outlined: "",
                                  label: "Phương thức vận chuyển"
                                },
                                model: {
                                  value: _vm.data_tracking.trans_type,
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_tracking,
                                      "trans_type",
                                      $$v
                                    )
                                  },
                                  expression: "data_tracking.trans_type"
                                }
                              }),
                              _vm._v(" "),
                              _c("v-textarea", {
                                attrs: { outlined: "", label: "Ghi chú" },
                                model: {
                                  value: _vm.data_tracking.note,
                                  callback: function($$v) {
                                    _vm.$set(_vm.data_tracking, "note", $$v)
                                  },
                                  expression: "data_tracking.note"
                                }
                              })
                            ],
                            1
                          )
                        ],
                        1
                      )
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _c(
                    "v-card-actions",
                    [
                      _c("v-spacer"),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: { color: "primary darken-1", text: "" },
                          on: {
                            click: function($event) {
                              _vm.create_shipment_dialog = false
                            }
                          }
                        },
                        [_vm._v("Huỷ")]
                      ),
                      _vm._v(" "),
                      _c(
                        "v-btn",
                        {
                          attrs: {
                            color: "primary darken-1",
                            disabled: !_vm.valid_traking,
                            text: ""
                          },
                          on: {
                            click: function($event) {
                              return _vm.sendtracking()
                            }
                          }
                        },
                        [_vm._v("Gửi đơn hàng")]
                      )
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c("form-order", { ref: "order_form" }),
          _vm._v(" "),
          _c(
            "v-card",
            [
              _c("v-data-table", {
                staticClass: "elevation-1",
                attrs: {
                  headers: _vm.headers,
                  items: _vm.desserts,
                  options: _vm.options,
                  "item-key": "id",
                  "show-select": "",
                  "calculate-widths": true,
                  search: _vm.search,
                  "sort-by": _vm.sortBy,
                  "sort-desc": _vm.sortDesc,
                  "server-items-length": _vm.totalDesserts,
                  loading: _vm.loading,
                  "fixed-header": "",
                  height: "calc(100vh - " + _vm.height_table + "px)",
                  "footer-props": {
                    itemsPerPageOptions: [50, 100, 500, 1000],
                    itemsPerPageText: "Số kết quả hiển thị"
                  }
                },
                on: {
                  "update:options": function($event) {
                    _vm.options = $event
                  },
                  "update:sortBy": function($event) {
                    _vm.sortBy = $event
                  },
                  "update:sort-by": function($event) {
                    _vm.sortBy = $event
                  },
                  "update:sortDesc": function($event) {
                    _vm.sortDesc = $event
                  },
                  "update:sort-desc": function($event) {
                    _vm.sortDesc = $event
                  },
                  "dblclick:row": _vm.dbclickEvent
                },
                scopedSlots: _vm._u([
                  {
                    key: "item.action",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _c(
                          "v-icon",
                          {
                            staticClass: "mr-2",
                            attrs: { small: "" },
                            on: {
                              click: function($event) {
                                return _vm.editItem(item)
                              }
                            }
                          },
                          [
                            _vm._v(
                              "\n\t\t\t\t        mdi-pencil\n\t\t\t\t      "
                            )
                          ]
                        ),
                        _vm._v(" "),
                        _c(
                          "v-icon",
                          {
                            attrs: { small: "" },
                            on: {
                              click: function($event) {
                                return _vm.deleteItem(item)
                              }
                            }
                          },
                          [
                            _vm._v(
                              "\n\t\t\t\t        mdi-delete\n\t\t\t      \t"
                            )
                          ]
                        )
                      ]
                    }
                  },
                  {
                    key: "expanded-item",
                    fn: function(ref) {
                      var headers = ref.headers
                      var item = ref.item
                      return [_c("td", { attrs: { colspan: headers.length } })]
                    }
                  },
                  {
                    key: "item.customer_phone",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _c(
                          "span",
                          {
                            class: item.phone_duplicate
                              ? item.order_duplicate
                                ? "blue--text"
                                : "red--text"
                              : ""
                          },
                          [_vm._v(_vm._s(item.customer_phone))]
                        )
                      ]
                    }
                  },
                  {
                    key: "item.order_status",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _c(
                          "v-chip",
                          {
                            attrs: {
                              dense: "",
                              color:
                                _vm.order_status_options_setting[
                                  item.order_status_key
                                ].color,
                              "text-color": "white"
                            }
                          },
                          [_vm._v(_vm._s(item.order_status))]
                        )
                      ]
                    }
                  },
                  {
                    key: "item.order_items",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _vm._v(
                          "\n       \t\t\t\t " +
                            _vm._s(_vm.orderItems(item)) +
                            "\n      \t\t\t"
                        )
                      ]
                    }
                  },
                  {
                    key: "item.form_purchase_id",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        item.form_purchase_id
                          ? _c(
                              "v-btn",
                              {
                                attrs: {
                                  small: "",
                                  dark: "",
                                  color: "primary"
                                },
                                on: {
                                  click: function($event) {
                                    return _vm.viewPurchaseForm(
                                      item.form_purchase_id
                                    )
                                  }
                                }
                              },
                              [_vm._v("Xem")]
                            )
                          : _vm._e()
                      ]
                    }
                  },
                  {
                    key: "item.order_grand_total",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _vm._v(
                          "\n       \t\t\t\t " +
                            _vm._s(
                              item.order_grand_total
                                ? item.order_grand_total
                                    .toString()
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                                : ""
                            ) +
                            "\n      \t\t\t"
                        )
                      ]
                    }
                  },
                  {
                    key: "item.order_sub_total",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _vm._v(
                          "\n       \t\t\t\t " +
                            _vm._s(
                              item.order_sub_total
                                ? item.order_sub_total
                                    .toString()
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                                : ""
                            ) +
                            "\n      \t\t\t"
                        )
                      ]
                    }
                  },
                  {
                    key: "item.order_discount",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _vm._v(
                          "\n       \t\t\t\t " +
                            _vm._s(
                              item.order_discount
                                ? item.order_discount
                                    .toString()
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                                : ""
                            ) +
                            "\n      \t\t\t"
                        )
                      ]
                    }
                  },
                  {
                    key: "item.order_shipping",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _vm._v(
                          "\n       \t\t\t\t " +
                            _vm._s(
                              item.order_shipping
                                ? item.order_shipping
                                    .toString()
                                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                                : ""
                            ) +
                            "\n      \t\t\t"
                        )
                      ]
                    }
                  },
                  {
                    key: "item.trans_address",
                    fn: function(ref) {
                      var item = ref.item
                      return [
                        _c("span", { class: _vm.coloraddress(item) }, [
                          _vm._v(
                            "\n       \t\t\t\t " +
                              _vm._s(
                                (item.ward ? item.ward : "") +
                                  " " +
                                  (item.district ? item.district : "") +
                                  " " +
                                  (item.province ? item.province : "")
                              ) +
                              "\n      \t\t\t\t "
                          )
                        ])
                      ]
                    }
                  },
                  {
                    key: "footer.page-text",
                    fn: function(ref) {
                      var pageStart = ref.pageStart
                      var pageStop = ref.pageStop
                      var itemsLength = ref.itemsLength
                      return [
                        _c("span", [
                          _vm._v(
                            "\n\t\t\t            Từ " +
                              _vm._s(pageStart) +
                              " đến " +
                              _vm._s(pageStop) +
                              " của " +
                              _vm._s(itemsLength) +
                              " đơn hàng. Tổng tiền  hàng "
                          ),
                          _c("span", { staticClass: "font-weight-bold" }, [
                            _vm._v(_vm._s(_vm.total_base_price))
                          ]),
                          _vm._v(". Tổng doanh số "),
                          _c("span", { staticClass: "font-weight-bold" }, [
                            _vm._v(_vm._s(_vm.total_sale_price))
                          ])
                        ])
                      ]
                    }
                  },
                  {
                    key: "top",
                    fn: function() {
                      return [
                        _c(
                          "v-card-title",
                          [
                            _c(
                              "div",
                              { staticClass: "btn-group text-right" },
                              [
                                _c(
                                  "v-btn",
                                  {
                                    staticClass: "mx-2",
                                    attrs: {
                                      small: "",
                                      fab: "",
                                      dark: "",
                                      color: "primary"
                                    },
                                    on: {
                                      click: function($event) {
                                        return _vm.showFormEdit()
                                      }
                                    }
                                  },
                                  [
                                    _c("v-icon", { attrs: { dark: "" } }, [
                                      _vm._v("mdi-plus")
                                    ])
                                  ],
                                  1
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark: "",
                                                      color: "primary"
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        _vm.import_dialog = true
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-import")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [_vm._v("Import đơn hàng")])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-menu",
                                  {
                                    attrs: {
                                      "close-on-content-click": false,
                                      "min-width": "1100px",
                                      "max-height": "500px",
                                      "offset-y": ""
                                    },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      color: "primary",
                                                      small: "",
                                                      dark: "",
                                                      fab: ""
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-filter")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ]),
                                    model: {
                                      value: _vm.menu_filter,
                                      callback: function($$v) {
                                        _vm.menu_filter = $$v
                                      },
                                      expression: "menu_filter"
                                    }
                                  },
                                  [
                                    _vm._v(" "),
                                    _c(
                                      "v-card",
                                      { attrs: { light: "" } },
                                      [
                                        _c(
                                          "v-card-text",
                                          [
                                            _c(
                                              "v-row",
                                              _vm._l(
                                                _vm.attributes_filter,
                                                function(attribute_data) {
                                                  return _c(
                                                    "v-col",
                                                    {
                                                      key:
                                                        attribute_data.attibute_code,
                                                      attrs: { cols: "4" }
                                                    },
                                                    [
                                                      _vm.filter_text.indexOf(
                                                        attribute_data.attribute_type
                                                      ) != -1
                                                        ? _c("v-text-field", {
                                                            attrs: {
                                                              label:
                                                                attribute_data.attribute_label,
                                                              type:
                                                                attribute_data.attribute_type
                                                            },
                                                            model: {
                                                              value:
                                                                _vm
                                                                  .filter_default[
                                                                  attribute_data
                                                                    .attribute_code
                                                                ],
                                                              callback: function(
                                                                $$v
                                                              ) {
                                                                _vm.$set(
                                                                  _vm.filter_default,
                                                                  attribute_data.attribute_code,
                                                                  $$v
                                                                )
                                                              },
                                                              expression:
                                                                "filter_default[attribute_data.attribute_code]"
                                                            }
                                                          })
                                                        : _vm._e(),
                                                      _vm._v(" "),
                                                      attribute_data.attribute_type ==
                                                      "number"
                                                        ? _c(
                                                            "v-row",
                                                            {
                                                              attrs: {
                                                                "no-gutters": ""
                                                              }
                                                            },
                                                            [
                                                              _c(
                                                                "v-col",
                                                                [
                                                                  _c(
                                                                    "v-text-field",
                                                                    {
                                                                      attrs: {
                                                                        label:
                                                                          attribute_data.attribute_label +
                                                                          " Từ",
                                                                        type:
                                                                          "number"
                                                                      },
                                                                      model: {
                                                                        value:
                                                                          _vm
                                                                            .filter_default[
                                                                            attribute_data
                                                                              .attribute_code
                                                                          ][
                                                                            "from"
                                                                          ],
                                                                        callback: function(
                                                                          $$v
                                                                        ) {
                                                                          _vm.$set(
                                                                            _vm
                                                                              .filter_default[
                                                                              attribute_data
                                                                                .attribute_code
                                                                            ],
                                                                            "from",
                                                                            $$v
                                                                          )
                                                                        },
                                                                        expression:
                                                                          "filter_default[attribute_data.attribute_code]['from']"
                                                                      }
                                                                    }
                                                                  )
                                                                ],
                                                                1
                                                              ),
                                                              _vm._v(" "),
                                                              _c(
                                                                "v-col",
                                                                [
                                                                  attribute_data.attribute_type ==
                                                                  "number"
                                                                    ? _c(
                                                                        "v-text-field",
                                                                        {
                                                                          attrs: {
                                                                            label:
                                                                              attribute_data.attribute_label +
                                                                              " Đến",
                                                                            type:
                                                                              "number"
                                                                          },
                                                                          model: {
                                                                            value:
                                                                              _vm
                                                                                .filter_default[
                                                                                attribute_data
                                                                                  .attribute_code
                                                                              ][
                                                                                "to"
                                                                              ],
                                                                            callback: function(
                                                                              $$v
                                                                            ) {
                                                                              _vm.$set(
                                                                                _vm
                                                                                  .filter_default[
                                                                                  attribute_data
                                                                                    .attribute_code
                                                                                ],
                                                                                "to",
                                                                                $$v
                                                                              )
                                                                            },
                                                                            expression:
                                                                              "filter_default[attribute_data.attribute_code]['to']"
                                                                          }
                                                                        }
                                                                      )
                                                                    : _vm._e()
                                                                ],
                                                                1
                                                              )
                                                            ],
                                                            1
                                                          )
                                                        : _vm._e(),
                                                      _vm._v(" "),
                                                      attribute_data.attribute_type ==
                                                      "date"
                                                        ? _c(
                                                            "v-row",
                                                            {
                                                              attrs: {
                                                                "no-gutters": ""
                                                              }
                                                            },
                                                            [
                                                              _c(
                                                                "v-col",
                                                                [
                                                                  _c(
                                                                    "v-text-field",
                                                                    {
                                                                      attrs: {
                                                                        label:
                                                                          attribute_data.attribute_label +
                                                                          " Từ",
                                                                        type:
                                                                          "date"
                                                                      },
                                                                      model: {
                                                                        value:
                                                                          _vm
                                                                            .filter_default[
                                                                            attribute_data
                                                                              .attribute_code
                                                                          ][
                                                                            "from"
                                                                          ],
                                                                        callback: function(
                                                                          $$v
                                                                        ) {
                                                                          _vm.$set(
                                                                            _vm
                                                                              .filter_default[
                                                                              attribute_data
                                                                                .attribute_code
                                                                            ],
                                                                            "from",
                                                                            $$v
                                                                          )
                                                                        },
                                                                        expression:
                                                                          "filter_default[attribute_data.attribute_code]['from']"
                                                                      }
                                                                    }
                                                                  )
                                                                ],
                                                                1
                                                              ),
                                                              _vm._v(" "),
                                                              _c(
                                                                "v-col",
                                                                [
                                                                  attribute_data.attribute_type ==
                                                                  "date"
                                                                    ? _c(
                                                                        "v-text-field",
                                                                        {
                                                                          attrs: {
                                                                            label:
                                                                              attribute_data.attribute_label +
                                                                              " Đến",
                                                                            type:
                                                                              "date"
                                                                          },
                                                                          model: {
                                                                            value:
                                                                              _vm
                                                                                .filter_default[
                                                                                attribute_data
                                                                                  .attribute_code
                                                                              ][
                                                                                "to"
                                                                              ],
                                                                            callback: function(
                                                                              $$v
                                                                            ) {
                                                                              _vm.$set(
                                                                                _vm
                                                                                  .filter_default[
                                                                                  attribute_data
                                                                                    .attribute_code
                                                                                ],
                                                                                "to",
                                                                                $$v
                                                                              )
                                                                            },
                                                                            expression:
                                                                              "filter_default[attribute_data.attribute_code]['to']"
                                                                          }
                                                                        }
                                                                      )
                                                                    : _vm._e()
                                                                ],
                                                                1
                                                              )
                                                            ],
                                                            1
                                                          )
                                                        : _vm._e(),
                                                      _vm._v(" "),
                                                      attribute_data.attribute_type ==
                                                        "select" ||
                                                      attribute_data.attribute_type ==
                                                        "boolean" ||
                                                      attribute_data.attribute_type ==
                                                        "multiselect"
                                                        ? _c("v-select", {
                                                            attrs: {
                                                              items:
                                                                attribute_data.options,
                                                              label:
                                                                attribute_data.attribute_label,
                                                              multiple: ""
                                                            },
                                                            scopedSlots: _vm._u(
                                                              [
                                                                {
                                                                  key:
                                                                    "selection",
                                                                  fn: function(
                                                                    ref
                                                                  ) {
                                                                    var item =
                                                                      ref.item
                                                                    var index =
                                                                      ref.index
                                                                    return [
                                                                      index < 4
                                                                        ? _c(
                                                                            "v-chip",
                                                                            {
                                                                              attrs: {
                                                                                color:
                                                                                  "primary",
                                                                                "text-color":
                                                                                  "white"
                                                                              }
                                                                            },
                                                                            [
                                                                              _c(
                                                                                "span",
                                                                                [
                                                                                  _vm._v(
                                                                                    _vm._s(
                                                                                      item.text
                                                                                    )
                                                                                  )
                                                                                ]
                                                                              )
                                                                            ]
                                                                          )
                                                                        : _vm._e(),
                                                                      _vm._v(
                                                                        " "
                                                                      ),
                                                                      index ===
                                                                      4
                                                                        ? _c(
                                                                            "span",
                                                                            {
                                                                              staticClass:
                                                                                "primary white--text caption"
                                                                            },
                                                                            [
                                                                              _vm._v(
                                                                                "(+" +
                                                                                  _vm._s(
                                                                                    _vm
                                                                                      .filter_default[
                                                                                      attribute_data
                                                                                        .attribute_code
                                                                                    ]
                                                                                      .length -
                                                                                      4
                                                                                  ) +
                                                                                  " others)"
                                                                              )
                                                                            ]
                                                                          )
                                                                        : _vm._e()
                                                                    ]
                                                                  }
                                                                }
                                                              ],
                                                              null,
                                                              true
                                                            ),
                                                            model: {
                                                              value:
                                                                _vm
                                                                  .filter_default[
                                                                  attribute_data
                                                                    .attribute_code
                                                                ],
                                                              callback: function(
                                                                $$v
                                                              ) {
                                                                _vm.$set(
                                                                  _vm.filter_default,
                                                                  attribute_data.attribute_code,
                                                                  $$v
                                                                )
                                                              },
                                                              expression:
                                                                "filter_default[attribute_data.attribute_code]"
                                                            }
                                                          })
                                                        : _vm._e()
                                                    ],
                                                    1
                                                  )
                                                }
                                              ),
                                              1
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "v-row",
                                              [
                                                _c(
                                                  "v-col",
                                                  { attrs: { cols: "12" } },
                                                  [
                                                    _c(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "btn-group text-right"
                                                      },
                                                      [
                                                        _c(
                                                          "v-btn",
                                                          {
                                                            attrs: {
                                                              color: "primary",
                                                              small: "",
                                                              dark: ""
                                                            },
                                                            on: {
                                                              click: function(
                                                                $event
                                                              ) {
                                                                return _vm.applyfilter()
                                                              }
                                                            }
                                                          },
                                                          [
                                                            _vm._v(
                                                              "\n\t\t\t\t\t\t\t\t\t\t\t\t\t           \t Áp Dụng\n\t\t\t\t\t\t\t\t\t\t\t\t        "
                                                            )
                                                          ]
                                                        )
                                                      ],
                                                      1
                                                    )
                                                  ]
                                                )
                                              ],
                                              1
                                            )
                                          ],
                                          1
                                        )
                                      ],
                                      1
                                    )
                                  ],
                                  1
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-menu",
                                  {
                                    attrs: {
                                      "close-on-content-click": false,
                                      "min-width": "600px",
                                      "offset-y": ""
                                    },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      color: "primary",
                                                      small: "",
                                                      dark: "",
                                                      fab: ""
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-format-columns")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ]),
                                    model: {
                                      value: _vm.menu_column,
                                      callback: function($$v) {
                                        _vm.menu_column = $$v
                                      },
                                      expression: "menu_column"
                                    }
                                  },
                                  [
                                    _vm._v(" "),
                                    _c(
                                      "v-card",
                                      {
                                        attrs: {
                                          "max-width": "600",
                                          color: "#fff"
                                        }
                                      },
                                      [
                                        _c(
                                          "v-card-text",
                                          [
                                            _c(
                                              "v-row",
                                              [
                                                _c(
                                                  "v-col",
                                                  { attrs: { cols: "6" } },
                                                  [
                                                    _c(
                                                      "v-list",
                                                      {
                                                        staticClass:
                                                          "full-height",
                                                        attrs: {
                                                          color: "primary",
                                                          dark: ""
                                                        }
                                                      },
                                                      [
                                                        _c("v-subheader", [
                                                          _vm._v("Hiện")
                                                        ]),
                                                        _vm._v(" "),
                                                        _c(
                                                          "v-list-item-group",
                                                          {
                                                            staticClass:
                                                              "full-height"
                                                          },
                                                          [
                                                            _c(
                                                              "draggable",
                                                              {
                                                                staticClass:
                                                                  "full-height",
                                                                attrs: {
                                                                  list:
                                                                    _vm.headers,
                                                                  group:
                                                                    "columnheader"
                                                                }
                                                              },
                                                              _vm._l(
                                                                _vm.headers,
                                                                function(
                                                                  item,
                                                                  i
                                                                ) {
                                                                  return _c(
                                                                    "v-list-item",
                                                                    { key: i },
                                                                    [
                                                                      _c(
                                                                        "v-list-item-content",
                                                                        {
                                                                          domProps: {
                                                                            textContent: _vm._s(
                                                                              item.text
                                                                            )
                                                                          }
                                                                        }
                                                                      )
                                                                    ],
                                                                    1
                                                                  )
                                                                }
                                                              ),
                                                              1
                                                            )
                                                          ],
                                                          1
                                                        )
                                                      ],
                                                      1
                                                    )
                                                  ],
                                                  1
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "v-col",
                                                  { attrs: { cols: "6" } },
                                                  [
                                                    _c(
                                                      "v-list",
                                                      {
                                                        staticClass:
                                                          "full-height",
                                                        attrs: {
                                                          color: "secondary",
                                                          dark: ""
                                                        }
                                                      },
                                                      [
                                                        _c("v-subheader", [
                                                          _vm._v("Ẩn")
                                                        ]),
                                                        _vm._v(" "),
                                                        _c(
                                                          "v-list-item-group",
                                                          {
                                                            staticClass:
                                                              "full-height"
                                                          },
                                                          [
                                                            _c(
                                                              "draggable",
                                                              {
                                                                staticClass:
                                                                  "full-height",
                                                                attrs: {
                                                                  list:
                                                                    _vm.hide_column,
                                                                  group:
                                                                    "columnheader"
                                                                }
                                                              },
                                                              _vm._l(
                                                                _vm.hide_column,
                                                                function(
                                                                  item,
                                                                  i
                                                                ) {
                                                                  return _c(
                                                                    "v-list-item",
                                                                    { key: i },
                                                                    [
                                                                      _c(
                                                                        "v-list-item-content",
                                                                        {
                                                                          domProps: {
                                                                            textContent: _vm._s(
                                                                              item.text
                                                                            )
                                                                          }
                                                                        }
                                                                      )
                                                                    ],
                                                                    1
                                                                  )
                                                                }
                                                              ),
                                                              1
                                                            )
                                                          ],
                                                          1
                                                        )
                                                      ],
                                                      1
                                                    )
                                                  ],
                                                  1
                                                )
                                              ],
                                              1
                                            )
                                          ],
                                          1
                                        )
                                      ],
                                      1
                                    )
                                  ],
                                  1
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark:
                                                        _vm.selected.length > 0,
                                                      color: "primary",
                                                      disabled: !_vm.selected
                                                        .length
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.confirmRemove()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-delete")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [_vm._v(" "), _c("span", [_vm._v("Xoá đơn")])]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark:
                                                        _vm.selected.length > 0,
                                                      color: "primary",
                                                      disabled: !_vm.selected
                                                        .length
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.updateAttribute()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-google-cloud")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [
                                      _vm._v("Cập nhật thuộc tính hàng loạt")
                                    ])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark:
                                                        _vm.selected.length > 0,
                                                      color: "primary",
                                                      disabled: !_vm.selected
                                                        .length
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.removeshippment()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [
                                                    _vm._v(
                                                      "mdi-briefcase-remove"
                                                    )
                                                  ]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [_vm._v("Huỷ gửi vận chuyển")])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark:
                                                        _vm.selected.length > 0,
                                                      color: "primary",
                                                      disabled: !_vm.selected
                                                        .length
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.createshipment()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-truck")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [_vm._v("Gửi đơn vận chuyển")])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark:
                                                        _vm.selected.length > 0,
                                                      color: "primary",
                                                      disabled: !_vm.selected
                                                        .length
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.changeStatus()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-dip-switch")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [_vm._v("Chuyển trạng thái")])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark:
                                                        _vm.selected.length ==
                                                        1,
                                                      color: "primary",
                                                      disabled:
                                                        _vm.selected.length != 1
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.quicksendtracking()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-tow-truck")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [_vm._v("Chuyển vận đơn nhanh")])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark:
                                                        _vm.selected.length > 0,
                                                      color: "primary",
                                                      disabled: !_vm.selected
                                                        .length
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.showFormInventory()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [
                                                    _vm._v(
                                                      "mdi-home-import-outline"
                                                    )
                                                  ]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [
                                      _vm._v("Tạo phiếu xuất nhập hàng")
                                    ])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark:
                                                        _vm.selected.length ==
                                                        1,
                                                      color: "primary",
                                                      disabled:
                                                        _vm.selected.length != 1
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.copyorder()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-content-copy")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [_vm._v("Sao chép đơn")])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-btn",
                                  {
                                    staticClass: "mx-2",
                                    attrs: {
                                      small: "",
                                      fab: "",
                                      dark: "",
                                      color: "primary"
                                    },
                                    on: {
                                      click: function($event) {
                                        return _vm.drawTable()
                                      }
                                    }
                                  },
                                  [
                                    _c("v-icon", { attrs: { dark: "" } }, [
                                      _vm._v("mdi-reload")
                                    ])
                                  ],
                                  1
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass:
                                                      "border-radius-right-remove",
                                                    attrs: {
                                                      small: "",
                                                      dark:
                                                        _vm.selected.length > 0,
                                                      color: "primary",
                                                      disabled: !_vm.selected
                                                        .length,
                                                      fab: ""
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "export-excel",
                                                  {
                                                    attrs: {
                                                      data: _vm.selected,
                                                      fields:
                                                        _vm.export_columns,
                                                      name: "Đơn hàng.xls"
                                                    }
                                                  },
                                                  [
                                                    _c(
                                                      "v-icon",
                                                      { attrs: { dark: "" } },
                                                      [_vm._v("mdi-download")]
                                                    )
                                                  ],
                                                  1
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [_vm._v("Xuất đơn excel")])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-menu",
                                  {
                                    attrs: {
                                      "close-on-content-click": false,
                                      "min-width": "500",
                                      "max-height": "500",
                                      "offset-y": ""
                                    },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass:
                                                      "border-radius-left-remove no-padding-left",
                                                    attrs: {
                                                      color: "primary",
                                                      small: "",
                                                      dark:
                                                        _vm.selected.length > 0,
                                                      fab: "",
                                                      disabled: !_vm.selected
                                                        .length
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [
                                                    _vm._v(
                                                      "mdi-format-align-right"
                                                    )
                                                  ]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c(
                                      "v-card",
                                      { attrs: { light: "" } },
                                      [
                                        _c(
                                          "v-card-text",
                                          [
                                            _c(
                                              "v-row",
                                              [
                                                _c(
                                                  "v-col",
                                                  { attrs: { cols: "6" } },
                                                  [
                                                    _c(
                                                      "draggable",
                                                      {
                                                        staticClass:
                                                          "list-group list-group-column",
                                                        attrs: {
                                                          list:
                                                            _vm.export_column_selected,
                                                          group: "exporthd"
                                                        }
                                                      },
                                                      _vm._l(
                                                        _vm.export_column_selected,
                                                        function(
                                                          element,
                                                          index
                                                        ) {
                                                          return _c(
                                                            "div",
                                                            {
                                                              key:
                                                                element.value,
                                                              staticClass:
                                                                "list-group-item"
                                                            },
                                                            [
                                                              _c("span", [
                                                                _vm._v(
                                                                  _vm._s(
                                                                    element.text
                                                                  )
                                                                )
                                                              ])
                                                            ]
                                                          )
                                                        }
                                                      ),
                                                      0
                                                    )
                                                  ],
                                                  1
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "v-col",
                                                  { attrs: { cols: "6" } },
                                                  [
                                                    _c(
                                                      "draggable",
                                                      {
                                                        staticClass:
                                                          "list-group list-group-column column_not_use",
                                                        attrs: {
                                                          list:
                                                            _vm.hide_header_export,
                                                          group: "exporthd"
                                                        }
                                                      },
                                                      _vm._l(
                                                        _vm.hide_header_export,
                                                        function(
                                                          element,
                                                          index
                                                        ) {
                                                          return _c(
                                                            "div",
                                                            {
                                                              key:
                                                                element.value,
                                                              staticClass:
                                                                "list-group-item"
                                                            },
                                                            [
                                                              _c("span", [
                                                                _vm._v(
                                                                  _vm._s(
                                                                    element.text
                                                                  )
                                                                )
                                                              ])
                                                            ]
                                                          )
                                                        }
                                                      ),
                                                      0
                                                    )
                                                  ],
                                                  1
                                                )
                                              ],
                                              1
                                            )
                                          ],
                                          1
                                        )
                                      ],
                                      1
                                    )
                                  ],
                                  1
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark: "",
                                                      color: "primary"
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.showdeleteList()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-delete-empty")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [_vm._v("Lịch sử xóa")])
                                  ]
                                ),
                                _vm._v(" "),
                                _c(
                                  "v-tooltip",
                                  {
                                    attrs: { bottom: "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "activator",
                                        fn: function(ref) {
                                          var on = ref.on
                                          var attrs = ref.attrs
                                          return [
                                            _c(
                                              "v-btn",
                                              _vm._g(
                                                _vm._b(
                                                  {
                                                    staticClass: "mx-2",
                                                    attrs: {
                                                      small: "",
                                                      fab: "",
                                                      dark: "",
                                                      color: "primary"
                                                    },
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.showUpdatePrice()
                                                      }
                                                    }
                                                  },
                                                  "v-btn",
                                                  attrs,
                                                  false
                                                ),
                                                on
                                              ),
                                              [
                                                _c(
                                                  "v-icon",
                                                  { attrs: { dark: "" } },
                                                  [_vm._v("mdi-currency-usd")]
                                                )
                                              ],
                                              1
                                            )
                                          ]
                                        }
                                      }
                                    ])
                                  },
                                  [
                                    _vm._v(" "),
                                    _c("span", [_vm._v("Cập nhật giá nhập")])
                                  ]
                                )
                              ],
                              1
                            ),
                            _vm._v(" "),
                            _c("v-spacer"),
                            _vm._v(" "),
                            _c("v-text-field", {
                              attrs: {
                                "append-icon": "mdi-magnify",
                                label:
                                  "Tìm kiếm nhanh(Mã đơn,Số ĐT,Sản phẩm,Tên khách hàng)",
                                "single-line": "",
                                "hide-details": ""
                              },
                              model: {
                                value: _vm.search,
                                callback: function($$v) {
                                  _vm.search = $$v
                                },
                                expression: "search"
                              }
                            })
                          ],
                          1
                        ),
                        _vm._v(" "),
                        _c(
                          "v-card-text",
                          [
                            _c(
                              "v-chip",
                              {
                                directives: [
                                  {
                                    name: "show",
                                    rawName: "v-show",
                                    value: _vm.selected.length > 0,
                                    expression: "selected.length > 0"
                                  }
                                ],
                                attrs: {
                                  close: "",
                                  "text-color": "white",
                                  color: "teal"
                                },
                                on: { "click:close": _vm.uncheckselect }
                              },
                              [
                                _vm._v(
                                  "Đã chọn " + _vm._s(_vm.selected.length)
                                ),
                                _vm._v(" đơn hàng.")
                              ]
                            ),
                            _vm._v(" "),
                            _vm._l(_vm.filter_apply, function(value, name) {
                              return _c(
                                "v-chip",
                                {
                                  directives: [
                                    {
                                      name: "show",
                                      rawName: "v-show",
                                      value: _vm.showFilter(value, name),
                                      expression: "showFilter(value,name)"
                                    }
                                  ],
                                  key: name,
                                  attrs: { close: "" },
                                  on: {
                                    "click:close": function($event) {
                                      return _vm.removeFilter(name)
                                    }
                                  }
                                },
                                [
                                  _vm._v(
                                    _vm._s(_vm.getFilterLabel(value, name))
                                  )
                                ]
                              )
                            })
                          ],
                          2
                        )
                      ]
                    },
                    proxy: true
                  }
                ]),
                model: {
                  value: _vm.selected,
                  callback: function($$v) {
                    _vm.selected = $$v
                  },
                  expression: "selected"
                }
              })
            ],
            1
          )
        ],
        1
      )
    ],
    1
  )
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./resources/js/components/admin/order/list/DeleteList.vue":
/*!*****************************************************************!*\
  !*** ./resources/js/components/admin/order/list/DeleteList.vue ***!
  \*****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _DeleteList_vue_vue_type_template_id_31070fc4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DeleteList.vue?vue&type=template&id=31070fc4& */ "./resources/js/components/admin/order/list/DeleteList.vue?vue&type=template&id=31070fc4&");
/* harmony import */ var _DeleteList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./DeleteList.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/order/list/DeleteList.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VChip */ "./node_modules/vuetify/lib/components/VChip/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _DeleteList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _DeleteList_vue_vue_type_template_id_31070fc4___WEBPACK_IMPORTED_MODULE_0__["render"],
  _DeleteList_vue_vue_type_template_id_31070fc4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */











_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_4__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCard"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardText"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardTitle"],VChip: vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__["VChip"],VDataTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_7__["VDataTable"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_8__["VDialog"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_9__["VIcon"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__["VSpacer"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_11__["VTextField"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/order/list/DeleteList.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/order/list/DeleteList.vue?vue&type=script&lang=js&":
/*!******************************************************************************************!*\
  !*** ./resources/js/components/admin/order/list/DeleteList.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_DeleteList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./DeleteList.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/DeleteList.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_DeleteList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/order/list/DeleteList.vue?vue&type=template&id=31070fc4&":
/*!************************************************************************************************!*\
  !*** ./resources/js/components/admin/order/list/DeleteList.vue?vue&type=template&id=31070fc4& ***!
  \************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_DeleteList_vue_vue_type_template_id_31070fc4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./DeleteList.vue?vue&type=template&id=31070fc4& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/DeleteList.vue?vue&type=template&id=31070fc4&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_DeleteList_vue_vue_type_template_id_31070fc4___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_DeleteList_vue_vue_type_template_id_31070fc4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/components/admin/order/list/OrderListNew.vue":
/*!*******************************************************************!*\
  !*** ./resources/js/components/admin/order/list/OrderListNew.vue ***!
  \*******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _OrderListNew_vue_vue_type_template_id_1508092e___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./OrderListNew.vue?vue&type=template&id=1508092e& */ "./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=template&id=1508092e&");
/* harmony import */ var _OrderListNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./OrderListNew.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VAutocomplete */ "./node_modules/vuetify/lib/components/VAutocomplete/index.js");
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VChip */ "./node_modules/vuetify/lib/components/VChip/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VDatePicker__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VDatePicker */ "./node_modules/vuetify/lib/components/VDatePicker/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuetify/lib/components/VDivider */ "./node_modules/vuetify/lib/components/VDivider/index.js");
/* harmony import */ var vuetify_lib_components_VFileInput__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! vuetify/lib/components/VFileInput */ "./node_modules/vuetify/lib/components/VFileInput/index.js");
/* harmony import */ var vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! vuetify/lib/components/VForm */ "./node_modules/vuetify/lib/components/VForm/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! vuetify/lib/components/VImg */ "./node_modules/vuetify/lib/components/VImg/index.js");
/* harmony import */ var vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! vuetify/lib/components/VList */ "./node_modules/vuetify/lib/components/VList/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! vuetify/lib/components/VSubheader */ "./node_modules/vuetify/lib/components/VSubheader/index.js");
/* harmony import */ var vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! vuetify/lib/components/VSwitch */ "./node_modules/vuetify/lib/components/VSwitch/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");
/* harmony import */ var vuetify_lib_components_VTextarea__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! vuetify/lib/components/VTextarea */ "./node_modules/vuetify/lib/components/VTextarea/index.js");
/* harmony import */ var vuetify_lib_components_VTooltip__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! vuetify/lib/components/VTooltip */ "./node_modules/vuetify/lib/components/VTooltip/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _OrderListNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _OrderListNew_vue_vue_type_template_id_1508092e___WEBPACK_IMPORTED_MODULE_0__["render"],
  _OrderListNew_vue_vue_type_template_id_1508092e___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */
































_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VAutocomplete: vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_4__["VAutocomplete"],VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCard"],VCardActions: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardActions"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardText"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardTitle"],VChip: vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_7__["VChip"],VCol: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VCol"],VContainer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VContainer"],VDataTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_9__["VDataTable"],VDatePicker: vuetify_lib_components_VDatePicker__WEBPACK_IMPORTED_MODULE_10__["VDatePicker"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_11__["VDialog"],VDivider: vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_12__["VDivider"],VFileInput: vuetify_lib_components_VFileInput__WEBPACK_IMPORTED_MODULE_13__["VFileInput"],VForm: vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_14__["VForm"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_15__["VIcon"],VImg: vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_16__["VImg"],VList: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VList"],VListItem: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VListItem"],VListItemContent: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VListItemContent"],VListItemGroup: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VListItemGroup"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_18__["VMenu"],VRow: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VRow"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_19__["VSelect"],VSimpleTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_9__["VSimpleTable"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VSpacer"],VSubheader: vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_20__["VSubheader"],VSwitch: vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_21__["VSwitch"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_22__["VTextField"],VTextarea: vuetify_lib_components_VTextarea__WEBPACK_IMPORTED_MODULE_23__["VTextarea"],VTooltip: vuetify_lib_components_VTooltip__WEBPACK_IMPORTED_MODULE_24__["VTooltip"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/order/list/OrderListNew.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=script&lang=js&":
/*!********************************************************************************************!*\
  !*** ./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=script&lang=js& ***!
  \********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_OrderListNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./OrderListNew.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_OrderListNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=template&id=1508092e&":
/*!**************************************************************************************************!*\
  !*** ./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=template&id=1508092e& ***!
  \**************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_OrderListNew_vue_vue_type_template_id_1508092e___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./OrderListNew.vue?vue&type=template&id=1508092e& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/OrderListNew.vue?vue&type=template&id=1508092e&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_OrderListNew_vue_vue_type_template_id_1508092e___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_OrderListNew_vue_vue_type_template_id_1508092e___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);