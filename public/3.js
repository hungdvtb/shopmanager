(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[3],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/inventory/Form.vue?vue&type=script&lang=js&":
/*!**************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/inventory/Form.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_underscore__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-underscore */ "./node_modules/vue-underscore/index.js");
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      is_new: true,
      list_warehouse: window.account_setting.list_warehouse,
      data_district: [],
      stock_status_options: window.account_setting.stock_status_options,
      stock_status_options_key: window.account_setting.stock_status_options_key,
      district_select_item: {},
      data_ward: [],
      data_ward_all: [],
      prefix_name: {
        1: 'về',
        2: 'xuất',
        3: 'hoàn',
        4: 'hỏng',
        5: 'điều chỉnh',
        6: 'điều chỉnh',
        7: 'điều chỉnh'
      },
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
        text: 'Phiếu điều chỉnh tồn kho'
      }, {
        value: 6,
        text: 'Phiếu điều chỉnh có thể bán'
      }, {
        value: 7,
        text: 'Phiếu điều chỉnh tồn bán  '
      }],
      isLoading: false,
      order_items: [],
      searchproduct: '',
      data_search: [],
      item_select: [],
      edit_inventory_dialog: false,
      data_form_default: {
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
        order_ids: [],
        created_date: null
      },
      data_form: {
        id: null,
        warehouse: null,
        shipping_fee: 0,
        qty_total_success: 0,
        grand_total_success: 0,
        grand_total: 0,
        qty_total: 0,
        note: '',
        type: null,
        order_ids: [],
        status: 1,
        created_date: null
      },
      valid: true,
      rules: [function (v) {
        return !!v || 'Trường bắt buộc';
      }]
    };
  },
  computed: {
    items: function items() {
      var dt = [];

      vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(this.data_search, function (item) {
        if (item.type_product == 0) {
          item.parent_id = 0;
          item.parent_sku = item.sku;
          item.sub_total = item.qty * item.base_price;
          dt.push(item);
        } else {
          vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(item.child, function (child) {
            child.image = item.image;
            child.parent_id = item.id;
            child.parent_sku = item.sku;
            child.link_source = item.link_source;
            child.sub_total = child.qty * child.base_price;
            dt.push(child);
          });
        }
      });

      return dt;
    }
  },
  watch: {
    item_select: function item_select(val) {
      var self = this;
      var dts = JSON.parse(JSON.stringify(val));
      var old_data = {};

      vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(JSON.parse(JSON.stringify(this.order_items)), function (item) {
        old_data[item.sku] = item;
      });

      this.order_items = [];

      vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(dts, function (it) {
        if (typeof old_data[it.sku] != 'undefined') {
          self.order_items.push(old_data[it.sku]);
        } else {
          var itm = {
            id: '',
            purchase_id: '',
            sku: it.sku,
            parent_sku: it.parent_sku,
            price: it.base_price,
            qty: 1,
            qty_success: 0,
            name: it.name,
            sub_total: 0,
            shipping_fee: 0,
            status: 1
          };
          itm.item_note = typeof it.link_source != 'undefined' ? it.link_source : '';
          itm.sub_total = itm.qty * itm.price;
          self.order_items.push(itm);
        }
      });

      this.caltotal();
    },
    searchproduct: function searchproduct(val) {}
  },
  methods: {
    makeitemallcomplate: function makeitemallcomplate() {
      vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(this.order_items, function (item) {
        item.qty_success = parseInt(item.qty) || 0;
        item.status = 4;
      });

      this.data_form.status = 4;
    },
    caltotal: function caltotal() {
      vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(this.order_items, function (item) {
        item.sub_total = item.qty * item.price;
      });

      this.updateTotal();
    },
    updateTotal: function updateTotal() {
      var self = this;
      var sub_total = 0;
      var qty_total = 0;
      var qty_total_success = 0;
      var grand_total_success = 0;
      var shipping_fee_total = 0;

      vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(self.order_items, function (item) {
        if (item.status != 5) {
          sub_total -= -item.sub_total;
          qty_total -= -item.qty;
          qty_total_success -= -item.qty_success;
          grand_total_success -= -item.qty_success * item.price;
          shipping_fee_total -= -item.shipping_fee;
        }
      });

      this.data_form.grand_total = shipping_fee_total + parseInt(sub_total);
      this.data_form.qty_total = qty_total;
      this.data_form.qty_total_success = qty_total_success;
      this.data_form.grand_total_success = grand_total_success;
      this.data_form.shipping_fee = shipping_fee_total;
    },
    formatPrice: function formatPrice(value) {
      return value ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : 0;
    },
    totalItem: function totalItem(item) {
      var total = item.qty * item.price;
      total = total ? total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : 0;
      return total;
    },
    remove: function remove(item) {
      // const index = this.order_items.indexOf(item) // ko cần thiết
      // if (index >= 0) this.item_select.splice(index, 1)
      // remove item_select
      var sku = item.sku;

      var idx = vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].filter(this.item_select, function (it) {
        return it.sku == sku;
      });

      if (idx.length) {
        var index = this.item_select.indexOf(idx[0]); // ko cần thiết

        if (index >= 0) this.item_select.splice(index, 1);
      }
    },
    setIsNew: function setIsNew(status) {
      this.is_new = status;
    },
    save: function save() {
      this.$refs.form.validate();
      var self = this;
      setTimeout(function () {
        if (self.valid == false) {
          return false;
        }

        var data_order = JSON.parse(JSON.stringify(self.data_form));
        data_order.order_items = JSON.parse(JSON.stringify(self.order_items));
        self.axios.post('/admin/inventory/save', data_order).then(function (response) {
          if (response.data.error) {
            $.each(response.data.message, function (idx, message) {
              self.$toastr.w(message);
            });
          } else {
            self.$toastr.s(response.data.message);
            self.hide();
          }

          $('body').trigger('drawTable');
        });
      }, 100);
    },
    setData: function setData(data) {
      if (!data) {
        this.item_select = [];
        this.data_form = JSON.parse(JSON.stringify(this.data_form_default));
      } else {
        if (!data.data_item) {
          data.data_item = '[]';
        }

        var items = JSON.parse(data.data_item);

        vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].each(items, function (item) {
          item.status = parseInt(item.status);
        });

        this.order_items = items;
        data.order_items = items;
        data.qty_total_success = 0;
        data.grand_total_success = 0;
        this.data_form = data;

        var it_sl = vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].map(data.order_items, function (it) {
          return it.sku;
        });

        this.item_select = vue_underscore__WEBPACK_IMPORTED_MODULE_0__["_"].filter(this.items, function (item) {
          return it_sl.includes(item.sku);
        });
        this.updateTotal();
      }
    },
    show: function show() {
      this.edit_inventory_dialog = true;
    },
    hide: function hide() {
      this.edit_inventory_dialog = false;
    }
  },
  created: function created() {
    var self = this;

    if (this.data_search.length == 0) {
      // Lazily load input items
      var item_product = window.account_setting.all_product_data;
      item_product.forEach(function (item) {
        item.qty = 1;
        item.sub_total = item.qty * item.base_price;
        item.child.forEach(function (child) {
          child.qty = 1;
          child.sub_total = child.qty * child.base_price;
        });
        self.data_search.push(item);
      });
    }

    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!

    var yyyy = today.getFullYear();
    today = yyyy + '-' + mm + '-' + dd;
    this.data_form_default.created_date = today;
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/inventory/Form.vue?vue&type=template&id=75da01c2&":
/*!******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/inventory/Form.vue?vue&type=template&id=75da01c2& ***!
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
    "v-dialog",
    {
      attrs: { persistent: "", "max-width": "90%" },
      model: {
        value: _vm.edit_inventory_dialog,
        callback: function($$v) {
          _vm.edit_inventory_dialog = $$v
        },
        expression: "edit_inventory_dialog"
      }
    },
    [
      _c(
        "v-card",
        [
          _c("v-card-title", { staticClass: "headline" }, [
            _vm._v("Phiếu xuất/nhập hàng")
          ]),
          _vm._v(" "),
          _c("v-divider"),
          _vm._v(" "),
          _c(
            "v-card-text",
            [
              _c(
                "v-form",
                {
                  ref: "form",
                  model: {
                    value: _vm.valid,
                    callback: function($$v) {
                      _vm.valid = $$v
                    },
                    expression: "valid"
                  }
                },
                [
                  _c(
                    "v-row",
                    [
                      _c(
                        "v-col",
                        { attrs: { cols: "3" } },
                        [
                          _c("v-select", {
                            attrs: {
                              items: _vm.type_form,
                              outlined: "",
                              dense: "",
                              rules: _vm.rules,
                              label: "Loại phiếu"
                            },
                            model: {
                              value: _vm.data_form.type,
                              callback: function($$v) {
                                _vm.$set(_vm.data_form, "type", $$v)
                              },
                              expression: "data_form.type"
                            }
                          }),
                          _vm._v(" "),
                          _c("v-select", {
                            attrs: {
                              items: _vm.stock_status_options,
                              dark: "",
                              dense: "",
                              "background-color": _vm.data_form.status
                                ? _vm.stock_status_options_key[
                                    _vm.data_form.status
                                  ].color
                                : "#fff",
                              label: "Trạng thái",
                              outlined: ""
                            },
                            model: {
                              value: _vm.data_form.status,
                              callback: function($$v) {
                                _vm.$set(_vm.data_form, "status", $$v)
                              },
                              expression: "data_form.status"
                            }
                          }),
                          _vm._v(" "),
                          _c("v-select", {
                            attrs: {
                              items: _vm.list_warehouse,
                              "item-text": "name",
                              outlined: "",
                              "item-value": "name",
                              dense: "",
                              placeholder: "Kho hàng",
                              label: "Kho hàng"
                            },
                            model: {
                              value: _vm.data_form.warehouse,
                              callback: function($$v) {
                                _vm.$set(_vm.data_form, "warehouse", $$v)
                              },
                              expression: "data_form.warehouse"
                            }
                          }),
                          _vm._v(" "),
                          _c("v-text-field", {
                            attrs: {
                              type: "date",
                              dense: "",
                              outlined: "",
                              label: "Ngày tạo"
                            },
                            model: {
                              value: _vm.data_form.created_date,
                              callback: function($$v) {
                                _vm.$set(_vm.data_form, "created_date", $$v)
                              },
                              expression: "data_form.created_date"
                            }
                          }),
                          _vm._v(" "),
                          _c("v-textarea", {
                            attrs: {
                              label: "Ghi chú",
                              outlined: "",
                              placeholder: "Ghi chú",
                              dense: ""
                            },
                            model: {
                              value: _vm.data_form.note,
                              callback: function($$v) {
                                _vm.$set(_vm.data_form, "note", $$v)
                              },
                              expression: "data_form.note"
                            }
                          })
                        ],
                        1
                      ),
                      _vm._v(" "),
                      _c(
                        "v-col",
                        { attrs: { cols: "9" } },
                        [
                          _c(
                            "v-card-text",
                            { attrs: { color: "blue-grey darken-1" } },
                            [
                              _c("v-autocomplete", {
                                attrs: {
                                  items: _vm.items,
                                  loading: _vm.isLoading,
                                  "search-input": _vm.searchproduct,
                                  color: "primary",
                                  "hide-no-data": "",
                                  "hide-selected": "",
                                  "item-text": "sku",
                                  "item-value": "sku",
                                  label: "Chọn sản phẩm",
                                  placeholder: "chọn sản phẩm",
                                  "prepend-icon": "mdi-database-search",
                                  "return-object": "",
                                  multiple: ""
                                },
                                on: {
                                  "update:searchInput": function($event) {
                                    _vm.searchproduct = $event
                                  },
                                  "update:search-input": function($event) {
                                    _vm.searchproduct = $event
                                  },
                                  change: _vm.updateTotal
                                },
                                scopedSlots: _vm._u([
                                  {
                                    key: "selection",
                                    fn: function(data) {
                                      return [
                                        _c(
                                          "v-chip",
                                          _vm._b(
                                            {
                                              attrs: {
                                                "input-value": data.selected,
                                                close: ""
                                              },
                                              on: {
                                                click: data.select,
                                                "click:close": function(
                                                  $event
                                                ) {
                                                  return _vm.remove(data.item)
                                                }
                                              }
                                            },
                                            "v-chip",
                                            data.attrs,
                                            false
                                          ),
                                          [
                                            _vm._v(
                                              "\n                                          " +
                                                _vm._s(data.item.sku) +
                                                "\n                                        "
                                            )
                                          ]
                                        )
                                      ]
                                    }
                                  },
                                  {
                                    key: "item",
                                    fn: function(data) {
                                      return [
                                        _c(
                                          "v-list-item-content",
                                          [
                                            _c("v-list-item-title", {
                                              domProps: {
                                                innerHTML: _vm._s(data.item.sku)
                                              }
                                            }),
                                            _vm._v(" "),
                                            _c("v-list-item-subtitle", [
                                              _vm._v(
                                                _vm._s(
                                                  data.item.base_price
                                                    ? data.item.base_price
                                                        .toString()
                                                        .replace(
                                                          /\B(?=(\d{3})+(?!\d))/g,
                                                          ","
                                                        ) + "đ"
                                                    : ""
                                                )
                                              )
                                            ])
                                          ],
                                          1
                                        )
                                      ]
                                    }
                                  }
                                ]),
                                model: {
                                  value: _vm.item_select,
                                  callback: function($$v) {
                                    _vm.item_select = $$v
                                  },
                                  expression: "item_select"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-card-text",
                            [
                              _c("v-simple-table", {
                                attrs: { "fixed-header": "", height: "300px" },
                                scopedSlots: _vm._u([
                                  {
                                    key: "default",
                                    fn: function() {
                                      return [
                                        _c("thead", [
                                          _c("tr", [
                                            _c(
                                              "th",
                                              { staticClass: "text-left" },
                                              [_vm._v("STT")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              { staticClass: "text-left" },
                                              [_vm._v("Trạng thái")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              { staticClass: "text-left" },
                                              [_vm._v("Mã sản phẩm")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              { staticClass: "text-left" },
                                              [_vm._v("Tên sản phẩm")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              { staticClass: "text-left" },
                                              [_vm._v("Ghi chú")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              {
                                                staticClass: "text-left",
                                                staticStyle: { width: "100px" }
                                              },
                                              [_vm._v("Số lương")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              {
                                                staticClass: "text-left",
                                                staticStyle: { width: "100px" }
                                              },
                                              [
                                                _vm._v(
                                                  "Số lượng đã " +
                                                    _vm._s(
                                                      _vm.prefix_name[
                                                        _vm.data_form.type
                                                      ]
                                                    )
                                                )
                                              ]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              { staticClass: "text-left" },
                                              [_vm._v("Đơn giá")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              { staticClass: "text-left" },
                                              [_vm._v("Phí ship")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              { staticClass: "text-left" },
                                              [_vm._v("Thành tiền")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "th",
                                              { staticClass: "text-left" },
                                              [_vm._v("Xoá")]
                                            )
                                          ])
                                        ]),
                                        _vm._v(" "),
                                        _c(
                                          "tbody",
                                          _vm._l(_vm.order_items, function(
                                            item,
                                            key
                                          ) {
                                            return _c("tr", { key: item.sku }, [
                                              _c("td", [
                                                _vm._v(_vm._s(key + 1))
                                              ]),
                                              _vm._v(" "),
                                              _c(
                                                "td",
                                                [
                                                  _c("v-select", {
                                                    attrs: {
                                                      items:
                                                        _vm.stock_status_options,
                                                      dense: "",
                                                      "hide-details": "",
                                                      dark: "",
                                                      "background-color": item.status
                                                        ? _vm
                                                            .stock_status_options_key[
                                                            item.status
                                                          ].color
                                                        : "#fff",
                                                      outlined: ""
                                                    },
                                                    on: {
                                                      change: _vm.updateTotal
                                                    },
                                                    model: {
                                                      value: item.status,
                                                      callback: function($$v) {
                                                        _vm.$set(
                                                          item,
                                                          "status",
                                                          $$v
                                                        )
                                                      },
                                                      expression: "item.status"
                                                    }
                                                  })
                                                ],
                                                1
                                              ),
                                              _vm._v(" "),
                                              _c("td", [
                                                _vm._v(_vm._s(item.sku))
                                              ]),
                                              _vm._v(" "),
                                              _c("td", [
                                                _vm._v(_vm._s(item.name))
                                              ]),
                                              _vm._v(" "),
                                              _c(
                                                "td",
                                                [
                                                  _c(
                                                    "v-menu",
                                                    {
                                                      attrs: {
                                                        "min-width": "800px",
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
                                                              var attrs =
                                                                ref.attrs
                                                              return [
                                                                _c(
                                                                  "v-icon",
                                                                  _vm._g(
                                                                    _vm._b(
                                                                      {
                                                                        attrs: {
                                                                          dark:
                                                                            "",
                                                                          color:
                                                                            "primary"
                                                                        }
                                                                      },
                                                                      "v-icon",
                                                                      attrs,
                                                                      false
                                                                    ),
                                                                    on
                                                                  ),
                                                                  [
                                                                    _vm._v(
                                                                      "mdi-eye"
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
                                                        {
                                                          attrs: { light: "" }
                                                        },
                                                        [
                                                          _c("v-card-title", [
                                                            _vm._v("Ghi chú")
                                                          ]),
                                                          _vm._v(" "),
                                                          _c(
                                                            "v-card-text",
                                                            [
                                                              _c("v-textarea", {
                                                                attrs: {
                                                                  rows: "2",
                                                                  dense: ""
                                                                },
                                                                model: {
                                                                  value:
                                                                    item.item_note,
                                                                  callback: function(
                                                                    $$v
                                                                  ) {
                                                                    _vm.$set(
                                                                      item,
                                                                      "item_note",
                                                                      $$v
                                                                    )
                                                                  },
                                                                  expression:
                                                                    "item.item_note"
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
                                              ),
                                              _vm._v(" "),
                                              _c("td", [
                                                _c("input", {
                                                  directives: [
                                                    {
                                                      name: "model",
                                                      rawName: "v-model",
                                                      value: item.qty,
                                                      expression: "item.qty"
                                                    }
                                                  ],
                                                  attrs: { type: "number" },
                                                  domProps: { value: item.qty },
                                                  on: {
                                                    change: function($event) {
                                                      return _vm.caltotal()
                                                    },
                                                    input: function($event) {
                                                      if (
                                                        $event.target.composing
                                                      ) {
                                                        return
                                                      }
                                                      _vm.$set(
                                                        item,
                                                        "qty",
                                                        $event.target.value
                                                      )
                                                    }
                                                  }
                                                })
                                              ]),
                                              _vm._v(" "),
                                              _c("td", [
                                                _c("input", {
                                                  directives: [
                                                    {
                                                      name: "model",
                                                      rawName: "v-model",
                                                      value: item.qty_success,
                                                      expression:
                                                        "item.qty_success"
                                                    }
                                                  ],
                                                  attrs: { type: "number" },
                                                  domProps: {
                                                    value: item.qty_success
                                                  },
                                                  on: {
                                                    change: function($event) {
                                                      return _vm.caltotal()
                                                    },
                                                    input: function($event) {
                                                      if (
                                                        $event.target.composing
                                                      ) {
                                                        return
                                                      }
                                                      _vm.$set(
                                                        item,
                                                        "qty_success",
                                                        $event.target.value
                                                      )
                                                    }
                                                  }
                                                })
                                              ]),
                                              _vm._v(" "),
                                              _c("td", [
                                                _c("input", {
                                                  directives: [
                                                    {
                                                      name: "model",
                                                      rawName: "v-model",
                                                      value: item.price,
                                                      expression: "item.price"
                                                    }
                                                  ],
                                                  attrs: { type: "number" },
                                                  domProps: {
                                                    value: item.price
                                                  },
                                                  on: {
                                                    change: function($event) {
                                                      return _vm.caltotal()
                                                    },
                                                    input: function($event) {
                                                      if (
                                                        $event.target.composing
                                                      ) {
                                                        return
                                                      }
                                                      _vm.$set(
                                                        item,
                                                        "price",
                                                        $event.target.value
                                                      )
                                                    }
                                                  }
                                                })
                                              ]),
                                              _vm._v(" "),
                                              _c("td", [
                                                _c("input", {
                                                  directives: [
                                                    {
                                                      name: "model",
                                                      rawName: "v-model",
                                                      value: item.shipping_fee,
                                                      expression:
                                                        "item.shipping_fee"
                                                    }
                                                  ],
                                                  attrs: { type: "number" },
                                                  domProps: {
                                                    value: item.shipping_fee
                                                  },
                                                  on: {
                                                    change: function($event) {
                                                      return _vm.caltotal()
                                                    },
                                                    input: function($event) {
                                                      if (
                                                        $event.target.composing
                                                      ) {
                                                        return
                                                      }
                                                      _vm.$set(
                                                        item,
                                                        "shipping_fee",
                                                        $event.target.value
                                                      )
                                                    }
                                                  }
                                                })
                                              ]),
                                              _vm._v(" "),
                                              _c("td", [
                                                _vm._v(
                                                  _vm._s(
                                                    item.sub_total
                                                      .toString()
                                                      .replace(
                                                        /\B(?=(\d{3})+(?!\d))/g,
                                                        ","
                                                      ) + "đ"
                                                  )
                                                )
                                              ]),
                                              _vm._v(" "),
                                              _c(
                                                "td",
                                                [
                                                  _c(
                                                    "v-icon",
                                                    {
                                                      attrs: { small: "" },
                                                      on: {
                                                        click: function(
                                                          $event
                                                        ) {
                                                          return _vm.remove(
                                                            item
                                                          )
                                                        }
                                                      }
                                                    },
                                                    [
                                                      _vm._v(
                                                        "\n                                                    mdi-delete\n                                                "
                                                      )
                                                    ]
                                                  )
                                                ],
                                                1
                                              )
                                            ])
                                          }),
                                          0
                                        )
                                      ]
                                    },
                                    proxy: true
                                  }
                                ])
                              }),
                              _vm._v(" "),
                              _c("v-divider"),
                              _vm._v(" "),
                              _c("div", [
                                _vm._v(
                                  "\n                                    Tổng tiền: "
                                ),
                                _c("strong", [
                                  _vm._v(
                                    _vm._s(
                                      _vm.data_form.grand_total
                                        .toString()
                                        .replace(/\B(?=(\d{3})+(?!\d))/g, ",") +
                                        "đ"
                                    )
                                  )
                                ]),
                                _vm._v(
                                  "\n                                    Phí vận chuyển: "
                                ),
                                _c("strong", [
                                  _vm._v(
                                    _vm._s(
                                      _vm.data_form.shipping_fee
                                        .toString()
                                        .replace(/\B(?=(\d{3})+(?!\d))/g, ",") +
                                        "đ"
                                    )
                                  )
                                ]),
                                _vm._v(" Tổng số lượng: "),
                                _c("strong", [
                                  _vm._v(_vm._s(_vm.data_form.qty_total))
                                ]),
                                _vm._v(
                                  " Tổng " +
                                    _vm._s(
                                      _vm.prefix_name[_vm.data_form.type]
                                    ) +
                                    " thành công: "
                                ),
                                _c("strong", [
                                  _vm._v(
                                    _vm._s(_vm.data_form.qty_total_success)
                                  )
                                ]),
                                _vm._v(
                                  " Tổng tiền " +
                                    _vm._s(
                                      _vm.prefix_name[_vm.data_form.type]
                                    ) +
                                    " thành công: "
                                ),
                                _c("strong", [
                                  _vm._v(
                                    _vm._s(
                                      _vm.data_form.grand_total_success
                                        .toString()
                                        .replace(/\B(?=(\d{3})+(?!\d))/g, ",") +
                                        "đ"
                                    )
                                  )
                                ])
                              ])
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
          _c("v-divider"),
          _vm._v(" "),
          _c(
            "v-card-actions",
            [
              _c(
                "v-btn",
                {
                  attrs: { color: "primary darken-1", text: "" },
                  on: { click: _vm.makeitemallcomplate }
                },
                [_vm._v("Tất cả hoàn thành")]
              ),
              _vm._v(" "),
              _c("v-spacer"),
              _vm._v(" "),
              _c(
                "v-btn",
                {
                  attrs: { color: "primary darken-1", text: "" },
                  on: {
                    click: function($event) {
                      _vm.edit_inventory_dialog = false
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
                  on: { click: _vm.save }
                },
                [_vm._v("Lưu")]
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
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./resources/js/components/admin/inventory/Form.vue":
/*!**********************************************************!*\
  !*** ./resources/js/components/admin/inventory/Form.vue ***!
  \**********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Form_vue_vue_type_template_id_75da01c2___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Form.vue?vue&type=template&id=75da01c2& */ "./resources/js/components/admin/inventory/Form.vue?vue&type=template&id=75da01c2&");
/* harmony import */ var _Form_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Form.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/inventory/Form.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VAutocomplete */ "./node_modules/vuetify/lib/components/VAutocomplete/index.js");
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VChip */ "./node_modules/vuetify/lib/components/VChip/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VDivider */ "./node_modules/vuetify/lib/components/VDivider/index.js");
/* harmony import */ var vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VForm */ "./node_modules/vuetify/lib/components/VForm/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! vuetify/lib/components/VList */ "./node_modules/vuetify/lib/components/VList/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");
/* harmony import */ var vuetify_lib_components_VTextarea__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! vuetify/lib/components/VTextarea */ "./node_modules/vuetify/lib/components/VTextarea/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Form_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Form_vue_vue_type_template_id_75da01c2___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Form_vue_vue_type_template_id_75da01c2___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */























_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VAutocomplete: vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_4__["VAutocomplete"],VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCard"],VCardActions: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardActions"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardText"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardTitle"],VChip: vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_7__["VChip"],VCol: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VCol"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_9__["VDialog"],VDivider: vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_10__["VDivider"],VForm: vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_11__["VForm"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_12__["VIcon"],VListItemContent: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__["VListItemContent"],VListItemSubtitle: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__["VListItemSubtitle"],VListItemTitle: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__["VListItemTitle"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_14__["VMenu"],VRow: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VRow"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_15__["VSelect"],VSimpleTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_16__["VSimpleTable"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VSpacer"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_17__["VTextField"],VTextarea: vuetify_lib_components_VTextarea__WEBPACK_IMPORTED_MODULE_18__["VTextarea"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/inventory/Form.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/inventory/Form.vue?vue&type=script&lang=js&":
/*!***********************************************************************************!*\
  !*** ./resources/js/components/admin/inventory/Form.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Form_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Form.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/inventory/Form.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Form_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/inventory/Form.vue?vue&type=template&id=75da01c2&":
/*!*****************************************************************************************!*\
  !*** ./resources/js/components/admin/inventory/Form.vue?vue&type=template&id=75da01c2& ***!
  \*****************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Form_vue_vue_type_template_id_75da01c2___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Form.vue?vue&type=template&id=75da01c2& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/inventory/Form.vue?vue&type=template&id=75da01c2&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Form_vue_vue_type_template_id_75da01c2___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Form_vue_vue_type_template_id_75da01c2___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);