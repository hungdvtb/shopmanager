(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[19],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/Inventory.vue?vue&type=script&lang=js&":
/*!****************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/report/Inventory.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuedraggable */ "./node_modules/vuedraggable/dist/vuedraggable.common.js");
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vuedraggable__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _product_list_FormProduct_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../product/list/FormProduct.vue */ "./resources/js/components/admin/product/list/FormProduct.vue");
/* harmony import */ var vue_underscore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vue-underscore */ "./node_modules/vue-underscore/index.js");
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vue-loading-overlay/dist/vue-loading.css */ "./node_modules/vue-loading-overlay/dist/vue-loading.css");
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_4__);
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      attributes_filter_with_key: window.account_setting.product_attributes_filter_with_key,
      attributes_filter: window.account_setting.product_attributes_filter,
      filter_default: [],
      fullPage: true,
      dialog_cal: false,
      functioncal: [],
      functioncal_clone: [],
      show_group_by: false,
      group_by: null,
      singleExpand: true,
      placeholder_image: '/image/placeholder.png',
      expanded: [],
      show_child: false,
      filter_text: ['text', 'textarea', 'link'],
      totalDesserts: 0,
      hide_column: [],
      datefilter: {
        start: null,
        end: null
      },
      addition_header: [{
        'text': 'Sản phẩm',
        'value': 'sku',
        'width': 300,
        sortable: true,
        groupable: false
      }, {
        'text': 'Tổng bán',
        'value': 'total_sale',
        sortable: true,
        groupable: false
      }, {
        'text': 'Tổng hủy',
        'value': 'total_sale_cancel',
        sortable: true,
        groupable: false
      }, {
        'text': 'Tổng hoàn',
        'value': 'total_sale_return',
        sortable: true,
        groupable: false
      }, {
        'text': 'Tổng nhập',
        'value': 'total_input',
        sortable: true,
        groupable: false
      }, {
        'text': 'Tổng hoàn về kho',
        'value': 'total_return',
        sortable: true,
        groupable: false
      }, {
        'text': 'Tổng hỏng',
        'value': 'total_fail',
        sortable: true,
        groupable: false
      }, {
        'text': 'Tổng điều chỉnh',
        'value': 'total_fig',
        sortable: true,
        groupable: false
      }, {
        'text': 'Tồn bán',
        'value': 'col_calc_fake',
        sortable: true,
        groupable: false
      }, {
        'text': 'Tồn kho thực',
        'value': 'col_calc',
        sortable: true,
        groupable: false
      }],
      addition_header_with_key: {
        'sku': {
          'text': 'Sản phẩm',
          'value': 'sku',
          'width': 300,
          sortable: true,
          groupable: false
        },
        total_sale: {
          'text': 'Tổng bán(Theo Đơn)',
          'value': 'total_sale',
          sortable: true,
          groupable: false
        },
        total_sale_cancel: {
          'text': 'Tổng hủy(Theo Đơn)',
          'value': 'total_sale_cancel',
          sortable: true,
          groupable: false
        },
        total_sale_return: {
          'text': 'Tổng hoàn (Theo Đơn)',
          'value': 'total_sale_return',
          sortable: true,
          groupable: false
        },
        total_input: {
          'text': 'Tổng nhập/Chưa về(Theo phiếu) ',
          'value': 'total_input',
          sortable: true,
          groupable: false
        },
        total_return: {
          'text': 'Đã hoàn(Theo phiếu)',
          'value': 'total_return',
          sortable: true,
          groupable: false
        },
        total_fail: {
          'text': 'Tổng hỏng(Theo phiếu)',
          'value': 'total_fail',
          sortable: true,
          groupable: false
        },
        total_fig: {
          'text': 'Tổng điều chỉnh(Theo phiếu)',
          'value': 'total_fig',
          sortable: true,
          groupable: false
        },
        col_calc_fake: {
          'text': 'SL còn để bán',
          'value': 'col_calc_fake',
          sortable: true,
          groupable: false
        },
        col_calc: {
          'text': 'Tồn kho ',
          'value': 'col_calc',
          sortable: true,
          groupable: false
        }
      },
      image_zoom: '',
      zoomfull: false,
      dialog: false,
      desserts: [],
      search: '',
      sortBy: 'col_calc_fake',
      draw: 0,
      sortDesc: false,
      filter_apply: {},
      menu_filter: '',
      menu_column: '',
      loading: true,
      searchTimeout: {},
      filters: {},
      options: {},
      selected: [],
      headers: []
    };
  },
  watch: {
    headers: function headers(newValue) {
      var savecookie = [];
      $.each(newValue, function (i, h) {
        savecookie.push(h.value);
      });
      localStorage[window.account_setting.account_id + 'user_header_cookie_report_inventory'] = JSON.stringify(savecookie);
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
  mounted: function mounted() {
    var _this3 = this;

    this.loadData().then(function (data) {
      _this3.desserts = data.items;
      _this3.totalDesserts = data.total;
    });
  },
  methods: {
    getTotal: function getTotal(it) {
      return (parseInt(it.total_input_success) || 0) + (parseInt(it.total_return_success) || 0) - (parseInt(it.total_output_success) || 0) - (parseInt(it.total_fail_success) || 0);
    },
    changezoom: function changezoom() {
      if (this.zoomfull == false) {
        this.zoomfull = true;
      } else {
        this.zoomfull = false;
      }
    },
    getDateString: function getDateString(date) {
      var day = ('0' + date.getDate()).slice(-2);
      var month = ('0' + (date.getMonth() + 1)).slice(-2);
      var year = date.getFullYear();
      return year + '-' + month + '-' + day;
    },
    viewImage: function viewImage(url) {
      this.image_zoom = url;
      this.dialog = true;
    },
    deleteItem: function deleteItem(item) {
      if (confirm('Xác nhận xoá')) {
        var id = item.id;
        var self = this;
        this.axios["delete"]('/admin/product/remove/' + id).then(function (response) {
          self.drawTable();
        });
      }
    },
    dbclickEvent: function dbclickEvent(event, _ref) {
      var item = _ref.item;

      if (!this.show_child) {
        this.editItem(item);
      }
    },
    validURL: function validURL(str) {
      var pattern = new RegExp('^(https?:\\/\\/)?' + // protocol
      '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
      '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
      '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
      '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
      '(\\#[-a-z\\d_]*)?$', 'i'); // fragment locator

      return !!pattern.test(str);
    },
    editItem: function editItem(item) {
      item = JSON.parse(JSON.stringify(item));
      item = this.revertDataAttribute(item);
      this.$refs.product_form.setData(item);
      this.$refs.product_form.show();
    },
    showFormEdit: function showFormEdit() {
      this.$refs.product_form.setData(JSON.parse(JSON.stringify(window.account_setting.default_data_product)));
      this.$refs.product_form.show();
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
      var filter_default = JSON.parse(JSON.stringify(window.account_setting.filter_default));
      this.filter_apply[filter_name] = filter_default[filter_name];
      this.filter_default[filter_name] = filter_default[filter_name];
      this.drawTable();
    },
    applyfilter: function applyfilter() {
      this.menu_filter = false;
      this.filter_apply = JSON.parse(JSON.stringify(this.filter_default));
      this.drawTable();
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
      if (this.show_child == true) {
        this.show_group_by = true;
        this.group_by = 'parent_sku';
      } else {
        this.show_group_by = false;
        this.group_by = null;
      }

      this.draw = this.draw + 1;
    },
    loadData: function loadData() {
      var _this4 = this;

      this.loading = true;
      var self = this;
      return new Promise(function (resolve, reject) {
        var _this4$options = _this4.options,
            sortBy = _this4$options.sortBy,
            sortDesc = _this4$options.sortDesc,
            page = _this4$options.page,
            itemsPerPage = _this4$options.itemsPerPage;
        var filter_apply = _this4.filter_apply;
        _this4.options['filter_apply'] = filter_apply;
        _this4.options['show_child'] = _this4.show_child;
        _this4.options['datefilter'] = _this4.datefilter;
        _this4.options['search'] = _this4.search;

        _this4.axios.post('/admin/report/inventory', _this4.options).then(function (response) {
          self.loading = false;
          var items = response.data.items;
          var total = response.data.total;
          self.convertDataAttribute(items);

          vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].each(items, function (item) {
            item.total_waiting = item.total_input - item.total_input_success;
          });

          resolve({
            items: items,
            total: total
          });
        })["catch"](function (error) {
          self.$toastr.w('Xảy ra lỗi');
        });

        ;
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
    Loading: vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default.a,
    'form-product': _product_list_FormProduct_vue__WEBPACK_IMPORTED_MODULE_2__["default"]
  },
  created: function created() {
    var self = this;
    var today = new Date();
    var svday = new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000);
    this.datefilter.start = this.getDateString(svday);
    this.datefilter.end = this.getDateString(today);
    this.filter_apply = JSON.parse(JSON.stringify(window.account_setting.filter_default));
    this.filter_default = JSON.parse(JSON.stringify(window.account_setting.filter_default));
    this.headers = JSON.parse(JSON.stringify(window.account_setting.product_header_default));
    this.headers = this.headers.concat(this.addition_header);
    var savecookie = localStorage[window.account_setting.account_id + 'user_header_cookie_report_inventory'];
    $('body').on('drawTable', function () {
      self.drawTable();
    });

    if (savecookie == null || savecookie == '[]' || savecookie == undefined) {
      savecookie = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].keys(this.addition_header_with_key);
      savecookie = JSON.stringify(savecookie);
    }

    if (savecookie != null && savecookie != '[]') {
      var header_with_key = JSON.parse(JSON.stringify(window.account_setting.product_header_default_with_key));
      header_with_key = _objectSpread(_objectSpread({}, header_with_key), this.addition_header_with_key);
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
          var h = header_with_key[v];
          h.groupable = false;
          header.push(h);
          save_cookie.push(header_with_key[v]['value']);
        }
      });
      this.headers = header;
      this.hide_column = hide_header;
      localStorage[window.account_setting.account_id + 'user_header_cookie_report_inventory'] = JSON.stringify(save_cookie);
    }
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/Inventory.vue?vue&type=template&id=5d327c6c&":
/*!********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/report/Inventory.vue?vue&type=template&id=5d327c6c& ***!
  \********************************************************************************************************************************************************************************************************************************************************************************/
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
  return _c("v-container", [
    _c(
      "div",
      { staticClass: "card card-primary" },
      [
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
              ? _c("v-img", {
                  attrs: { src: _vm.image_zoom },
                  on: {
                    dblclick: function($event) {
                      return _vm.changezoom()
                    }
                  }
                })
              : _vm._e()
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
                "show-group-by": _vm.show_group_by,
                "group-by": _vm.group_by,
                search: _vm.search,
                "sort-by": _vm.sortBy,
                "sort-desc": _vm.sortDesc,
                "server-items-length": _vm.totalDesserts,
                loading: _vm.loading,
                "fixed-header": "",
                height: "calc(100vh - 200px)",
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
                  key: "item.image",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      item.image
                        ? _c("v-img", {
                            attrs: {
                              src: item.image,
                              "max-width": "50",
                              "max-height": "50"
                            },
                            on: {
                              click: function($event) {
                                return _vm.viewImage(item.image)
                              }
                            }
                          })
                        : _vm._e(),
                      _vm._v(" "),
                      item.link_image
                        ? _c("v-img", {
                            attrs: {
                              src: item.link_image,
                              "max-width": "50",
                              "max-height": "50"
                            },
                            on: {
                              click: function($event) {
                                return _vm.viewImage(item.link_image)
                              }
                            }
                          })
                        : _vm._e()
                    ]
                  }
                },
                {
                  key: "item.link_source",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm.validURL(item.link_source)
                        ? _c(
                            "a",
                            {
                              attrs: {
                                href: item.link_source,
                                target: "_blank"
                              }
                            },
                            [_vm._v("Link")]
                          )
                        : _vm._e(),
                      _vm._v(" "),
                      !_vm.validURL(item.link_source)
                        ? _c("span", [_vm._v(_vm._s(item.link_source))])
                        : _vm._e()
                    ]
                  }
                },
                {
                  key: "item.base_price",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm._v(
                        "\n\t\t   \t\t\t\t " +
                          _vm._s(
                            item.base_price
                              ? item.base_price
                                  .toString()
                                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                              : ""
                          ) +
                          "\n\t\t  \t\t\t"
                      )
                    ]
                  }
                },
                {
                  key: "item.sale_price",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm._v(
                        "\n\t\t   \t\t\t\t " +
                          _vm._s(
                            item.sale_price
                              ? item.sale_price
                                  .toString()
                                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                              : ""
                          ) +
                          "\n\t\t  \t\t\t"
                      )
                    ]
                  }
                },
                {
                  key: "item.total_input",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm._v(
                        "\n\t\t   \t\t\t\t " +
                          _vm._s(item.total_input ? item.total_input : 0) +
                          " - " +
                          _vm._s(
                            item.total_input_success && item.total_input
                              ? item.total_input - item.total_input_success
                              : 0
                          ) +
                          "\n\t\t  \t\t\t"
                      )
                    ]
                  }
                },
                {
                  key: "item.total_output",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm._v(
                        _vm._s(
                          item.total_output_success
                            ? item.total_output_success
                            : 0
                        ) + "\n\t\t  \t\t\t"
                      )
                    ]
                  }
                },
                {
                  key: "item.total_return",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm._v(
                        " " +
                          _vm._s(
                            item.total_return_success
                              ? item.total_return_success
                              : 0
                          ) +
                          "\n\t\t  \t\t\t"
                      )
                    ]
                  }
                },
                {
                  key: "item.total_fail",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm._v(
                        _vm._s(
                          item.total_fail_success ? item.total_fail_success : 0
                        ) + "\n\t\t  \t\t\t"
                      )
                    ]
                  }
                },
                {
                  key: "item.total_fig",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm._v(
                        " " +
                          _vm._s(
                            item.total_fig_success ? item.total_fig_success : 0
                          ) +
                          "\n                    "
                      )
                    ]
                  }
                },
                {
                  key: "item.col_calc",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm._v(
                        " " +
                          _vm._s(item.col_calc ? item.col_calc : 0) +
                          "\n\t\t  \t\t\t"
                      )
                    ]
                  }
                },
                {
                  key: "item.col_calc_fake",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _vm._v(
                        " " +
                          _vm._s(item.col_calc_fake ? item.col_calc_fake : 0) +
                          "\n\t\t  \t\t\t"
                      )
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
                                "v-menu",
                                {
                                  attrs: {
                                    "close-on-content-click": false,
                                    "max-width": "800px",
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
                                                            dense: "",
                                                            "hide-details": "",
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
                                                          [
                                                            _c(
                                                              "v-col",
                                                              {
                                                                attrs: {
                                                                  cols: "6"
                                                                }
                                                              },
                                                              [
                                                                _c(
                                                                  "v-text-field",
                                                                  {
                                                                    attrs: {
                                                                      dense: "",
                                                                      "hide-details":
                                                                        "",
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
                                                              {
                                                                attrs: {
                                                                  cols: "6"
                                                                }
                                                              },
                                                              [
                                                                attribute_data.attribute_type ==
                                                                "number"
                                                                  ? _c(
                                                                      "v-text-field",
                                                                      {
                                                                        attrs: {
                                                                          dense:
                                                                            "",
                                                                          "hide-details":
                                                                            "",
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
                                                          [
                                                            _c(
                                                              "v-col",
                                                              {
                                                                attrs: {
                                                                  cols: "6"
                                                                }
                                                              },
                                                              [
                                                                _c(
                                                                  "v-text-field",
                                                                  {
                                                                    attrs: {
                                                                      dense: "",
                                                                      "hide-details":
                                                                        "",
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
                                                              {
                                                                attrs: {
                                                                  cols: "6"
                                                                }
                                                              },
                                                              [
                                                                attribute_data.attribute_type ==
                                                                "date"
                                                                  ? _c(
                                                                      "v-text-field",
                                                                      {
                                                                        attrs: {
                                                                          dense:
                                                                            "",
                                                                          "hide-details":
                                                                            "",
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
                                                            dense: "",
                                                            "hide-details": "",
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
                                                                    _vm._v(" "),
                                                                    index === 4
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
                                                        [
                                                          _c(
                                                            "draggable",
                                                            {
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
                                                        [
                                                          _c(
                                                            "draggable",
                                                            {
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
                            attrs: {
                              "hide-details": "",
                              label: "Sp có đơn ừ ngày",
                              type: "date"
                            },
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
                            attrs: {
                              "hide-details": "",
                              label: "Đến ngày",
                              type: "date"
                            },
                            model: {
                              value: _vm.datefilter.end,
                              callback: function($$v) {
                                _vm.$set(_vm.datefilter, "end", $$v)
                              },
                              expression: "datefilter.end"
                            }
                          }),
                          _vm._v(" "),
                          _c("v-spacer"),
                          _vm._v(" "),
                          _c("v-text-field", {
                            attrs: {
                              "append-icon": "mdi-magnify",
                              label: "Tìm kiếm nhanh(Mã sp,Tên sp)",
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
                        _vm._l(_vm.filter_apply, function(value, name) {
                          return _vm.showFilter(value, name)
                            ? _c(
                                "v-chip",
                                {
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
                            : _vm._e()
                        }),
                        1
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
  ])
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./resources/js/components/admin/report/Inventory.vue":
/*!************************************************************!*\
  !*** ./resources/js/components/admin/report/Inventory.vue ***!
  \************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Inventory_vue_vue_type_template_id_5d327c6c___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Inventory.vue?vue&type=template&id=5d327c6c& */ "./resources/js/components/admin/report/Inventory.vue?vue&type=template&id=5d327c6c&");
/* harmony import */ var _Inventory_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Inventory.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/report/Inventory.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VChip */ "./node_modules/vuetify/lib/components/VChip/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VImg */ "./node_modules/vuetify/lib/components/VImg/index.js");
/* harmony import */ var vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuetify/lib/components/VList */ "./node_modules/vuetify/lib/components/VList/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! vuetify/lib/components/VSubheader */ "./node_modules/vuetify/lib/components/VSubheader/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Inventory_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Inventory_vue_vue_type_template_id_5d327c6c___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Inventory_vue_vue_type_template_id_5d327c6c___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */






















_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_4__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCard"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardText"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardTitle"],VChip: vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__["VChip"],VCol: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VCol"],VContainer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VContainer"],VDataTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_8__["VDataTable"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_9__["VDialog"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_10__["VIcon"],VImg: vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_11__["VImg"],VList: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_12__["VList"],VListItem: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_12__["VListItem"],VListItemContent: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_12__["VListItemContent"],VListItemGroup: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_12__["VListItemGroup"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_13__["VMenu"],VRow: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VRow"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_14__["VSelect"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VSpacer"],VSubheader: vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_15__["VSubheader"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_16__["VTextField"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/report/Inventory.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/report/Inventory.vue?vue&type=script&lang=js&":
/*!*************************************************************************************!*\
  !*** ./resources/js/components/admin/report/Inventory.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Inventory_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Inventory.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/Inventory.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Inventory_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/report/Inventory.vue?vue&type=template&id=5d327c6c&":
/*!*******************************************************************************************!*\
  !*** ./resources/js/components/admin/report/Inventory.vue?vue&type=template&id=5d327c6c& ***!
  \*******************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Inventory_vue_vue_type_template_id_5d327c6c___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Inventory.vue?vue&type=template&id=5d327c6c& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/report/Inventory.vue?vue&type=template&id=5d327c6c&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Inventory_vue_vue_type_template_id_5d327c6c___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Inventory_vue_vue_type_template_id_5d327c6c___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);