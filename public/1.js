(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[1],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=script&lang=js&":
/*!***********************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue-loading-overlay/dist/vue-loading.css */ "./node_modules/vue-loading-overlay/dist/vue-loading.css");
/* harmony import */ var vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay_dist_vue_loading_css__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var vue_underscore__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue-underscore */ "./node_modules/vue-underscore/index.js");
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      order_history: [],
      data_district: [],
      district_select_item: {},
      data_ward: [],
      data_ward_all: [],
      allow_edit_order_code: true,
      isLoading: false,
      is_freeship: false,
      hidePrice: false,
      hideColumns: [],
      color_freeship: '',
      data_order: {},
      order_items: [],
      searchproduct: '',
      all_user: window.account_setting.all_user,
      order_status_options: window.account_setting.order_status_options,
      attributes: window.account_setting.order_attributes,
      attribute_default: window.account_setting.attribute_order_default,
      data_search: [],
      data_stock: {},
      conversion_header_detail: {},
      item_select: [],
      show_form: false,
      valid: true,
      show_conversion: false,
      order_conversion_item: {},
      rules: [function (v) {
        return !!v || 'Trường bắt buộc';
      }]
    };
  },
  computed: {
    items: function items() {
      var dt = [];

      vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].each(this.data_search, function (item) {
        if (item.type_product == 0) {
          item.parent_id = item.id;
          item.parent_sku = item.sku;
          item.sub_total = item.qty * item.sale_price;
          item.stock = 0;
          dt.push(item);
        } else {
          vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].each(item.child, function (child) {
            child.image = item.image;
            child.parent_id = item.id;
            child.parent_sku = item.sku;
            child.sub_total = child.qty * child.sale_price;
            item.stock = 0;
            dt.push(child);
          });
        }
      });

      return dt;
    }
  },
  watch: {
    district_select_item: function district_select_item(val) {
      if (val) {
        this.data_ward = vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].filter(this.data_ward_all, function (dt) {
          return dt._district_id == val.id;
        });
        this.data_order.district = val.select_value;
        this.data_order.province = val.province_name;
      } else {
        this.data_order.district = '';
        this.data_order.province = '';
        this.data_ward = [];
        this.data_order.ward = '';
      }
    },
    item_select: function item_select(val) {
      var self = this;
      var dts = JSON.parse(JSON.stringify(val));
      var old_data = {};
      this.data_stock = {};

      vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].each(JSON.parse(JSON.stringify(this.order_items)), function (item) {
        old_data[item.sku] = item;
      });

      this.order_items = [];

      vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].each(dts, function (it) {
        self.data_stock[it.sku] = 0;

        if (typeof old_data[it.sku] != 'undefined') {
          self.order_items.push(old_data[it.sku]);
        } else {
          var itm = {
            id: '',
            order_id: '',
            product_id: it.id,
            parent_id: it.parent_id,
            sku: it.sku,
            parent_sku: it.parent_sku,
            base_price: it.base_price,
            sale_price: it.sale_price,
            weight: it.weight,
            shipping_price: 0,
            discount_price: 0,
            final_price: 0,
            qty: 1,
            name: it.name,
            sub_total: 0
          };
          itm.sub_total = itm.qty * itm.sale_price;
          self.order_items.push(itm);
        }
      });

      this.caltotal();

      if (dts.length > 0) {
        this.axios.post('/admin/product/getstock', {
          data: this.data_stock
        }).then(function (response) {
          self.data_stock = response.data;
        });
      }
    },
    searchproduct: function searchproduct(val) {
      var self = this;
    }
  },
  components: {
    loading: vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default.a
  },
  methods: {
    caltotal: function caltotal() {
      vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].each(this.order_items, function (item) {
        item.sub_total = item.qty * item.sale_price;
      });

      this.updateTotal();
    },
    freeship: function freeship() {
      if (!this.is_freeship) {
        this.is_freeship = true;
        this.color_freeship = 'primary';
        this.data_order.order_discount = this.data_order.order_discount - (parseInt(this.data_order.order_shipping) || 0);
      } else {
        this.is_freeship = false;
        this.color_freeship = '';
        this.data_order.order_discount -= -(parseInt(this.data_order.order_shipping) || 0);
      }

      this.caltotal();
    },
    updateTotal: function updateTotal() {
      var self = this;
      var sub_total = 0;
      var order_grand_total = 0;

      vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].each(self.order_items, function (item) {
        sub_total += item.sub_total;
      });

      this.data_order.order_sub_total = sub_total;
      this.data_order.order_grand_total = this.data_order.order_shipping - -this.data_order.order_discount - -this.data_order.order_sub_total;
      this.data_order.base_price_total = vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].reduce(this.order_items, function (sum, item) {
        return sum + item.base_price * item.qty;
      }, 0);
    },
    formatPrice: function formatPrice(value) {
      return value ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : 0;
    },
    totalItem: function totalItem(item) {
      var total = item.qty * item.sale_price;
      total = total ? total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'đ' : 0;
      return total;
    },
    setOrderConversionData: function setOrderConversionData(item) {
      item = JSON.parse(JSON.stringify(item));
      this.order_conversion_item = item;
      this.data_order.customer_address = item.customer_address;
      this.data_order.customer_phone = item.customer_phone;
      this.data_order.customer_name = item.customer_name;
      this.show_conversion = true;
    },
    remove: function remove(item) {
      // const index = this.order_items.indexOf(item) // ko cần thiết
      // if (index >= 0) this.item_select.splice(index, 1)
      // remove item_select
      var sku = item.sku;

      var idx = vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].filter(this.item_select, function (it) {
        return it.sku == sku;
      });

      if (idx.length) {
        var index = this.item_select.indexOf(idx[0]); // ko cần thiết

        if (index >= 0) this.item_select.splice(index, 1);
      }
    },
    save: function save() {
      this.$refs.form.validate();
      var self = this;
      setTimeout(function () {
        if (self.valid == false) {
          return false;
        }

        self.isLoading = true;
        var data_order = JSON.parse(JSON.stringify(self.data_order));
        data_order.order_items = JSON.parse(JSON.stringify(self.order_items));
        data_order.order_conversion_item = self.order_conversion_item;
        self.axios.post('/admin/order/save', data_order).then(function (response) {
          if (response.data.error) {
            $.each(response.data.message, function (idx, message) {
              self.$toastr.w(message);
            });
          } else {
            self.$toastr.s(response.data.message);
            self.hide();
          }

          $('body').trigger('drawTable');
          self.isLoading = false;
        });
      }, 100);
    },
    setData: function setData(data) {
      this.allow_edit_order_code = true;

      if (!data) {
        this.item_select = [];
        this.is_freeship = false;
        this.color_freeship = '';
        this.data_order = JSON.parse(JSON.stringify(window.account_setting.default_data_order));
        this.district_select_item = {};
      } else {
        if (!data.order_item_data) {
          data.order_item_data = '[]';
        }

        var order_item_data = JSON.parse(data.order_item_data);

        if (data.id == null || data.id == '') {
          vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].each(order_item_data, function (item) {
            item.id = null;
          });
        }

        this.order_items = order_item_data;
        data.order_items = order_item_data;

        if (data.order_discount < 0) {
          this.is_freeship = true;
          this.color_freeship = 'success';
        } else {
          this.is_freeship = false;
          this.color_freeship = '';
        }

        this.data_order = data;

        var it_sl = vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].map(data.order_items, function (it) {
          return it.sku;
        });

        var self = this;

        var district_select_item = vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].filter(this.data_district, function (dst) {
          return dst.select_value.trim() == data.district.trim() && data.province.trim() == dst.province_name.trim();
        });

        if (district_select_item.length > 0) {
          this.district_select_item = district_select_item[0];
        } else {
          this.district_select_item = {};
        }

        this.item_select = vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].filter(this.items, function (item) {
          return it_sl.includes(item.sku);
        });
      }
    },
    show: function show() {
      this.show_form = true;
      this.hidePrice = false;
      this.hideColumns = [];
      this.loadinghistory();
    },
    loadinghistory: function loadinghistory() {
      this.order_history = [];
      var self = this;

      if (this.data_order['id']) {
        self.axios.post('/admin/order/history', {
          id: this.data_order.id
        }).then(function (response) {
          self.order_history = response.data;
        });
      }
    },
    hide: function hide() {
      this.show_form = false;
      this.show_conversion = false;
    },
    customFilter: function customFilter(item, queryText, itemText) {
      var text = this.removeAccents(itemText).toLowerCase();
      var searchText = this.removeAccents(queryText).toLowerCase();
      return text.indexOf(searchText) > -1;
    },
    removeAccents: function removeAccents(str) {
      var AccentsMap = ["aàảãáạăằẳẵắặâầẩẫấậ", "AÀẢÃÁẠĂẰẲẴẮẶÂẦẨẪẤẬ", "dđ", "DĐ", "eèẻẽéẹêềểễếệ", "EÈẺẼÉẸÊỀỂỄẾỆ", "iìỉĩíị", "IÌỈĨÍỊ", "oòỏõóọôồổỗốộơờởỡớợ", "OÒỎÕÓỌÔỒỔỖỐỘƠỜỞỠỚỢ", "uùủũúụưừửữứự", "UÙỦŨÚỤƯỪỬỮỨỰ", "yỳỷỹýỵ", "YỲỶỸÝỴ"];

      for (var i = 0; i < AccentsMap.length; i++) {
        var re = new RegExp('[' + AccentsMap[i].substr(1) + ']', 'g');
        var _char = AccentsMap[i][0];
        str = str.replace(re, _char);
      }

      return str;
    }
  },
  created: function created() {
    var self = this;

    if (this.data_search.length == 0) {
      var item_product = window.account_setting.all_product_data;
      item_product.forEach(function (item) {
        item.qty = 1;
        item.sub_total = item.qty * item.sale_price;
        item.child.forEach(function (child) {
          child.qty = 1;
          child.sub_total = child.qty * child.sale_price;
        });
        self.data_search.push(item);
      });
    }

    this.data_order = JSON.parse(JSON.stringify(window.account_setting.default_data_order));
    this.conversion_header_detail = window.account_setting.conversion_setting.conversion_detail_header;
    var self = this;
    var data_district = window.account_setting.datadistrict.data_district;

    vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].each(data_district, function (item, key) {
      item.description = item._prefix + ' ' + item._name + ' - ' + item.province_name;
      item.key_value = item.id;
      item.select_value = item._prefix + ' ' + item._name;
    });

    self.data_district = data_district;
    var data_ward_all = window.account_setting.datadistrict.data_ward;

    vue_underscore__WEBPACK_IMPORTED_MODULE_2__["_"].each(data_ward_all, function (item) {
      item.description = item._prefix + ' ' + item._name;
    });

    self.data_ward_all = data_ward_all;
  }
});

/***/ }),

/***/ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css&":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader??ref--5-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--5-2!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../../../../node_modules/css-loader/lib/css-base.js */ "./node_modules/css-loader/lib/css-base.js")(false);
// imports


// module
exports.push([module.i, "\n.ps[data-v-23bb75cb] {\n  height: calc(100vh - 160px)\n}\n.col-6[data-v-23bb75cb]{\n    padding: 0 12px;\n}\n.v-card__text[data-v-23bb75cb]{\n    padding: 2px 13px;\n}\n", ""]);

// exports


/***/ }),

/***/ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css&":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader!./node_modules/css-loader??ref--5-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--5-2!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css& ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


var content = __webpack_require__(/*! !../../../../../../node_modules/css-loader??ref--5-1!../../../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../node_modules/postcss-loader/src??ref--5-2!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css& */ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css&");

if(typeof content === 'string') content = [[module.i, content, '']];

var transform;
var insertInto;



var options = {"hmr":true}

options.transform = transform
options.insertInto = undefined;

var update = __webpack_require__(/*! ../../../../../../node_modules/style-loader/lib/addStyles.js */ "./node_modules/style-loader/lib/addStyles.js")(content, options);

if(content.locals) module.exports = content.locals;

if(false) {}

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=template&id=23bb75cb&scoped=true&":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=template&id=23bb75cb&scoped=true& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************/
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
    "div",
    [
      _c("loading", {
        attrs: { active: _vm.isLoading, "is-full-page": true },
        on: {
          "update:active": function($event) {
            _vm.isLoading = $event
          }
        }
      }),
      _vm._v(" "),
      _c(
        "v-dialog",
        {
          attrs: { fullscreen: "", "hide-overlay": "" },
          model: {
            value: _vm.show_form,
            callback: function($$v) {
              _vm.show_form = $$v
            },
            expression: "show_form"
          }
        },
        [
          _c(
            "v-card",
            [
              _c(
                "v-toolbar",
                { attrs: { dark: "", color: "primary" } },
                [
                  _c(
                    "v-btn",
                    {
                      attrs: { icon: "", dark: "" },
                      on: {
                        click: function($event) {
                          _vm.show_form = false
                        }
                      }
                    },
                    [_c("v-icon", [_vm._v("mdi-close")])],
                    1
                  ),
                  _vm._v(" "),
                  _c("v-toolbar-title", [_vm._v("Tạo/sửa đơn hàng")]),
                  _vm._v(" "),
                  _c("v-spacer"),
                  _vm._v(" "),
                  _c(
                    "v-toolbar-items",
                    [
                      _c(
                        "v-btn",
                        {
                          attrs: {
                            dark: "",
                            text: "",
                            disabled: !_vm.valid,
                            text: ""
                          },
                          on: { click: _vm.save }
                        },
                        [_vm._v("Lưu")]
                      )
                    ],
                    1
                  )
                ],
                1
              ),
              _vm._v(" "),
              _c(
                "v-card-text",
                [
                  _c(
                    "v-form",
                    {
                      ref: "form",
                      attrs: { "lazy-validation": "" },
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
                            { attrs: { cols: "7" } },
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
                                                    "input-value":
                                                      data.selected,
                                                    close: ""
                                                  },
                                                  on: {
                                                    click: data.select,
                                                    "click:close": function(
                                                      $event
                                                    ) {
                                                      return _vm.remove(
                                                        data.item
                                                      )
                                                    }
                                                  }
                                                },
                                                "v-chip",
                                                data.attrs,
                                                false
                                              ),
                                              [
                                                data.item.image
                                                  ? _c(
                                                      "v-avatar",
                                                      { attrs: { left: "" } },
                                                      [
                                                        _c("v-img", {
                                                          attrs: {
                                                            src: data.item.image
                                                          }
                                                        })
                                                      ],
                                                      1
                                                    )
                                                  : _vm._e(),
                                                _vm._v(
                                                  "\n                                          " +
                                                    _vm._s(data.item.sku) +
                                                    "\n                                        "
                                                )
                                              ],
                                              1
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
                                                    innerHTML: _vm._s(
                                                      data.item.sku
                                                    )
                                                  }
                                                }),
                                                _vm._v(" "),
                                                _c("v-list-item-subtitle", [
                                                  _vm._v(
                                                    _vm._s(
                                                      data.item.sale_price
                                                        ? data.item.sale_price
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
                                    attrs: { "fixed-header": "" },
                                    scopedSlots: _vm._u([
                                      {
                                        key: "default",
                                        fn: function() {
                                          return [
                                            _c("thead", [
                                              _c("tr", [
                                                _c(
                                                  "th",
                                                  {
                                                    staticClass:
                                                      "text-left font-weight-bold text-h6"
                                                  },
                                                  [_vm._v("STT")]
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "th",
                                                  {
                                                    directives: [
                                                      {
                                                        name: "show",
                                                        rawName: "v-show",
                                                        value: !_vm.hideColumns.includes(
                                                          "sku"
                                                        ),
                                                        expression:
                                                          "!hideColumns.includes('sku')"
                                                      }
                                                    ],
                                                    staticClass:
                                                      "text-left font-weight-bold text-h6",
                                                    on: {
                                                      dblclick: function() {
                                                        _vm.hideColumns.push(
                                                          "sku"
                                                        )
                                                      }
                                                    }
                                                  },
                                                  [_vm._v("Mã sản phẩm")]
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "th",
                                                  {
                                                    staticClass:
                                                      "text-left font-weight-bold text-h6"
                                                  },
                                                  [_vm._v("Tên sản phẩm")]
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "th",
                                                  {
                                                    staticClass:
                                                      "text-left font-weight-bold text-h6"
                                                  },
                                                  [_vm._v("Số lượng")]
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "th",
                                                  {
                                                    directives: [
                                                      {
                                                        name: "show",
                                                        rawName: "v-show",
                                                        value: !_vm.hideColumns.includes(
                                                          "qty"
                                                        ),
                                                        expression:
                                                          "!hideColumns.includes('qty')"
                                                      }
                                                    ],
                                                    staticClass:
                                                      "text-left font-weight-bold text-h6",
                                                    on: {
                                                      dblclick: function() {
                                                        _vm.hideColumns.push(
                                                          "qty"
                                                        )
                                                      }
                                                    }
                                                  },
                                                  [_vm._v("Có thể bán")]
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "th",
                                                  {
                                                    directives: [
                                                      {
                                                        name: "show",
                                                        rawName: "v-show",
                                                        value: !_vm.hidePrice,
                                                        expression: "!hidePrice"
                                                      }
                                                    ],
                                                    staticClass:
                                                      "text-left font-weight-bold text-h6",
                                                    on: {
                                                      dblclick: function() {
                                                        _vm.hidePrice = !_vm.hidePrice
                                                      }
                                                    }
                                                  },
                                                  [
                                                    _vm._v(
                                                      "Giá\n                                                    nhập"
                                                    )
                                                  ]
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "th",
                                                  {
                                                    staticClass:
                                                      "text-left font-weight-bold text-h6"
                                                  },
                                                  [_vm._v("Đơn giá")]
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "th",
                                                  {
                                                    staticClass:
                                                      "text-left font-weight-bold text-h6"
                                                  },
                                                  [_vm._v("Thành tiền")]
                                                ),
                                                _vm._v(" "),
                                                _c(
                                                  "th",
                                                  {
                                                    staticClass:
                                                      "text-left font-weight-bold text-h6"
                                                  },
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
                                                return _c(
                                                  "tr",
                                                  { key: item.sku },
                                                  [
                                                    _c("td", [
                                                      _vm._v(_vm._s(key + 1))
                                                    ]),
                                                    _vm._v(" "),
                                                    _c(
                                                      "td",
                                                      {
                                                        directives: [
                                                          {
                                                            name: "show",
                                                            rawName: "v-show",
                                                            value: !_vm.hideColumns.includes(
                                                              "sku"
                                                            ),
                                                            expression:
                                                              "!hideColumns.includes('sku')"
                                                          }
                                                        ]
                                                      },
                                                      [_vm._v(_vm._s(item.sku))]
                                                    ),
                                                    _vm._v(" "),
                                                    _c("td", [
                                                      _vm._v(_vm._s(item.name))
                                                    ]),
                                                    _vm._v(" "),
                                                    _c("td", [
                                                      _c("input", {
                                                        directives: [
                                                          {
                                                            name: "model",
                                                            rawName: "v-model",
                                                            value: item.qty,
                                                            expression:
                                                              "item.qty"
                                                          }
                                                        ],
                                                        attrs: {
                                                          type: "number"
                                                        },
                                                        domProps: {
                                                          value: item.qty
                                                        },
                                                        on: {
                                                          change: function(
                                                            $event
                                                          ) {
                                                            return _vm.caltotal()
                                                          },
                                                          input: function(
                                                            $event
                                                          ) {
                                                            if (
                                                              $event.target
                                                                .composing
                                                            ) {
                                                              return
                                                            }
                                                            _vm.$set(
                                                              item,
                                                              "qty",
                                                              $event.target
                                                                .value
                                                            )
                                                          }
                                                        }
                                                      })
                                                    ]),
                                                    _vm._v(" "),
                                                    _c(
                                                      "td",
                                                      {
                                                        directives: [
                                                          {
                                                            name: "show",
                                                            rawName: "v-show",
                                                            value: !_vm.hideColumns.includes(
                                                              "qty"
                                                            ),
                                                            expression:
                                                              "!hideColumns.includes('qty')"
                                                          }
                                                        ]
                                                      },
                                                      [
                                                        _vm._v(
                                                          _vm._s(
                                                            _vm.data_stock[
                                                              item.sku
                                                            ]
                                                          )
                                                        )
                                                      ]
                                                    ),
                                                    _vm._v(" "),
                                                    _c(
                                                      "td",
                                                      {
                                                        directives: [
                                                          {
                                                            name: "show",
                                                            rawName: "v-show",
                                                            value: !_vm.hidePrice,
                                                            expression:
                                                              "!hidePrice"
                                                          }
                                                        ]
                                                      },
                                                      [
                                                        _vm._v(
                                                          _vm._s(
                                                            item.base_price
                                                              .toString()
                                                              .replace(
                                                                /\B(?=(\d{3})+(?!\d))/g,
                                                                ","
                                                              ) + "đ"
                                                          )
                                                        )
                                                      ]
                                                    ),
                                                    _vm._v(" "),
                                                    _c("td", [
                                                      _c("input", {
                                                        directives: [
                                                          {
                                                            name: "model",
                                                            rawName: "v-model",
                                                            value:
                                                              item.sale_price,
                                                            expression:
                                                              "item.sale_price"
                                                          }
                                                        ],
                                                        attrs: {
                                                          type: "number"
                                                        },
                                                        domProps: {
                                                          value: item.sale_price
                                                        },
                                                        on: {
                                                          change: function(
                                                            $event
                                                          ) {
                                                            return _vm.caltotal()
                                                          },
                                                          input: function(
                                                            $event
                                                          ) {
                                                            if (
                                                              $event.target
                                                                .composing
                                                            ) {
                                                              return
                                                            }
                                                            _vm.$set(
                                                              item,
                                                              "sale_price",
                                                              $event.target
                                                                .value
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
                                                            attrs: {
                                                              small: ""
                                                            },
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
                                                  ]
                                                )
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
                              _c("v-divider"),
                              _vm._v(" "),
                              _c(
                                "v-row",
                                [
                                  _c(
                                    "v-col",
                                    { attrs: { cols: "7" } },
                                    [
                                      _vm.data_order["id"]
                                        ? _c(
                                            "v-row",
                                            [
                                              _c(
                                                "v-col",
                                                { attrs: { cols: "6" } },
                                                [
                                                  _c("v-text-field", {
                                                    attrs: {
                                                      outlined: "",
                                                      width: "50%",
                                                      label:
                                                        _vm.attribute_default
                                                          .order_code.label,
                                                      "append-icon":
                                                        "mdi-pencil",
                                                      readonly:
                                                        _vm.allow_edit_order_code,
                                                      dense: ""
                                                    },
                                                    on: {
                                                      "click:append": function(
                                                        $event
                                                      ) {
                                                        _vm.allow_edit_order_code = false
                                                      }
                                                    },
                                                    model: {
                                                      value:
                                                        _vm.data_order[
                                                          "order_code"
                                                        ],
                                                      callback: function($$v) {
                                                        _vm.$set(
                                                          _vm.data_order,
                                                          "order_code",
                                                          $$v
                                                        )
                                                      },
                                                      expression:
                                                        "data_order['order_code']"
                                                    }
                                                  })
                                                ],
                                                1
                                              )
                                            ],
                                            1
                                          )
                                        : _vm._e(),
                                      _vm._v(" "),
                                      _vm.show_conversion
                                        ? _c(
                                            "v-card",
                                            [
                                              _c(
                                                "v-card-title",
                                                {
                                                  staticClass:
                                                    "subheading font-weight-bold"
                                                },
                                                [_vm._v("Thông tin chuyển đổi")]
                                              ),
                                              _vm._v(" "),
                                              _c("v-divider"),
                                              _vm._v(" "),
                                              _c(
                                                "v-list",
                                                { attrs: { dense: "" } },
                                                _vm._l(
                                                  _vm.conversion_header_detail,
                                                  function(label, key) {
                                                    return _c(
                                                      "v-list-item",
                                                      { key: key },
                                                      [
                                                        _c(
                                                          "v-list-item-content",
                                                          [
                                                            _vm._v(
                                                              _vm._s(label) +
                                                                ":"
                                                            )
                                                          ]
                                                        ),
                                                        _vm._v(" "),
                                                        _c(
                                                          "v-list-item-content",
                                                          {
                                                            staticClass:
                                                              "align-end"
                                                          },
                                                          [
                                                            _vm._v(
                                                              _vm._s(
                                                                _vm
                                                                  .order_conversion_item[
                                                                  key.toLowerCase()
                                                                ]
                                                              )
                                                            )
                                                          ]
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
                                        : _vm._e(),
                                      _vm._v(" "),
                                      _vm.data_order["id"]
                                        ? _c(
                                            "v-card",
                                            [
                                              _c("v-virtual-scroll", {
                                                attrs: {
                                                  items: _vm.order_history,
                                                  "item-height": 50,
                                                  height: "300"
                                                },
                                                scopedSlots: _vm._u(
                                                  [
                                                    {
                                                      key: "default",
                                                      fn: function(ref) {
                                                        var item = ref.item
                                                        return [
                                                          _c(
                                                            "v-list-item",
                                                            [
                                                              _c(
                                                                "v-list-item-avatar",
                                                                [
                                                                  _vm._v(
                                                                    "\n                                                             " +
                                                                      _vm._s(
                                                                        item.user_name
                                                                      ) +
                                                                      "\n                                                        "
                                                                  )
                                                                ]
                                                              ),
                                                              _vm._v(" "),
                                                              _c(
                                                                "v-list-item-content",
                                                                [
                                                                  _c(
                                                                    "v-list-item-title",
                                                                    [
                                                                      _vm._v(
                                                                        _vm._s(
                                                                          item.description
                                                                        )
                                                                      )
                                                                    ]
                                                                  )
                                                                ],
                                                                1
                                                              ),
                                                              _vm._v(" "),
                                                              _c(
                                                                "v-list-item-action",
                                                                [
                                                                  _vm._v(
                                                                    "\n                                                            " +
                                                                      _vm._s(
                                                                        item.created_at
                                                                      ) +
                                                                      "\n                                                      "
                                                                  )
                                                                ]
                                                              )
                                                            ],
                                                            1
                                                          )
                                                        ]
                                                      }
                                                    }
                                                  ],
                                                  null,
                                                  false,
                                                  1479142346
                                                )
                                              })
                                            ],
                                            1
                                          )
                                        : _vm._e()
                                    ],
                                    1
                                  ),
                                  _vm._v(" "),
                                  _c(
                                    "v-col",
                                    { attrs: { cols: "5" } },
                                    [
                                      _c(
                                        "v-card-text",
                                        { staticClass: "mx-auto" },
                                        [
                                          _c(
                                            "v-list",
                                            [
                                              _c(
                                                "v-list-item",
                                                [
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass:
                                                        "font-weight-bold"
                                                    },
                                                    [
                                                      _vm._v(
                                                        " " +
                                                          _vm._s(
                                                            _vm
                                                              .attribute_default
                                                              .order_sub_total
                                                              .label
                                                          ) +
                                                          ":"
                                                      )
                                                    ]
                                                  ),
                                                  _vm._v(" "),
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass: "align-end"
                                                    },
                                                    [
                                                      _vm._v(
                                                        _vm._s(
                                                          _vm.formatPrice(
                                                            _vm.data_order
                                                              .order_sub_total
                                                          )
                                                        )
                                                      )
                                                    ]
                                                  )
                                                ],
                                                1
                                              ),
                                              _vm._v(" "),
                                              _c(
                                                "v-list-item",
                                                [
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass:
                                                        "font-weight-bold"
                                                    },
                                                    [
                                                      _vm._v(
                                                        _vm._s(
                                                          _vm.attribute_default
                                                            .order_shipping
                                                            .label
                                                        ) + ":"
                                                      )
                                                    ]
                                                  ),
                                                  _vm._v(" "),
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass: "align-end"
                                                    },
                                                    [
                                                      _c("input", {
                                                        directives: [
                                                          {
                                                            name: "model",
                                                            rawName: "v-model",
                                                            value:
                                                              _vm.data_order
                                                                .order_shipping,
                                                            expression:
                                                              "data_order.order_shipping"
                                                          }
                                                        ],
                                                        staticClass:
                                                          "form-control",
                                                        attrs: {
                                                          type: "number"
                                                        },
                                                        domProps: {
                                                          value:
                                                            _vm.data_order
                                                              .order_shipping
                                                        },
                                                        on: {
                                                          change:
                                                            _vm.updateTotal,
                                                          input: function(
                                                            $event
                                                          ) {
                                                            if (
                                                              $event.target
                                                                .composing
                                                            ) {
                                                              return
                                                            }
                                                            _vm.$set(
                                                              _vm.data_order,
                                                              "order_shipping",
                                                              $event.target
                                                                .value
                                                            )
                                                          }
                                                        }
                                                      }),
                                                      _c(
                                                        "v-btn",
                                                        {
                                                          attrs: {
                                                            color:
                                                              _vm.color_freeship,
                                                            dense: ""
                                                          },
                                                          on: {
                                                            click: function(
                                                              $event
                                                            ) {
                                                              return _vm.freeship()
                                                            }
                                                          }
                                                        },
                                                        [_vm._v("Freeship")]
                                                      )
                                                    ],
                                                    1
                                                  )
                                                ],
                                                1
                                              ),
                                              _vm._v(" "),
                                              _c(
                                                "v-list-item",
                                                [
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass:
                                                        "font-weight-bold"
                                                    },
                                                    [
                                                      _vm._v(
                                                        _vm._s(
                                                          _vm.attribute_default
                                                            .order_discount
                                                            .label
                                                        ) + ":"
                                                      )
                                                    ]
                                                  ),
                                                  _vm._v(" "),
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass: "align-end"
                                                    },
                                                    [
                                                      _c("input", {
                                                        directives: [
                                                          {
                                                            name: "model",
                                                            rawName: "v-model",
                                                            value:
                                                              _vm.data_order
                                                                .order_discount,
                                                            expression:
                                                              "data_order.order_discount"
                                                          }
                                                        ],
                                                        staticClass:
                                                          "form-control",
                                                        attrs: {
                                                          type: "number"
                                                        },
                                                        domProps: {
                                                          value:
                                                            _vm.data_order
                                                              .order_discount
                                                        },
                                                        on: {
                                                          change:
                                                            _vm.updateTotal,
                                                          input: function(
                                                            $event
                                                          ) {
                                                            if (
                                                              $event.target
                                                                .composing
                                                            ) {
                                                              return
                                                            }
                                                            _vm.$set(
                                                              _vm.data_order,
                                                              "order_discount",
                                                              $event.target
                                                                .value
                                                            )
                                                          }
                                                        }
                                                      })
                                                    ]
                                                  )
                                                ],
                                                1
                                              ),
                                              _vm._v(" "),
                                              _c(
                                                "v-list-item",
                                                [
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass:
                                                        "font-weight-bold"
                                                    },
                                                    [
                                                      _vm._v(
                                                        _vm._s(
                                                          _vm.attribute_default
                                                            .order_grand_total
                                                            .label
                                                        ) + ":"
                                                      )
                                                    ]
                                                  ),
                                                  _vm._v(" "),
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass: "align-end"
                                                    },
                                                    [
                                                      _vm._v(
                                                        _vm._s(
                                                          _vm.formatPrice(
                                                            _vm.data_order
                                                              .order_grand_total
                                                          )
                                                        )
                                                      )
                                                    ]
                                                  )
                                                ],
                                                1
                                              ),
                                              _vm._v(" "),
                                              _c(
                                                "v-list-item",
                                                [
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass:
                                                        "font-weight-bold"
                                                    },
                                                    [_vm._v("Giá nhập:")]
                                                  ),
                                                  _vm._v(" "),
                                                  _c(
                                                    "v-list-item-content",
                                                    {
                                                      staticClass: "align-end"
                                                    },
                                                    [
                                                      _vm._v(
                                                        _vm._s(
                                                          _vm.formatPrice(
                                                            _vm.data_order
                                                              .base_price_total
                                                          )
                                                        )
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
                            { attrs: { cols: "5" } },
                            [
                              _c(
                                "perfect-scrollbar",
                                [
                                  _c(
                                    "v-card-text",
                                    [
                                      _c("h4", [_vm._v("Thông tin đơn hàng")]),
                                      _vm._v(" "),
                                      _c("input", {
                                        directives: [
                                          {
                                            name: "model",
                                            rawName: "v-model",
                                            value: _vm.data_order.id,
                                            expression: "data_order.id"
                                          }
                                        ],
                                        attrs: { type: "hidden" },
                                        domProps: { value: _vm.data_order.id },
                                        on: {
                                          input: function($event) {
                                            if ($event.target.composing) {
                                              return
                                            }
                                            _vm.$set(
                                              _vm.data_order,
                                              "id",
                                              $event.target.value
                                            )
                                          }
                                        }
                                      }),
                                      _vm._v(" "),
                                      _c("v-select", {
                                        attrs: {
                                          outlined: "",
                                          items: _vm.order_status_options,
                                          rules: _vm.rules,
                                          dense: "",
                                          label:
                                            _vm.attribute_default.order_status
                                              .label,
                                          required: ""
                                        },
                                        model: {
                                          value: _vm.data_order["order_status"],
                                          callback: function($$v) {
                                            _vm.$set(
                                              _vm.data_order,
                                              "order_status",
                                              $$v
                                            )
                                          },
                                          expression:
                                            "data_order['order_status']"
                                        }
                                      }),
                                      _vm._v(" "),
                                      _c("v-autocomplete", {
                                        attrs: {
                                          outlined: "",
                                          items: _vm.all_user,
                                          dense: "",
                                          label:
                                            _vm.attribute_default.user_id.label
                                        },
                                        model: {
                                          value: _vm.data_order["user_id"],
                                          callback: function($$v) {
                                            _vm.$set(
                                              _vm.data_order,
                                              "user_id",
                                              $$v
                                            )
                                          },
                                          expression: "data_order['user_id']"
                                        }
                                      }),
                                      _vm._v(" "),
                                      _c("v-text-field", {
                                        attrs: {
                                          outlined: "",
                                          label:
                                            _vm.attribute_default.customer_name
                                              .label,
                                          required: "",
                                          rules: _vm.rules,
                                          dense: ""
                                        },
                                        model: {
                                          value:
                                            _vm.data_order["customer_name"],
                                          callback: function($$v) {
                                            _vm.$set(
                                              _vm.data_order,
                                              "customer_name",
                                              $$v
                                            )
                                          },
                                          expression:
                                            "data_order['customer_name']"
                                        }
                                      }),
                                      _vm._v(" "),
                                      _c("v-text-field", {
                                        attrs: {
                                          outlined: "",
                                          label:
                                            _vm.attribute_default.customer_phone
                                              .label,
                                          required: "",
                                          rules: _vm.rules,
                                          dense: ""
                                        },
                                        model: {
                                          value:
                                            _vm.data_order["customer_phone"],
                                          callback: function($$v) {
                                            _vm.$set(
                                              _vm.data_order,
                                              "customer_phone",
                                              $$v
                                            )
                                          },
                                          expression:
                                            "data_order['customer_phone']"
                                        }
                                      }),
                                      _vm._v(" "),
                                      _c("v-textarea", {
                                        attrs: {
                                          outlined: "",
                                          label:
                                            _vm.attribute_default
                                              .customer_address.label,
                                          required: "",
                                          rules: _vm.rules,
                                          dense: "",
                                          rows: "3"
                                        },
                                        model: {
                                          value:
                                            _vm.data_order["customer_address"],
                                          callback: function($$v) {
                                            _vm.$set(
                                              _vm.data_order,
                                              "customer_address",
                                              $$v
                                            )
                                          },
                                          expression:
                                            "data_order['customer_address']"
                                        }
                                      }),
                                      _vm._v(" "),
                                      _c(
                                        "v-row",
                                        [
                                          _c(
                                            "v-col",
                                            { attrs: { cols: "6" } },
                                            [
                                              _c("v-autocomplete", {
                                                attrs: {
                                                  outlined: "",
                                                  items: _vm.data_district,
                                                  "item-text": "description",
                                                  "item-value": "key_value",
                                                  label: "Quận huyện",
                                                  clearable: "",
                                                  dense: "",
                                                  filter: _vm.customFilter,
                                                  placeholder:
                                                    "Tìm kiếm quận/huyện",
                                                  "return-object": ""
                                                },
                                                model: {
                                                  value:
                                                    _vm.district_select_item,
                                                  callback: function($$v) {
                                                    _vm.district_select_item = $$v
                                                  },
                                                  expression:
                                                    "district_select_item"
                                                }
                                              })
                                            ],
                                            1
                                          ),
                                          _vm._v(" "),
                                          _c(
                                            "v-col",
                                            { attrs: { cols: "6" } },
                                            [
                                              _c("v-autocomplete", {
                                                attrs: {
                                                  items: _vm.data_ward,
                                                  outlined: "",
                                                  "item-text": "description",
                                                  "item-value": "description",
                                                  label: "Phường/Xã",
                                                  clearable: "",
                                                  dense: "",
                                                  filter: _vm.customFilter,
                                                  disabled:
                                                    _vm.data_order.district ==
                                                    "",
                                                  placeholder:
                                                    "Tìm kiếm phường/xã"
                                                },
                                                model: {
                                                  value: _vm.data_order.ward,
                                                  callback: function($$v) {
                                                    _vm.$set(
                                                      _vm.data_order,
                                                      "ward",
                                                      $$v
                                                    )
                                                  },
                                                  expression: "data_order.ward"
                                                }
                                              })
                                            ],
                                            1
                                          )
                                        ],
                                        1
                                      ),
                                      _vm._v(" "),
                                      _vm._l(_vm.attributes, function(
                                        attribute_data
                                      ) {
                                        return _c(
                                          "div",
                                          {
                                            key: attribute_data.attribute_code
                                          },
                                          [
                                            attribute_data.attribute_type ==
                                              "text" ||
                                            attribute_data.attribute_type ==
                                              "date"
                                              ? _c("v-text-field", {
                                                  attrs: {
                                                    outlined: "",
                                                    dense: "",
                                                    label:
                                                      attribute_data.attribute_label,
                                                    type:
                                                      attribute_data.attribute_type
                                                  },
                                                  model: {
                                                    value:
                                                      _vm.data_order[
                                                        attribute_data
                                                          .attribute_code
                                                      ],
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.data_order,
                                                        attribute_data.attribute_code,
                                                        $$v
                                                      )
                                                    },
                                                    expression:
                                                      "data_order[attribute_data.attribute_code]"
                                                  }
                                                })
                                              : _vm._e(),
                                            _vm._v(" "),
                                            attribute_data.attribute_type ==
                                            "link"
                                              ? _c("v-text-field", {
                                                  attrs: {
                                                    outlined: "",
                                                    dense: "",
                                                    label:
                                                      attribute_data.attribute_label
                                                  },
                                                  model: {
                                                    value:
                                                      _vm.data_order[
                                                        attribute_data
                                                          .attribute_code
                                                      ],
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.data_order,
                                                        attribute_data.attribute_code,
                                                        $$v
                                                      )
                                                    },
                                                    expression:
                                                      "data_order[attribute_data.attribute_code]"
                                                  }
                                                })
                                              : _vm._e(),
                                            _vm._v(" "),
                                            attribute_data.attribute_type ==
                                            "textarea"
                                              ? _c("v-textarea", {
                                                  attrs: {
                                                    outlined: "",
                                                    dense: "",
                                                    label:
                                                      attribute_data.attribute_label,
                                                    type:
                                                      attribute_data.attribute_type,
                                                    rows: "4"
                                                  },
                                                  model: {
                                                    value:
                                                      _vm.data_order[
                                                        attribute_data
                                                          .attribute_code
                                                      ],
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.data_order,
                                                        attribute_data.attribute_code,
                                                        $$v
                                                      )
                                                    },
                                                    expression:
                                                      "data_order[attribute_data.attribute_code]"
                                                  }
                                                })
                                              : _vm._e(),
                                            _vm._v(" "),
                                            attribute_data.attribute_type ==
                                            "boolean"
                                              ? _c("v-switch", {
                                                  attrs: {
                                                    outlined: "",
                                                    label:
                                                      attribute_data.attribute_label
                                                  },
                                                  model: {
                                                    value:
                                                      _vm.data_order[
                                                        attribute_data
                                                          .attribute_code
                                                      ],
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.data_order,
                                                        attribute_data.attribute_code,
                                                        $$v
                                                      )
                                                    },
                                                    expression:
                                                      "data_order[attribute_data.attribute_code]"
                                                  }
                                                })
                                              : _vm._e(),
                                            _vm._v(" "),
                                            attribute_data.attribute_type ==
                                              "select" ||
                                            attribute_data.attribute_type ==
                                              "multiselect"
                                              ? _c("v-autocomplete", {
                                                  attrs: {
                                                    outlined: "",
                                                    items:
                                                      attribute_data.options,
                                                    dense: "",
                                                    chips: "",
                                                    "small-chips": "",
                                                    label:
                                                      attribute_data.attribute_label,
                                                    multiple:
                                                      attribute_data.attribute_type ==
                                                      "multiselect"
                                                  },
                                                  model: {
                                                    value:
                                                      _vm.data_order[
                                                        attribute_data
                                                          .attribute_code
                                                      ],
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.data_order,
                                                        attribute_data.attribute_code,
                                                        $$v
                                                      )
                                                    },
                                                    expression:
                                                      "data_order[attribute_data.attribute_code]"
                                                  }
                                                })
                                              : _vm._e(),
                                            _vm._v(" "),
                                            attribute_data.attribute_type ==
                                            "image"
                                              ? _c("v-file-input", {
                                                  attrs: {
                                                    outlined: "",
                                                    label:
                                                      attribute_data.attribute_label
                                                  },
                                                  model: {
                                                    value:
                                                      _vm.data_order[
                                                        attribute_data
                                                          .attribute_code
                                                      ],
                                                    callback: function($$v) {
                                                      _vm.$set(
                                                        _vm.data_order,
                                                        attribute_data.attribute_code,
                                                        $$v
                                                      )
                                                    },
                                                    expression:
                                                      "data_order[attribute_data.attribute_code]"
                                                  }
                                                })
                                              : _vm._e()
                                          ],
                                          1
                                        )
                                      })
                                    ],
                                    2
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
      )
    ],
    1
  )
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./resources/js/components/admin/order/list/FormOrderNew.vue":
/*!*******************************************************************!*\
  !*** ./resources/js/components/admin/order/list/FormOrderNew.vue ***!
  \*******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _FormOrderNew_vue_vue_type_template_id_23bb75cb_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./FormOrderNew.vue?vue&type=template&id=23bb75cb&scoped=true& */ "./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=template&id=23bb75cb&scoped=true&");
/* harmony import */ var _FormOrderNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./FormOrderNew.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _FormOrderNew_vue_vue_type_style_index_0_id_23bb75cb_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css& */ "./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css&");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VAutocomplete */ "./node_modules/vuetify/lib/components/VAutocomplete/index.js");
/* harmony import */ var vuetify_lib_components_VAvatar__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VAvatar */ "./node_modules/vuetify/lib/components/VAvatar/index.js");
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VChip */ "./node_modules/vuetify/lib/components/VChip/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuetify/lib/components/VDivider */ "./node_modules/vuetify/lib/components/VDivider/index.js");
/* harmony import */ var vuetify_lib_components_VFileInput__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! vuetify/lib/components/VFileInput */ "./node_modules/vuetify/lib/components/VFileInput/index.js");
/* harmony import */ var vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! vuetify/lib/components/VForm */ "./node_modules/vuetify/lib/components/VForm/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! vuetify/lib/components/VImg */ "./node_modules/vuetify/lib/components/VImg/index.js");
/* harmony import */ var vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! vuetify/lib/components/VList */ "./node_modules/vuetify/lib/components/VList/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! vuetify/lib/components/VSwitch */ "./node_modules/vuetify/lib/components/VSwitch/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");
/* harmony import */ var vuetify_lib_components_VTextarea__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! vuetify/lib/components/VTextarea */ "./node_modules/vuetify/lib/components/VTextarea/index.js");
/* harmony import */ var vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! vuetify/lib/components/VToolbar */ "./node_modules/vuetify/lib/components/VToolbar/index.js");
/* harmony import */ var vuetify_lib_components_VVirtualScroll__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! vuetify/lib/components/VVirtualScroll */ "./node_modules/vuetify/lib/components/VVirtualScroll/index.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _FormOrderNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _FormOrderNew_vue_vue_type_template_id_23bb75cb_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _FormOrderNew_vue_vue_type_template_id_23bb75cb_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "23bb75cb",
  null
  
)

/* vuetify-loader */

































_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4___default()(component, {VAutocomplete: vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_5__["VAutocomplete"],VAvatar: vuetify_lib_components_VAvatar__WEBPACK_IMPORTED_MODULE_6__["VAvatar"],VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_7__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_8__["VCard"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_8__["VCardText"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_8__["VCardTitle"],VChip: vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_9__["VChip"],VCol: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__["VCol"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_11__["VDialog"],VDivider: vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_12__["VDivider"],VFileInput: vuetify_lib_components_VFileInput__WEBPACK_IMPORTED_MODULE_13__["VFileInput"],VForm: vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_14__["VForm"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_15__["VIcon"],VImg: vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_16__["VImg"],VList: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VList"],VListItem: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VListItem"],VListItemAction: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VListItemAction"],VListItemAvatar: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VListItemAvatar"],VListItemContent: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VListItemContent"],VListItemSubtitle: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VListItemSubtitle"],VListItemTitle: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_17__["VListItemTitle"],VRow: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__["VRow"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_18__["VSelect"],VSimpleTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_19__["VSimpleTable"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__["VSpacer"],VSwitch: vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_20__["VSwitch"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_21__["VTextField"],VTextarea: vuetify_lib_components_VTextarea__WEBPACK_IMPORTED_MODULE_22__["VTextarea"],VToolbar: vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_23__["VToolbar"],VToolbarItems: vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_23__["VToolbarItems"],VToolbarTitle: vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_23__["VToolbarTitle"],VVirtualScroll: vuetify_lib_components_VVirtualScroll__WEBPACK_IMPORTED_MODULE_24__["VVirtualScroll"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/order/list/FormOrderNew.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=script&lang=js&":
/*!********************************************************************************************!*\
  !*** ./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=script&lang=js& ***!
  \********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./FormOrderNew.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css&":
/*!****************************************************************************************************************************!*\
  !*** ./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css& ***!
  \****************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_style_index_0_id_23bb75cb_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/style-loader!../../../../../../node_modules/css-loader??ref--5-1!../../../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../node_modules/postcss-loader/src??ref--5-2!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css& */ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=style&index=0&id=23bb75cb&scoped=true&lang=css&");
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_style_index_0_id_23bb75cb_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_style_index_0_id_23bb75cb_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_style_index_0_id_23bb75cb_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_style_index_0_id_23bb75cb_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_style_index_0_id_23bb75cb_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ "./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=template&id=23bb75cb&scoped=true&":
/*!**************************************************************************************************************!*\
  !*** ./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=template&id=23bb75cb&scoped=true& ***!
  \**************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_template_id_23bb75cb_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./FormOrderNew.vue?vue&type=template&id=23bb75cb&scoped=true& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/FormOrderNew.vue?vue&type=template&id=23bb75cb&scoped=true&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_template_id_23bb75cb_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormOrderNew_vue_vue_type_template_id_23bb75cb_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);