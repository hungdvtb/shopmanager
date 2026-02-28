(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[20],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=script&lang=js&":
/*!************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=script&lang=js& ***!
  \************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_underscore__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-underscore */ "./node_modules/vue-underscore/index.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue-loading-overlay/dist/vue-loading.css */ "./node_modules/vue-loading-overlay/dist/vue-loading.css");
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_2__);
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && Symbol.iterator in Object(iter)) return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      totalDesserts: 0,
      desserts: [],
      all_product: window.account_setting.all_product,
      show_group_by: false,
      group_by: "parent_sku",
      search: '',
      yes_value: true,
      item_per_page: 100000,
      sortBy: null,
      draw: 0,
      sortDesc: true,
      loading: false,
      searchTimeout: {},
      filters: {},
      datefilter: {
        start: null,
        end: null,
        sku: null
      },
      options: {},
      selected: [],
      headers: [{
        'text': 'Ngày',
        'value': 'date',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Giá nhập/Giá bán',
        'value': 'base_price',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Tổng tiền hàng',
        'value': 'base_price_total',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Tổng tiền  ship',
        'value': 'shipping_fee',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Tổng hoàn + huỷ',
        'value': 'return_and_cancel',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Tổng gửi đi',
        'value': 'sale_all_total',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Tỉ lệ hoàn/huỷ tổng',
        'value': 'return_percent',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Tổng tiền quảng cáo',
        'value': 'budget_total',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Số lượng bán',
        'value': 'qty_total',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Doanh thu',
        'value': 'sale_total',
        'width': 150,
        sortable: false,
        groupable: false
      }, {
        'text': 'Lãi lỗ',
        'value': 'lai_lo',
        'width': 150,
        sortable: false,
        groupable: false
      }]
    };
  },
  watch: {
    datefilter: {
      handler: function handler() {
        this.setHeader();
      },
      deep: true
    },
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
  mounted: function mounted() {},
  methods: {
    calTotalRow: function calTotalRow(header, items) {
      if (header.value == 'sku') {
        return '';
      } else {
        var total = vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].reduce(items, function (memo, it) {
          return memo + (parseInt(it[header.value]) || 0);
        }, 0);

        return total;
      }
    },
    calTotalGroup: function calTotalGroup(header, props) {
      if (header.value == 'sku') {
        return props.group;
      } else {
        var total = vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].reduce(props.items, function (memo, it) {
          return memo + (parseInt(it[header.value]) || 0);
        }, 0);

        return total;
      }
    },
    setHeader: function setHeader() {
      this.drawTable();
    },
    getDatesBetweenDates: function getDatesBetweenDates(startDate, endDate) {
      var dates = [];
      var theDate = new Date(endDate);

      while (theDate >= startDate) {
        var day = ('0' + theDate.getDate()).slice(-2);
        var month = ('0' + (theDate.getMonth() + 1)).slice(-2);
        var date = day + '/' + month;
        dates = [].concat(_toConsumableArray(dates), [date]);
        theDate.setDate(theDate.getDate() - 1);
      }

      return dates;
    },
    drawTable: function drawTable() {
      this.draw = this.draw + 1;
    },
    getDateString: function getDateString(date) {
      var day = ('0' + date.getDate()).slice(-2);
      var month = ('0' + (date.getMonth() + 1)).slice(-2);
      var year = date.getFullYear();
      return year + '-' + month + '-' + day;
    },
    loadData: function loadData() {
      var _this4 = this;

      this.loading = true;
      var self = this;
      return new Promise(function (resolve, reject) {
        _this4.axios.post('/admin/report/saleproductlist', {
          'datefilter': self.datefilter
        }).then(function (response) {
          self.loading = false;
          var items = response.data;
          var total = items.length;

          vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(items, function (item) {
            item.base_price_percent = item.sale_total > 0 ? (item.base_price_total / item.sale_total * 100).toFixed(2) : 0;
            item.shipping_fee_percent = item.shipping_fee > 0 ? (item.shipping_fee / item.sale_total * 100).toFixed(2) : 0;
            item.budget_total_percent = item.sale_total > 0 ? (item.budget_total / item.sale_total * 100).toFixed(2) : 0;
            item.lai_lo = item.sale_total > 0 ? 100 - (parseInt(item.base_price_percent) || 0) - (parseInt(item.shipping_fee_percent) || 0) - (parseInt(item.budget_total_percent) || 0) - (parseInt(item.return_percent) || 0) : 0;
            item.base_price_percent += '%';
            item.shipping_fee_percent += '%';
            item.budget_total_percent += '%';
            item.return_percent += '%';
            item.lai_lo += '%';
          });

          resolve({
            items: items,
            total: total
          });
        })["catch"](function (error) {// alert('Xảy ra lỗi  load lại page')
        });
      });
    }
  },
  components: {
    Loading: vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1___default.a
  },
  created: function created() {
    var self = this;
    $('body').on('drawTable', function () {
      self.drawTable();
    });
    var today = new Date();
    var svday = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    this.datefilter.start = this.getDateString(svday);
    this.datefilter.end = this.getDateString(today);
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=template&id=2ec5f4aa&":
/*!****************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=template&id=2ec5f4aa& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************/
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
              "items-per-page": _vm.item_per_page,
              search: _vm.search,
              "sort-by": _vm.sortBy,
              "sort-desc": _vm.sortDesc,
              "server-items-length": _vm.totalDesserts,
              loading: _vm.loading,
              "fixed-header": "",
              height: "calc(100vh - 300px)",
              "hide-default-footer": _vm.yes_value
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
                        _c("v-text-field", {
                          attrs: { label: "Từ ngày", type: "date" },
                          model: {
                            value: _vm.datefilter.start,
                            callback: function($$v) {
                              _vm.$set(_vm.datefilter, "start", $$v)
                            },
                            expression: "datefilter.start"
                          }
                        }),
                        _vm._v(" "),
                        _c("v-text-field", {
                          attrs: { label: "Đến ngày", type: "date" },
                          model: {
                            value: _vm.datefilter.end,
                            callback: function($$v) {
                              _vm.$set(_vm.datefilter, "end", $$v)
                            },
                            expression: "datefilter.end"
                          }
                        }),
                        _vm._v(" "),
                        _c("v-autocomplete", {
                          attrs: {
                            items: _vm.all_product,
                            label: "Sản phẩm",
                            "item-text": "text",
                            "item-value": "value"
                          },
                          model: {
                            value: _vm.datefilter.sku,
                            callback: function($$v) {
                              _vm.$set(_vm.datefilter, "sku", $$v)
                            },
                            expression: "datefilter.sku"
                          }
                        })
                      ],
                      1
                    )
                  ]
                },
                proxy: true
              },
              {
                key: "item.return_and_cancel",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t  " +
                        _vm._s(item.return_all_total) +
                        " - " +
                        _vm._s(item.cancel_all_total) +
                        "\n      \t\t\t"
                    )
                  ]
                }
              },
              {
                key: "item.base_price",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t  " +
                        _vm._s(
                          (item.base_price
                            ? item.base_price
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                            : "0") +
                            "/" +
                            (item.sale_price
                              ? item.sale_price
                                  .toString()
                                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                              : "0")
                        ) +
                        "\n      \t\t\t"
                    )
                  ]
                }
              },
              {
                key: "item.base_price_total",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t  " +
                        _vm._s(
                          (item.base_price_total
                            ? item.base_price_total
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                            : "0") +
                            "/" +
                            item.base_price_percent
                        ) +
                        "\n      \t\t\t"
                    )
                  ]
                }
              },
              {
                key: "item.shipping_fee",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t  " +
                        _vm._s(
                          (item.shipping_fee
                            ? item.shipping_fee
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                            : "0") +
                            "/" +
                            item.shipping_fee_percent
                        ) +
                        "\n      \t\t\t"
                    )
                  ]
                }
              },
              {
                key: "item.budget_total",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t  " +
                        _vm._s(
                          (item.budget_total
                            ? item.budget_total
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                            : "0") +
                            "/" +
                            item.budget_total_percent
                        ) +
                        "\n      \t\t\t"
                    )
                  ]
                }
              },
              {
                key: "item.qty_total",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t  " +
                        _vm._s(item.qty_total ? item.qty_total : 0) +
                        "\n      \t\t\t"
                    )
                  ]
                }
              },
              {
                key: "item.sale_total",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t  " +
                        _vm._s(
                          item.sale_total
                            ? item.sale_total
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                            : "0"
                        ) +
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
                                    "v-icon",
                                    _vm._g(
                                      _vm._b(
                                        {
                                          attrs: { dark: "", color: "primary" }
                                        },
                                        "v-icon",
                                        attrs,
                                        false
                                      ),
                                      on
                                    ),
                                    [_vm._v("mdi-eye")]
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
                            _c("v-card-title", [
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

/***/ "./resources/js/components/admin/report/ProductSaleByDate.vue":
/*!********************************************************************!*\
  !*** ./resources/js/components/admin/report/ProductSaleByDate.vue ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ProductSaleByDate_vue_vue_type_template_id_2ec5f4aa___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ProductSaleByDate.vue?vue&type=template&id=2ec5f4aa& */ "./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=template&id=2ec5f4aa&");
/* harmony import */ var _ProductSaleByDate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ProductSaleByDate.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VAutocomplete */ "./node_modules/vuetify/lib/components/VAutocomplete/index.js");
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _ProductSaleByDate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _ProductSaleByDate_vue_vue_type_template_id_2ec5f4aa___WEBPACK_IMPORTED_MODULE_0__["render"],
  _ProductSaleByDate_vue_vue_type_template_id_2ec5f4aa___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */










_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VAutocomplete: vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_4__["VAutocomplete"],VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCard"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardTitle"],VContainer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VContainer"],VDataTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_8__["VDataTable"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_9__["VIcon"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_10__["VMenu"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_11__["VTextField"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/report/ProductSaleByDate.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=script&lang=js&":
/*!*********************************************************************************************!*\
  !*** ./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=script&lang=js& ***!
  \*********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductSaleByDate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./ProductSaleByDate.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductSaleByDate_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=template&id=2ec5f4aa&":
/*!***************************************************************************************************!*\
  !*** ./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=template&id=2ec5f4aa& ***!
  \***************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductSaleByDate_vue_vue_type_template_id_2ec5f4aa___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./ProductSaleByDate.vue?vue&type=template&id=2ec5f4aa& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/ProductSaleByDate.vue?vue&type=template&id=2ec5f4aa&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductSaleByDate_vue_vue_type_template_id_2ec5f4aa___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductSaleByDate_vue_vue_type_template_id_2ec5f4aa___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);