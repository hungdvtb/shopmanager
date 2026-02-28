(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[15],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/inventory/List.vue?vue&type=script&lang=js&":
/*!**************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/inventory/List.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuedraggable */ "./node_modules/vuedraggable/dist/vuedraggable.common.js");
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vuedraggable__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _Form_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Form.vue */ "./resources/js/components/admin/inventory/Form.vue");
/* harmony import */ var vue_underscore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vue-underscore */ "./node_modules/vue-underscore/index.js");
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vue-loading-overlay/dist/vue-loading.css */ "./node_modules/vue-loading-overlay/dist/vue-loading.css");
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_4__);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      request: null,
      filter_default: [],
      list_warehouse: window.account_setting.list_warehouse,
      stock_status_options_key: window.account_setting.stock_status_options_key,
      stock_status_options: window.account_setting.stock_status_options,
      fullPage: true,
      dialog_delelte: false,
      type_list: 0,
      type_form: [{
        value: 1,
        text: 'Phiếu nhập'
      }, {
        value: 2,
        text: 'Phiếu xuất'
      }, {
        value: 3,
        text: 'Phiếu hoàn'
      }, {
        value: 4,
        text: 'Phiếu báo hỏng'
      }, {
        value: 5,
        text: 'Phiếu điều chỉnh kho'
      }, {
        value: 6,
        text: 'Phiếu điều chỉnh có thể bán'
      }, {
        value: 7,
        text: 'Phiếu điều chỉnh hàng tồn thực'
      }],
      singleExpand: true,
      type_form_key: {
        1: {
          value: 1,
          text: 'Phiếu nhập',
          color: '#'
        },
        2: {
          value: 2,
          text: 'Phiếu xuất'
        },
        3: {
          value: 3,
          text: 'Phiếu hoàn'
        },
        4: {
          value: 4,
          text: 'Phiếu '
        },
        5: {
          value: 5,
          text: 'Phiếu điều chỉnh kho'
        },
        6: {
          value: 6,
          text: 'Phiếu điều chỉnh có thể bán'
        },
        7: {
          value: 7,
          text: 'Phiếu điều chỉnh hàng tồn bán'
        }
      },
      placeholder_image: '/image/placeholder.png',
      expanded: [],
      filter_text: ['text', 'textarea', 'link'],
      totalDesserts: 0,
      hide_column: [],
      image_zoom: '',
      zoomfull: false,
      total_price: 0,
      total_base_price: 0,
      total_ship_price: 0,
      total_qty: 0,
      dialog: false,
      reason: '',
      desserts: [],
      search: '',
      sortBy: 'id',
      draw: 0,
      sortDesc: true,
      filter_apply: {},
      menu_filter: '',
      menu_column: '',
      loading: false,
      searchTimeout: {},
      filters: {
        warehouse: null,
        type: null,
        created_date: {
          from: null,
          to: null
        },
        status: null
      },
      options: {},
      selected: [],
      headers_product: [{
        'text': 'Thời gian tạo',
        'value': 'created_at'
      }, {
        'text': 'Ngày tạo (trên phiếu)',
        'value': 'created_date'
      }, {
        'text': 'Sản phẩm',
        'value': 'sku'
      }, {
        'text': 'Loại',
        'value': 'type',
        'width': 150
      }, {
        'text': 'Kho',
        'value': 'warehouse'
      }, {
        'text': 'Ghi chú',
        'value': 'item_note'
      }, {
        'text': 'Tổng hàng',
        'value': 'qty'
      }, {
        'text': 'Tổng hàng về',
        'value': 'qty_success'
      }, {
        'text': 'Phí ship',
        'value': 'shipping_fee'
      }, {
        'text': 'Tổng tiền',
        'value': 'sub_total'
      }, {
        'text': 'Trạng thái',
        'value': 'status',
        'width': 200
      }],
      headers_form: [{
        'text': 'Ngày tạo (trên phiếu)',
        'value': 'created_date'
      }, {
        'text': 'Loại',
        'value': 'type',
        'width': 150
      }, {
        'text': 'Kho',
        'value': 'warehouse'
      }, {
        'text': 'Ghi chú',
        'value': 'note'
      }, {
        'text': 'Tổng hàng',
        'value': 'qty_total'
      }, {
        'text': 'Tổng tiền',
        'value': 'grand_total'
      }, {
        'text': 'Sản phẩm',
        'value': 'items'
      }, {
        'text': 'Trạng thái',
        'value': 'status',
        'width': 200
      }],
      headers: [{
        'text': 'Mã phiếu',
        'value': 'id'
      }, {
        'text': 'Thời gian tạo',
        'value': 'created_at'
      }, {
        'text': 'Ngày tạo',
        'value': 'created_date'
      }, {
        'text': 'Loại',
        'value': 'type',
        'width': 150
      }, {
        'text': 'Kho',
        'value': 'warehouse'
      }, {
        'text': 'Ghi chú',
        'value': 'note'
      }, {
        'text': 'Tổng hàng',
        'value': 'qty_total'
      }, {
        'text': 'Tổng tiền',
        'value': 'grand_total'
      }, {
        'text': 'In',
        'value': 'print'
      }, {
        'text': 'Sản phẩm',
        'value': 'items'
      }, {
        'text': 'Trạng thái',
        'value': 'status',
        'width': 200
      }]
    };
  },
  watch: {
    filters: {
      handler: function handler() {
        var _this = this;

        this.loadData().then(function (data) {
          _this.desserts = data.items;
          _this.totalDesserts = data.total;
        });
      },
      deep: true
    },
    type_list: function type_list() {
      this.changeViewMode();
    },
    draw: {
      handler: function handler() {
        var _this2 = this;

        this.loadData().then(function (data) {
          _this2.desserts = data.items;
          _this2.totalDesserts = data.total;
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
        var _this3 = this;

        this.loadData().then(function (data) {
          _this3.desserts = data.items;
          _this3.totalDesserts = data.total;
        });
      },
      deep: true
    }
  },
  mounted: function mounted() {
    var _this4 = this;

    this.loadData().then(function (data) {
      _this4.desserts = data.items;
      _this4.totalDesserts = data.total;
    });
  },
  methods: {
    printForm: function printForm(order) {
      function numberToWords(num) {
        return num.toLocaleString("vi-VN") + " đồng";
      }

      var items = JSON.parse(order.data_item);
      var rows = "";
      var totalAmount = 0;
      var totalQty = 0;
      items.sort(function (a, b) {
        return a.sku.localeCompare(b.sku);
      });
      items.forEach(function (item, index) {
        var subTotal = parseInt(item.sub_total);
        totalAmount += subTotal;
        totalQty += parseInt(item.qty);
        rows += "\n\t\t\t\t\t\t<tr>\n\t\t\t\t\t\t\t<td class=\"border border-gray-400 px-4 py-2 text-center\">".concat(index + 1, "</td>\n\t\t\t\t\t\t\t<td class=\"border border-gray-400 px-4 py-2\">").concat(item.sku, "</td>\n\t\t\t\t\t\t\t<td class=\"border border-gray-400 px-4 py-2\">").concat(item.name, "</td>\n\t\t\t\t\t\t\t<td class=\"border border-gray-400 px-4 py-2 text-center\">").concat(item.qty, "</td>\n\t\t\t\t\t\t\t<td class=\"border border-gray-400 px-4 py-2 text-right\">").concat(parseInt(item.price).toLocaleString("vi-VN"), "</td>\n\t\t\t\t\t\t\t<td class=\"border border-gray-400 px-4 py-2 text-right font-semibold\">").concat(subTotal.toLocaleString("vi-VN"), "</td>\n\t\t\t\t\t\t</tr>\n\t\t\t\t\t");
      });
      var htmlContent = "\n\t\t\t<!DOCTYPE html>\n\t\t\t<html lang=\"vi\">\n\t\t\t<head>\n\t\t\t<meta charset=\"UTF-8\">\n\t\t\t<title>Phi\u1EBFu Xu\u1EA5t Kho</title>\n\t\t\t<link href=\"https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css\" rel=\"stylesheet\">\n\t\t\t<style>\n\t\t\t@media print {\n\t\t\tbody { background: white !important; }\n\t\t\t.print-container { box-shadow: none !important; }\n\t\t\t}\n\t\t\t@page {\n\t\t\tmargin: 1cm;\n\t\t\tsize: A4;\n\t\t\t}\n\t\t\t</style>\n\t\t\t</head>\n\t\t\t<body class=\"bg-white p-6 font-sans\">\n\t\t\t<div class=\"max-w-4xl mx-auto p-8 print-container\">\n\t\t\t\t<div class=\"text-center mb-8\">\n\t\t\t\t\t<h1 class=\"text-3xl font-bold mb-2\">PHI\u1EBEU XU\u1EA4T KHO</h1>\n\t\t\t\t\t<p>S\u1ED1 phi\u1EBFu: <span class=\"font-semibold\">PXK-".concat(order.id, "</span></p>\n\t\t\t\t\t<p>Ng\xE0y xu\u1EA5t: <span class=\"font-semibold\">").concat(order.created_date, "</span></p>\n\t\t\t\t</div>\n\t\t\t\t<table class=\"w-full border-collapse border border-gray-400 mb-6\">\n\t\t\t\t\t<thead>\n\t\t\t\t\t\t<tr class=\"bg-gray-200\">\n\t\t\t\t\t\t\t<th class=\"border border-gray-400 px-4 py-2\">STT</th>\n\t\t\t\t\t\t\t<th class=\"border border-gray-400 px-4 py-2\">M\xE3 s\u1EA3n ph\u1EA9m</th>\n\t\t\t\t\t\t\t<th class=\"border border-gray-400 px-4 py-2\">T\xEAn s\u1EA3n ph\u1EA9m</th>\n\t\t\t\t\t\t\t<th class=\"border border-gray-400 px-4 py-2\">S\u1ED1 l\u01B0\u1EE3ng</th>\n\t\t\t\t\t\t\t<th class=\"border border-gray-400 px-4 py-2\">\u0110\u01A1n gi\xE1</th>\n\t\t\t\t\t\t\t<th class=\"border border-gray-400 px-4 py-2\">Th\xE0nh ti\u1EC1n</th>\n\t\t\t\t\t\t</tr>\n\t\t\t\t\t</thead>\n\t\t\t\t\t<tbody>").concat(rows, "</tbody>\n\t\t\t\t</table>\n\t\t\t\t<div class=\"text-right mt-4\">\n\t\t\t\t\t<p class=\"text-lg\"><strong>T\u1ED5ng s\u1ED1 l\u01B0\u1EE3ng:</strong> ").concat(totalQty, " s\u1EA3n ph\u1EA9m</p>\n\t\t\t\t\t<p class=\"text-xl font-bold text-red-600 mt-2\">\n\t\t\t\t\t\t<strong>T\u1ED4NG TI\u1EC0N:</strong> ").concat(totalAmount.toLocaleString("vi-VN"), " VN\u0110\n\t\t\t\t\t</p>\n\t\t\t\t\t<p class=\"text-sm text-gray-600 mt-1\">(B\u1EB1ng ch\u1EEF: ").concat(numberToWords(totalAmount), ")</p>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t\t</body>\n\t\t\t</html>\n\t\t\t"); // Nếu đã có iframe cũ thì xóa đi

      var oldFrame = document.getElementById("printFrameDynamic");
      if (oldFrame) oldFrame.remove(); // Tạo iframe mới

      var iframe = document.createElement("iframe");
      iframe.id = "printFrameDynamic";
      iframe.style.position = "absolute";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      document.body.appendChild(iframe);
      var doc = iframe.contentDocument || iframe.contentWindow.document;
      doc.open();
      doc.write(htmlContent);
      doc.close(); // Chờ load xong rồi in

      iframe.onload = function () {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      }; // Xóa iframe sau khi in xong


      iframe.contentWindow.onafterprint = function () {
        iframe.remove();
      };
    },
    uncheckselect: function uncheckselect() {
      this.selected = [];
    },
    confirmRemove: function confirmRemove() {
      this.dialog_delelte = true;
    },
    changeViewMode: function changeViewMode() {
      if (this.type_list == 0) {
        this.headers = JSON.parse(JSON.stringify(this.headers_form));
      } else {
        this.headers = JSON.parse(JSON.stringify(this.headers_product));
      }

      this.drawTable();
    },
    editItem: function editItem(event, _ref) {
      var item = _ref.item,
          headers = _ref.headers;
      var self = this;

      if (this.type_list == 1) {
        var id = item.purchase_id;
        self.isLoading = true;
        this.axios.post('/admin/inventory/getinfo', {
          id: id
        }).then(function (response) {
          item = response.data;
          var dtitem = JSON.parse(JSON.stringify(item));
          self.$refs.form_inventory.setData(dtitem);
          self.$refs.form_inventory.show();
        });
      } else {
        var dtitem = JSON.parse(JSON.stringify(item));
        this.$refs.form_inventory.setData(dtitem);
        this.$refs.form_inventory.show();
      }
    },
    showFormEdit: function showFormEdit() {
      this.$refs.form_inventory.setData();
      this.$refs.form_inventory.show();
    },
    removeSelected: function removeSelected() {
      var self = this;
      this.dialog_delelte = false;
      this.reason = '';

      var selected_id_delete = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].map(this.selected, function (slt) {
        return slt.id;
      });

      this.axios.post('/admin/inventory/removemany', {
        deleted_ids: selected_id_delete
      }).then(function (response) {
        self.$toastr.s('Xoá thành công');
        self.selected = [];
        self.drawTable();
      });
    },
    drawTable: function drawTable() {
      this.draw = this.draw + 1;
    },
    updateStatus: function updateStatus(item) {
      var self = this;
      this.isLoading = true;
      this.axios.post('/admin/inventory/updateattribute', {
        id: item.id,
        status: item.status,
        type: this.type_list
      }).then(function (response) {
        self.isLoading = false;
        self.$toastr.s('Cập nhật thành công');
        self.drawTable();
      });
    },
    cancel: function cancel() {
      this.request.cancel();
      this.clearOldRequest();
    },
    clearOldRequest: function clearOldRequest() {
      this.request = null;
    },
    loadData: function loadData() {
      var _this5 = this;

      this.loading = true;
      var self = this;

      if (this.request) {
        this.cancel();
      }

      var axiosSource = this.axios.CancelToken.source();
      return new Promise(function (resolve, reject) {
        var _this5$options = _this5.options,
            sortBy = _this5$options.sortBy,
            sortDesc = _this5$options.sortDesc,
            page = _this5$options.page,
            itemsPerPage = _this5$options.itemsPerPage;
        var filter_apply = _this5.filters;
        _this5.options['search'] = _this5.search;
        _this5.options['filter_apply'] = filter_apply;
        _this5.options['type_list'] = _this5.type_list;
        _this5.request = {
          cancel: axiosSource.cancel,
          msg: "Loading..."
        };

        _this5.axios.post('/admin/inventory/list', _this5.options, {
          cancelToken: axiosSource.token
        }).then(function (response) {
          self.loading = false;
          self.clearOldRequest();
          var items = response.data.items;
          var total = response.data.total;
          resolve({
            items: items,
            total: total
          });

          if (self.type_list == 0) {
            self.total_base_price = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(items, function (mm, item) {
              var dt_item = JSON.parse(item.data_item);
              return mm + vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(dt_item, function (mx, it) {
                return mx + (parseInt(it.qty * it.price) || 0);
              }, 0);
            }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
            self.total_price = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(items, function (mm, item) {
              var dt_item = JSON.parse(item.data_item);
              return mm + vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(dt_item, function (mx, it) {
                return mx + (parseInt(it.qty * it.price) || 0) + (parseInt(it.shipping_fee) || 0);
              }, 0);
            }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
            self.total_qty = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(items, function (mm, item) {
              var dt_item = JSON.parse(item.data_item);
              return mm + vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(dt_item, function (mx, it) {
                return mx + (parseInt(it.qty) || 0);
              }, 0);
            }, 0);
            self.total_ship_price = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(items, function (mm, item) {
              var dt_item = JSON.parse(item.data_item);
              return mm + vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(dt_item, function (mx, it) {
                return mx + (parseInt(it.shipping_fee) || 0);
              }, 0);
            }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
          } else {
            self.total_base_price = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(items, function (mm, item) {
              return mm + (parseInt(item.qty * item.price) || 0);
            }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
            self.total_price = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(items, function (mm, item) {
              return mm + (parseInt(item.qty * item.price) || 0) + (parseInt(item.shipping_fee) || 0);
            }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
            self.total_qty = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(items, function (mm, item) {
              return mm + (parseInt(item.qty) || 0);
            }, 0);
            self.total_ship_price = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].reduce(items, function (mm, item) {
              return mm + (parseInt(item.shipping_fee) || 0);
            }, 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ';
          }
        })["catch"](function (error) {
          if (self.axios.isCancel(error)) {} else {
            self.$toastr.w('Xảy ra lỗi  load lại page');
            self.loading = false;
          }
        });
      });
    }
  },
  components: {
    Loading: vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default.a,
    'form-inventory': _Form_vue__WEBPACK_IMPORTED_MODULE_2__["default"]
  },
  created: function created() {
    var self = this;
    $('body').on('drawTable', function () {
      self.drawTable();
    });
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/inventory/List.vue?vue&type=template&id=ac59aec8&":
/*!******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/inventory/List.vue?vue&type=template&id=ac59aec8& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************/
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
      _c("form-inventory", { ref: "form_inventory" }),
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
        "v-card",
        [
          _c("v-data-table", {
            staticClass: "elevation-1",
            attrs: {
              headers: _vm.headers,
              items: _vm.desserts,
              options: _vm.options,
              "item-key": "id",
              "show-select": _vm.type_list == 0,
              search: _vm.search,
              "sort-by": _vm.sortBy,
              "sort-desc": _vm.sortDesc,
              "server-items-length": _vm.totalDesserts,
              loading: _vm.loading,
              "fixed-header": "",
              height: "calc(100vh - 300px)",
              "footer-props": {
                itemsPerPageOptions: [50, 100, 500]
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
              "dblclick:row": _vm.editItem
            },
            scopedSlots: _vm._u([
              {
                key: "top",
                fn: function() {
                  return [
                    _c(
                      "v-card-text",
                      [
                        _c(
                          "v-tabs",
                          {
                            attrs: {
                              "background-color": "transparent",
                              color: "basil"
                            },
                            model: {
                              value: _vm.type_list,
                              callback: function($$v) {
                                _vm.type_list = $$v
                              },
                              expression: "type_list"
                            }
                          },
                          [
                            _c("v-tab", [
                              _vm._v(
                                "\n\t\t    \t\t\t\t\tTheo phiếu\n\t\t    \t\t\t\t"
                              )
                            ]),
                            _vm._v(" "),
                            _c("v-tab", [
                              _vm._v(
                                "\n\t\t    \t\t\t\t\tTheo sản phẩm\n\t\t    \t\t\t\t"
                              )
                            ])
                          ],
                          1
                        )
                      ],
                      1
                    ),
                    _vm._v(" "),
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
                              "v-menu",
                              {
                                attrs: {
                                  "close-on-content-click": false,
                                  "min-width": "800px",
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
                                ])
                              },
                              [
                                _vm._v(" "),
                                _c(
                                  "v-card",
                                  { attrs: { light: "" } },
                                  [
                                    _c(
                                      "v-card-title",
                                      { staticClass: "headline" },
                                      [_vm._v("Bộ lọc")]
                                    ),
                                    _vm._v(" "),
                                    _c("v-divider"),
                                    _vm._v(" "),
                                    _c(
                                      "v-card-text",
                                      [
                                        _c(
                                          "v-row",
                                          [
                                            _c(
                                              "v-col",
                                              { attrs: { cols: "4" } },
                                              [
                                                _c("v-select", {
                                                  attrs: {
                                                    dense: "",
                                                    items: _vm.type_form,
                                                    label: "Loại phiếu",
                                                    outlined: "",
                                                    multiple: ""
                                                  },
                                                  model: {
                                                    value: _vm.filters.type,
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.filters,
                                                        "type",
                                                        $$v
                                                      )
                                                    },
                                                    expression: "filters.type"
                                                  }
                                                })
                                              ],
                                              1
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "v-col",
                                              { attrs: { cols: "4" } },
                                              [
                                                _c("v-select", {
                                                  attrs: {
                                                    dense: "",
                                                    "item-text": "name",
                                                    outlined: "",
                                                    multiple: "",
                                                    "item-value": "name",
                                                    items: _vm.list_warehouse,
                                                    label: "Kho",
                                                    outlined: "",
                                                    "hide-details": ""
                                                  },
                                                  model: {
                                                    value:
                                                      _vm.filters.warehouse,
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.filters,
                                                        "warehouse",
                                                        $$v
                                                      )
                                                    },
                                                    expression:
                                                      "filters.warehouse"
                                                  }
                                                })
                                              ],
                                              1
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "v-col",
                                              { attrs: { cols: "4" } },
                                              [
                                                _c("v-select", {
                                                  attrs: {
                                                    "hide-details": "",
                                                    dense: "",
                                                    items:
                                                      _vm.stock_status_options,
                                                    label: "Trạng thái",
                                                    outlined: ""
                                                  },
                                                  model: {
                                                    value: _vm.filters.status,
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.filters,
                                                        "status",
                                                        $$v
                                                      )
                                                    },
                                                    expression: "filters.status"
                                                  }
                                                })
                                              ],
                                              1
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "v-col",
                                              { attrs: { cols: "4" } },
                                              [
                                                _c("v-text-field", {
                                                  attrs: {
                                                    outlined: "",
                                                    dense: "",
                                                    placeholder: "Ngày tạo từ",
                                                    type: "date",
                                                    "hide-details": ""
                                                  },
                                                  model: {
                                                    value:
                                                      _vm.filters.created_date
                                                        .from,
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.filters
                                                          .created_date,
                                                        "from",
                                                        $$v
                                                      )
                                                    },
                                                    expression:
                                                      "filters.created_date.from"
                                                  }
                                                })
                                              ],
                                              1
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "v-col",
                                              { attrs: { cols: "4" } },
                                              [
                                                _c("v-text-field", {
                                                  attrs: {
                                                    dense: "",
                                                    outlined: "",
                                                    "hide-details": "",
                                                    placeholder: "Đến",
                                                    type: "date"
                                                  },
                                                  model: {
                                                    value:
                                                      _vm.filters.created_date
                                                        .to,
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.filters
                                                          .created_date,
                                                        "to",
                                                        $$v
                                                      )
                                                    },
                                                    expression:
                                                      "filters.created_date.to"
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
                                                  dark: _vm.selected.length > 0,
                                                  color: "primary",
                                                  disabled: !_vm.selected.length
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
                              [_vm._v(" "), _c("span", [_vm._v("Xoá phiếu")])]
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
                            label: "Tìm kiếm nhanh(Mã sản phẩm,Ghi chú)",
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
                            _c("span", [
                              _vm._v(
                                "Đã chọn " + _vm._s(_vm.selected.length) + " "
                              )
                            ])
                          ]
                        )
                      ],
                      1
                    )
                  ]
                },
                proxy: true
              },
              {
                key: "item.type",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t  " +
                        _vm._s(
                          item.type ? _vm.type_form_key[item.type].text : ""
                        ) +
                        "\n      \t\t\t"
                    )
                  ]
                }
              },
              {
                key: "item.print",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _c(
                      "v-btn",
                      {
                        attrs: {
                          color: "primary darken-1",
                          small: "",
                          text: ""
                        },
                        on: {
                          click: function($event) {
                            return _vm.printForm(item)
                          }
                        }
                      },
                      [_vm._v("\n\t\t\t\t\t\t\t\tIn \n\t\t\t\t\t\t")]
                    )
                  ]
                }
              },
              {
                key: "item.id",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t    " +
                        _vm._s("PXK-" + item.id) +
                        "\n      \t\t\t"
                    )
                  ]
                }
              },
              {
                key: "item.note",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _c(
                      "v-menu",
                      {
                        attrs: {
                          "min-width": "400px",
                          "max-height": "400px",
                          "close-on-content-click": false,
                          "offset-y": ""
                        },
                        scopedSlots: _vm._u(
                          [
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
                                          attrs: {
                                            color: "primary darken-1",
                                            small: "",
                                            text: ""
                                          }
                                        },
                                        "v-btn",
                                        attrs,
                                        false
                                      ),
                                      on
                                    ),
                                    [
                                      _vm._v(
                                        "\n\t\t\t\t\t\t           \t Chi tiết\n\t\t\t\t\t\t        "
                                      )
                                    ]
                                  )
                                ]
                              }
                            }
                          ],
                          null,
                          true
                        )
                      },
                      [
                        _vm._v(" "),
                        _c(
                          "v-card",
                          { attrs: { light: "" } },
                          [
                            _c("v-card-text", [
                              _vm._v(
                                "\n                                 " +
                                  _vm._s(item.note) +
                                  "\n                            "
                              )
                            ])
                          ],
                          1
                        )
                      ],
                      1
                    )
                  ]
                }
              },
              {
                key: "item.item_note",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _c(
                      "v-menu",
                      {
                        attrs: {
                          "min-width": "400px",
                          "max-height": "400px",
                          "close-on-content-click": false,
                          "offset-y": ""
                        },
                        scopedSlots: _vm._u(
                          [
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
                                          attrs: {
                                            color: "primary darken-1",
                                            small: "",
                                            text: ""
                                          }
                                        },
                                        "v-btn",
                                        attrs,
                                        false
                                      ),
                                      on
                                    ),
                                    [
                                      _vm._v(
                                        "\n\t\t\t\t\t\t           \t Chi tiết\n\t\t\t\t\t\t        "
                                      )
                                    ]
                                  )
                                ]
                              }
                            }
                          ],
                          null,
                          true
                        )
                      },
                      [
                        _vm._v(" "),
                        _c(
                          "v-card",
                          { attrs: { light: "" } },
                          [
                            _c("v-card-text", [
                              _vm._v(
                                "\n                                 " +
                                  _vm._s(item.item_note) +
                                  "\n                            "
                              )
                            ])
                          ],
                          1
                        )
                      ],
                      1
                    )
                  ]
                }
              },
              {
                key: "item.items",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _c(
                      "v-menu",
                      {
                        attrs: {
                          "min-width": "400px",
                          "max-height": "400px",
                          "close-on-content-click": false,
                          "offset-y": ""
                        },
                        scopedSlots: _vm._u(
                          [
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
                                          attrs: {
                                            color: "primary darken-1",
                                            small: "",
                                            text: ""
                                          }
                                        },
                                        "v-btn",
                                        attrs,
                                        false
                                      ),
                                      on
                                    ),
                                    [
                                      _vm._v(
                                        "\n\t\t\t\t\t\t           \t Chi tiết\n\t\t\t\t\t\t        "
                                      )
                                    ]
                                  )
                                ]
                              }
                            }
                          ],
                          null,
                          true
                        )
                      },
                      [
                        _vm._v(" "),
                        _c(
                          "v-card",
                          { attrs: { light: "" } },
                          [
                            _c("v-card-text", [
                              _vm._v(
                                "\n                                 " +
                                  _vm._s(item.items) +
                                  "\n                            "
                              )
                            ])
                          ],
                          1
                        )
                      ],
                      1
                    )
                  ]
                }
              },
              {
                key: "item.grand_total",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n\t       \t\t\t\t " +
                        _vm._s(
                          item.grand_total
                            ? item.grand_total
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
                key: "item.sub_total",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n\t       \t\t\t\t " +
                        _vm._s(
                          item.sub_total
                            ? item.sub_total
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
                          " phiếu kho. Tổng tiền  "
                      ),
                      _c("span", { staticClass: "font-weight-bold" }, [
                        _vm._v(_vm._s(_vm.total_price))
                      ]),
                      _vm._v(". Tổng tiền hàng "),
                      _c("span", { staticClass: "font-weight-bold" }, [
                        _vm._v(_vm._s(_vm.total_base_price))
                      ]),
                      _vm._v(". Tổng tiền ship "),
                      _c("span", { staticClass: "font-weight-bold" }, [
                        _vm._v(_vm._s(_vm.total_ship_price))
                      ]),
                      _vm._v("\n\t\t\t             Tổng số lượng "),
                      _c("span", { staticClass: "font-weight-bold" }, [
                        _vm._v(_vm._s(_vm.total_qty))
                      ])
                    ])
                  ]
                }
              },
              {
                key: "item.status",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _c("v-select", {
                      attrs: {
                        disabled: "",
                        items: _vm.stock_status_options,
                        "hide-details": "",
                        dense: "",
                        "background-color": item.status
                          ? _vm.stock_status_options_key[item.status].color
                          : "#fff",
                        dark: "",
                        outlined: ""
                      },
                      on: {
                        change: function($event) {
                          return _vm.updateStatus(item)
                        }
                      },
                      model: {
                        value: item.status,
                        callback: function($$v) {
                          _vm.$set(item, "status", $$v)
                        },
                        expression: "item.status"
                      }
                    })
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
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./resources/js/components/admin/inventory/List.vue":
/*!**********************************************************!*\
  !*** ./resources/js/components/admin/inventory/List.vue ***!
  \**********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _List_vue_vue_type_template_id_ac59aec8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./List.vue?vue&type=template&id=ac59aec8& */ "./resources/js/components/admin/inventory/List.vue?vue&type=template&id=ac59aec8&");
/* harmony import */ var _List_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./List.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/inventory/List.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VChip */ "./node_modules/vuetify/lib/components/VChip/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VDivider */ "./node_modules/vuetify/lib/components/VDivider/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VTabs__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! vuetify/lib/components/VTabs */ "./node_modules/vuetify/lib/components/VTabs/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");
/* harmony import */ var vuetify_lib_components_VTooltip__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! vuetify/lib/components/VTooltip */ "./node_modules/vuetify/lib/components/VTooltip/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _List_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _List_vue_vue_type_template_id_ac59aec8___WEBPACK_IMPORTED_MODULE_0__["render"],
  _List_vue_vue_type_template_id_ac59aec8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */





















_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_4__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCard"],VCardActions: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardActions"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardText"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardTitle"],VChip: vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__["VChip"],VCol: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VCol"],VContainer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VContainer"],VDataTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_8__["VDataTable"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_9__["VDialog"],VDivider: vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_10__["VDivider"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_11__["VIcon"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_12__["VMenu"],VRow: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VRow"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_13__["VSelect"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VSpacer"],VTab: vuetify_lib_components_VTabs__WEBPACK_IMPORTED_MODULE_14__["VTab"],VTabs: vuetify_lib_components_VTabs__WEBPACK_IMPORTED_MODULE_14__["VTabs"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_15__["VTextField"],VTooltip: vuetify_lib_components_VTooltip__WEBPACK_IMPORTED_MODULE_16__["VTooltip"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/inventory/List.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/inventory/List.vue?vue&type=script&lang=js&":
/*!***********************************************************************************!*\
  !*** ./resources/js/components/admin/inventory/List.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_List_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./List.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/inventory/List.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_List_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/inventory/List.vue?vue&type=template&id=ac59aec8&":
/*!*****************************************************************************************!*\
  !*** ./resources/js/components/admin/inventory/List.vue?vue&type=template&id=ac59aec8& ***!
  \*****************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_List_vue_vue_type_template_id_ac59aec8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./List.vue?vue&type=template&id=ac59aec8& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/inventory/List.vue?vue&type=template&id=ac59aec8&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_List_vue_vue_type_template_id_ac59aec8___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_List_vue_vue_type_template_id_ac59aec8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);