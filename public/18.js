(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[18],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/Custom.vue?vue&type=script&lang=js&":
/*!*************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/report/Custom.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************************************************************************************************************************/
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
//
//
//
//
//
//
//
//
//
//
//
//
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
        show_child: false
      },
      options: {},
      selected: [],
      header_default: [{
        'text': 'Sản phẩm',
        'value': 'sku',
        'width': 150,
        sortable: true,
        groupable: false
      }, {
        'text': 'Tổng cộng',
        'value': 'total',
        'width': 150,
        sortable: true,
        groupable: false
      }],
      headers: []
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
  mounted: function mounted() {
    var _this4 = this;

    this.loadData().then(function (data) {
      _this4.desserts = data.items;
      _this4.totalDesserts = data.total;
    });
  },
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
      if (this.datefilter.show_child == true) {
        this.show_group_by = true;
        this.group_by = 'parent_sku';
      } else {
        this.show_group_by = false;
        this.group_by = null;
      }

      var self = this;
      var startDate = new Date(this.datefilter.start);
      var endDate = new Date(this.datefilter.end);
      var header_date = this.getDatesBetweenDates(startDate, endDate);
      this.headers = JSON.parse(JSON.stringify(this.header_default));

      vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(header_date, function (date) {
        self.headers.push({
          text: date.toString(),
          value: 'day' + date.replace('/', ''),
          width: 70,
          sortable: true,
          groupable: false
        });
      });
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
      var _this5 = this;

      this.loading = true;
      var self = this;
      return new Promise(function (resolve, reject) {
        var _this5$options = _this5.options,
            sortBy = _this5$options.sortBy,
            sortDesc = _this5$options.sortDesc,
            page = _this5$options.page,
            itemsPerPage = _this5$options.itemsPerPage;
        var filter_apply = _this5.filters;
        _this5.options['search'] = _this5.search;
        _this5.options['filter_apply'] = filter_apply;
        _this5.options['datefilter'] = _this5.datefilter;

        _this5.axios.post('/admin/report/salelist', _this5.options).then(function (response) {
          self.loading = false;
          var items = response.data;
          var total = items.length;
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
    var today = new Date();
    var svday = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    this.datefilter.start = this.getDateString(svday);
    this.datefilter.end = this.getDateString(today);
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/Custom.vue?vue&type=template&id=64ddb211&":
/*!*****************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/report/Custom.vue?vue&type=template&id=64ddb211& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************/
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
    "v-app",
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
              height: "calc(100vh - 300px)"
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
                        _c("v-text-field", {
                          attrs: {
                            "append-icon": "mdi-magnify",
                            label: "Tìm kiếm nhanh(Mã sản phẩm,Ghi chú)",
                            "single-line": ""
                          },
                          model: {
                            value: _vm.search,
                            callback: function($$v) {
                              _vm.search = $$v
                            },
                            expression: "search"
                          }
                        }),
                        _vm._v(" "),
                        _c("v-switch", {
                          attrs: { label: "Hiện mã phụ" },
                          model: {
                            value: _vm.datefilter.show_child,
                            callback: function($$v) {
                              _vm.$set(_vm.datefilter, "show_child", $$v)
                            },
                            expression: "datefilter.show_child"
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
                key: "item.type",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n       \t\t\t\t  " +
                        _vm._s(_vm.type_form_key[item.type].text) +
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
              },
              {
                key: "group.header",
                fn: function(props) {
                  return _vm._l(props.headers, function(el, key) {
                    return _c("td", { key: key }, [
                      _vm._v(
                        "\n\t\t\t\t   \t\t\t" +
                          _vm._s(_vm.calTotalGroup(el, props)) +
                          "\n\t\t\t\t   \t\t"
                      )
                    ])
                  })
                }
              },
              {
                key: "body.prepend",
                fn: function(props) {
                  return [
                    _c(
                      "tr",
                      {
                        staticClass: "row-total",
                        staticStyle: { background: "primary", color: "#fff" }
                      },
                      _vm._l(props.headers, function(el, key) {
                        return _c("td", { key: key }, [
                          _vm._v(_vm._s(_vm.calTotalRow(el, props.items)))
                        ])
                      }),
                      0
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
                key: "item.status",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _c("v-select", {
                      attrs: {
                        items: _vm.stock_status_options,
                        dense: "",
                        "background-color": item.status
                          ? _vm.stock_status_options_key[item.status].color
                          : "#fff",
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

/***/ "./resources/js/components/admin/report/Custom.vue":
/*!*********************************************************!*\
  !*** ./resources/js/components/admin/report/Custom.vue ***!
  \*********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Custom_vue_vue_type_template_id_64ddb211___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Custom.vue?vue&type=template&id=64ddb211& */ "./resources/js/components/admin/report/Custom.vue?vue&type=template&id=64ddb211&");
/* harmony import */ var _Custom_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Custom.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/report/Custom.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VApp__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VApp */ "./node_modules/vuetify/lib/components/VApp/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VSwitch */ "./node_modules/vuetify/lib/components/VSwitch/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Custom_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Custom_vue_vue_type_template_id_64ddb211___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Custom_vue_vue_type_template_id_64ddb211___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */










_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VApp: vuetify_lib_components_VApp__WEBPACK_IMPORTED_MODULE_4__["VApp"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCard"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardTitle"],VDataTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_6__["VDataTable"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_7__["VIcon"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_8__["VMenu"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_9__["VSelect"],VSwitch: vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_10__["VSwitch"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_11__["VTextField"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/report/Custom.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/report/Custom.vue?vue&type=script&lang=js&":
/*!**********************************************************************************!*\
  !*** ./resources/js/components/admin/report/Custom.vue?vue&type=script&lang=js& ***!
  \**********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Custom_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Custom.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/Custom.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Custom_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/report/Custom.vue?vue&type=template&id=64ddb211&":
/*!****************************************************************************************!*\
  !*** ./resources/js/components/admin/report/Custom.vue?vue&type=template&id=64ddb211& ***!
  \****************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Custom_vue_vue_type_template_id_64ddb211___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Custom.vue?vue&type=template&id=64ddb211& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/Custom.vue?vue&type=template&id=64ddb211&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Custom_vue_vue_type_template_id_64ddb211___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Custom_vue_vue_type_template_id_64ddb211___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);