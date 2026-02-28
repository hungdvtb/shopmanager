(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[8],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/setting/Attribute.vue?vue&type=script&lang=js&":
/*!*****************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/setting/Attribute.vue?vue&type=script&lang=js& ***!
  \*****************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vuedraggable */ "./node_modules/vuedraggable/dist/vuedraggable.common.js");
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vuedraggable__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_1__);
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
      fullPage: true,
      type_list: 0,
      type_attribute: window.account_setting.type_attribute,
      totalDesserts: 0,
      valid: true,
      shipping_default: window.account_setting.shipping_default,
      order_status: window.account_setting.order_status,
      tabs: 0,
      base_attr: window.account_setting.base_attribute.product,
      hide_column: [],
      disable_attributes: [],
      enable_attributes: [],
      image_zoom: '',
      form_attribute: false,
      data_form: {
        attribute_code: '',
        attribute_type: '',
        attribute_label: '',
        id: null,
        object_type: 'product',
        show_on_filter: true,
        show_on_list: true,
        remove_opt: [],
        options: [{
          value: '',
          id: ''
        }]
      },
      data_form_default: {
        attribute_code: '',
        attribute_type: '',
        attribute_label: '',
        id: null,
        remove_opt: [],
        object_type: 'order',
        show_on_filter: true,
        show_on_list: true,
        options: [{
          value: '',
          id: ''
        }]
      },
      zoomfull: false,
      dialog: false,
      desserts: [],
      search: null,
      sortBy: 'id',
      draw: 0,
      sortDesc: true,
      loading: true,
      searchTimeout: {},
      filters: {},
      options: {},
      selected: [],
      headers: [{
        'text': 'ID',
        'value': 'id',
        'width': 50
      }, {
        'text': 'Tên',
        'value': 'attribute_label'
      }, {
        'text': 'Mã',
        'value': 'attribute_code'
      }, {
        'text': 'Kiểu',
        'value': 'attribute_type'
      }, {
        'text': 'Sắp xếp',
        'value': 'order'
      }, {
        'text': 'Trạng thái',
        'value': 'enable'
      }]
    };
  },
  computed: {
    useOption: function useOption() {
      return this.attribute_type == 'select' || this.attribute_type == 'multiselect';
    }
  },
  watch: {
    type_list: {
      handler: function handler() {
        var _this = this;

        this.base_attr = this.type_list == 0 ? window.account_setting.base_attribute.product : window.account_setting.base_attribute.order;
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
    saveShippingDefault: function saveShippingDefault() {
      this.axios.post('/admin/setting/savesetting', {
        data: this.shipping_default,
        type: 'shipping_default'
      }).then(function (response) {});
    },
    addstatus: function addstatus() {
      var self = this;
      var biggest_value = self.order_status.length ? Math.max.apply(Math, self.order_status.map(function (o) {
        return o.value;
      })) : 1;
      var value = biggest_value ? ++biggest_value : 1;
      this.order_status.push({
        value: value,
        label: '',
        is_new: true,
        enable: 1,
        color: '#f00'
      });
    },
    removestatus: function removestatus(idx) {
      this.order_status.splice(idx, 1);
    },
    savestatus: function savestatus() {
      var self = this;
      var data_post = this.order_status;
      this.axios.post('/admin/objectattribute/saveorderstatus', {
        data: data_post
      }).then(function (response) {
        self.order_status = response.data;
        self.$toastr.s('Lưu thành công');
      });
    },
    savebaseattribute: function savebaseattribute() {
      var self = this;
      this.isLoading = true;
      var type = this.type_list == 0 ? 'product' : 'order';
      this.axios.post('/admin/objectattribute/savebaseattribute', {
        data: self.base_attr,
        type: type
      }).then(function (response) {
        self.$toastr.s('Lưu thành công');
        self.isLoading = false;
      });
    },
    createAttribute: function createAttribute() {
      var data_form = JSON.parse(JSON.stringify(this.data_form_default));
      data_form.object_type = this.type_list == 0 ? 'product' : 'order';
      this.data_form = data_form;
      this.form_attribute = true;
    },
    dbclickEvent: function dbclickEvent(event, _ref) {
      var item = _ref.item;
      this.editAttribute(item);
    },
    editAttribute: function editAttribute(data) {
      var self = this;
      self.isLoading = true;
      var attribute_id = data.id;
      this.axios.post('/admin/objectattribute/getdata', {
        'attribute_id': attribute_id
      }).then(function (response) {
        var attribute_detail = response.data;
        attribute_detail.remove_opt = [];
        self.data_form = attribute_detail;
        self.isLoading = false;
        self.form_attribute = true;
      })["catch"](function (error) {
        self.isLoading = false;
        self.$toastr.w('Có lỗi kiểm tra lại');
      });
    },
    drawTable: function drawTable() {
      this.draw = this.draw + 1;
    },
    removeAt: function removeAt(idx, items) {
      if (items[idx].id != '') {
        this.data_form.remove_opt.push(items[idx].id);
      }

      items.splice(idx, 1);
    },
    addItem: function addItem(items) {
      items.push({
        value: '',
        id: ''
      });
    },
    saveOrderAttribute: function saveOrderAttribute() {
      var self = this;
      this.isLoading = true;
      var type = this.type_list == 0 ? 'product' : 'order';
      this.axios.post('/admin/objectattribute/saveattributeorder', {
        'object_type': type,
        'disable_attributes': self.disable_attributes,
        'enable_attributes': this.enable_attributes
      }).then(function (response) {
        self.drawTable();
      })["catch"](function (error) {});
    },
    saveData: function saveData() {
      var self = this;
      var data_post = this.data_form;
      this.isLoading = true;
      this.axios.post('/admin/objectattribute/save', data_post).then(function (response) {
        if (response.data.error) {
          $.each(response.data.message, function (idx, message) {
            self.$toastr.w(message);
          });
        } else {
          self.$toastr.s(response.data.message);
          self.drawTable();
          self.form_attribute = false;
        }

        self.isLoading = false;
      });
    },
    loadData: function loadData() {
      var _this4 = this;

      this.loading = true;
      var self = this;
      self.isLoading = true;
      return new Promise(function (resolve, reject) {
        var _this4$options = _this4.options,
            sortBy = _this4$options.sortBy,
            sortDesc = _this4$options.sortDesc,
            page = _this4$options.page,
            itemsPerPage = _this4$options.itemsPerPage;
        _this4.options['search'] = _this4.search;
        _this4.options['type'] = _this4.type_list == 0 ? 'product' : 'order';

        _this4.axios.post('/admin/objectattribute/list', _this4.options).then(function (response) {
          self.loading = false;
          self.isLoading = false;
          var data = response.data;
          var items = response.data.items;
          var total = response.data.total;
          self.enable_attributes = data.enable_attributes;
          self.disable_attributes = data.disable_attributes;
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
  created: function created() {}
});

/***/ }),

/***/ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/setting/Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css&":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader??ref--5-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--5-2!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/setting/Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../../../node_modules/css-loader/lib/css-base.js */ "./node_modules/css-loader/lib/css-base.js")(false);
// imports


// module
exports.push([module.i, "\n.col-xl[data-v-7d1f4bc2], .col-xl-auto[data-v-7d1f4bc2], .col-xl-12[data-v-7d1f4bc2], .col-xl-11[data-v-7d1f4bc2], .col-xl-10[data-v-7d1f4bc2], .col-xl-9[data-v-7d1f4bc2], .col-xl-8[data-v-7d1f4bc2], .col-xl-7[data-v-7d1f4bc2], .col-xl-6[data-v-7d1f4bc2], .col-xl-5[data-v-7d1f4bc2], .col-xl-4[data-v-7d1f4bc2], .col-xl-3[data-v-7d1f4bc2], .col-xl-2[data-v-7d1f4bc2], .col-xl-1[data-v-7d1f4bc2], .col-lg[data-v-7d1f4bc2], .col-lg-auto[data-v-7d1f4bc2], .col-lg-12[data-v-7d1f4bc2], .col-lg-11[data-v-7d1f4bc2], .col-lg-10[data-v-7d1f4bc2], .col-lg-9[data-v-7d1f4bc2], .col-lg-8[data-v-7d1f4bc2], .col-lg-7[data-v-7d1f4bc2], .col-lg-6[data-v-7d1f4bc2], .col-lg-5[data-v-7d1f4bc2], .col-lg-4[data-v-7d1f4bc2], .col-lg-3[data-v-7d1f4bc2], .col-lg-2[data-v-7d1f4bc2], .col-lg-1[data-v-7d1f4bc2], .col-md[data-v-7d1f4bc2], .col-md-auto[data-v-7d1f4bc2], .col-md-12[data-v-7d1f4bc2], .col-md-11[data-v-7d1f4bc2], .col-md-10[data-v-7d1f4bc2], .col-md-9[data-v-7d1f4bc2], .col-md-8[data-v-7d1f4bc2], .col-md-7[data-v-7d1f4bc2], .col-md-6[data-v-7d1f4bc2], .col-md-5[data-v-7d1f4bc2], .col-md-4[data-v-7d1f4bc2], .col-md-3[data-v-7d1f4bc2], .col-md-2[data-v-7d1f4bc2], .col-md-1[data-v-7d1f4bc2], .col-sm[data-v-7d1f4bc2], .col-sm-auto[data-v-7d1f4bc2], .col-sm-12[data-v-7d1f4bc2], .col-sm-11[data-v-7d1f4bc2], .col-sm-10[data-v-7d1f4bc2], .col-sm-9[data-v-7d1f4bc2], .col-sm-8[data-v-7d1f4bc2], .col-sm-7[data-v-7d1f4bc2], .col-sm-6[data-v-7d1f4bc2], .col-sm-5[data-v-7d1f4bc2], .col-sm-4[data-v-7d1f4bc2], .col-sm-3[data-v-7d1f4bc2], .col-sm-2[data-v-7d1f4bc2], .col-sm-1[data-v-7d1f4bc2], .col[data-v-7d1f4bc2], .col-auto[data-v-7d1f4bc2], .col-12[data-v-7d1f4bc2], .col-11[data-v-7d1f4bc2], .col-10[data-v-7d1f4bc2], .col-9[data-v-7d1f4bc2], .col-8[data-v-7d1f4bc2], .col-7[data-v-7d1f4bc2], .col-6[data-v-7d1f4bc2], .col-5[data-v-7d1f4bc2], .col-4[data-v-7d1f4bc2], .col-3[data-v-7d1f4bc2], .col-2[data-v-7d1f4bc2], .col-1[data-v-7d1f4bc2]{\n\tpadding: 0 12px;\n}\n.v-input--selection-controls[data-v-7d1f4bc2]{\n \t\tmargin-top: 0;\n}\n ", ""]);

// exports


/***/ }),

/***/ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/setting/Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css&":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader!./node_modules/css-loader??ref--5-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--5-2!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/setting/Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


var content = __webpack_require__(/*! !../../../../../node_modules/css-loader??ref--5-1!../../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../../node_modules/postcss-loader/src??ref--5-2!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css& */ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/setting/Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css&");

if(typeof content === 'string') content = [[module.i, content, '']];

var transform;
var insertInto;



var options = {"hmr":true}

options.transform = transform
options.insertInto = undefined;

var update = __webpack_require__(/*! ../../../../../node_modules/style-loader/lib/addStyles.js */ "./node_modules/style-loader/lib/addStyles.js")(content, options);

if(content.locals) module.exports = content.locals;

if(false) {}

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/setting/Attribute.vue?vue&type=template&id=7d1f4bc2&scoped=true&":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/setting/Attribute.vue?vue&type=template&id=7d1f4bc2&scoped=true& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************/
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
      _c(
        "v-dialog",
        {
          attrs: { "max-width": "700" },
          model: {
            value: _vm.form_attribute,
            callback: function($$v) {
              _vm.form_attribute = $$v
            },
            expression: "form_attribute"
          }
        },
        [
          _c(
            "v-card",
            [
              _c("v-card-title", { staticClass: "headline" }, [
                _vm._v(
                  _vm._s(_vm.data_form.id ? "Sửa" : "Tạo mới") +
                    " thuộc tính " +
                    _vm._s(_vm.type_list == "0" ? "sản phẩm" : "đơn hàng")
                )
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
                      _c("v-text-field", {
                        attrs: {
                          outlined: "",
                          label: "Tên thuộc tính",
                          required: "",
                          dense: ""
                        },
                        model: {
                          value: _vm.data_form.attribute_label,
                          callback: function($$v) {
                            _vm.$set(_vm.data_form, "attribute_label", $$v)
                          },
                          expression: "data_form.attribute_label"
                        }
                      }),
                      _vm._v(" "),
                      _c("v-text-field", {
                        attrs: {
                          outlined: "",
                          label: "Mã thuộc tính",
                          disabled: _vm.data_form.id != null,
                          required: "",
                          dense: ""
                        },
                        model: {
                          value: _vm.data_form.attribute_code,
                          callback: function($$v) {
                            _vm.$set(_vm.data_form, "attribute_code", $$v)
                          },
                          expression: "data_form.attribute_code"
                        }
                      }),
                      _vm._v(" "),
                      _c("v-checkbox", {
                        attrs: { dense: "", label: "Hiển thị lọc" },
                        model: {
                          value: _vm.data_form.show_on_filter,
                          callback: function($$v) {
                            _vm.$set(_vm.data_form, "show_on_filter", $$v)
                          },
                          expression: "data_form.show_on_filter"
                        }
                      }),
                      _vm._v(" "),
                      _c("v-checkbox", {
                        attrs: { dense: "", label: "Hiển thị danh sách" },
                        model: {
                          value: _vm.data_form.show_on_list,
                          callback: function($$v) {
                            _vm.$set(_vm.data_form, "show_on_list", $$v)
                          },
                          expression: "data_form.show_on_list"
                        }
                      }),
                      _vm._v(" "),
                      _c("v-select", {
                        attrs: {
                          disabled: _vm.data_form.id != null,
                          outlined: "",
                          items: _vm.type_attribute,
                          dense: "",
                          required: "",
                          label: "Kiểu thuộc tính"
                        },
                        model: {
                          value: _vm.data_form.attribute_type,
                          callback: function($$v) {
                            _vm.$set(_vm.data_form, "attribute_type", $$v)
                          },
                          expression: "data_form.attribute_type"
                        }
                      }),
                      _vm._v(" "),
                      _c(
                        "v-card",
                        [
                          _c(
                            "v-list",
                            {
                              directives: [
                                {
                                  name: "show",
                                  rawName: "v-show",
                                  value:
                                    _vm.data_form.attribute_type == "select" ||
                                    _vm.data_form.attribute_type ==
                                      "multiselect",
                                  expression:
                                    "data_form.attribute_type == 'select' || data_form.attribute_type == 'multiselect'"
                                }
                              ]
                            },
                            [
                              _c("v-subheader", [
                                _vm._v("Thuộc tính lựa chọn")
                              ]),
                              _vm._v(" "),
                              _c(
                                "draggable",
                                {
                                  attrs: {
                                    list: _vm.data_form.options,
                                    handle: ".handle"
                                  }
                                },
                                _vm._l(_vm.data_form.options, function(
                                  item,
                                  i
                                ) {
                                  return _c(
                                    "v-list-item",
                                    { key: i },
                                    [
                                      _c(
                                        "v-list-item-content",
                                        [
                                          _c("v-text-field", {
                                            attrs: {
                                              outlined: "",
                                              dense: "",
                                              "hide-details": ""
                                            },
                                            scopedSlots: _vm._u(
                                              [
                                                {
                                                  key: "prepend",
                                                  fn: function() {
                                                    return [
                                                      _c(
                                                        "v-tooltip",
                                                        {
                                                          attrs: { bottom: "" },
                                                          scopedSlots: _vm._u(
                                                            [
                                                              {
                                                                key:
                                                                  "activator",
                                                                fn: function(
                                                                  ref
                                                                ) {
                                                                  var on =
                                                                    ref.on
                                                                  return [
                                                                    _c(
                                                                      "v-icon",
                                                                      _vm._g(
                                                                        {
                                                                          staticClass:
                                                                            "handle"
                                                                        },
                                                                        on
                                                                      ),
                                                                      [
                                                                        _vm._v(
                                                                          "mdi-dots-vertical"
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
                                                          _vm._v(
                                                            "\n\t\t\t\t\t\t\t\t\t\t                Sắp xếp\n\t\t\t\t\t\t\t\t\t\t              "
                                                          )
                                                        ]
                                                      )
                                                    ]
                                                  },
                                                  proxy: true
                                                },
                                                {
                                                  key: "append-outer",
                                                  fn: function() {
                                                    return [
                                                      _c(
                                                        "v-tooltip",
                                                        {
                                                          attrs: { bottom: "" },
                                                          scopedSlots: _vm._u(
                                                            [
                                                              {
                                                                key:
                                                                  "activator",
                                                                fn: function(
                                                                  ref
                                                                ) {
                                                                  var on =
                                                                    ref.on
                                                                  return [
                                                                    _c(
                                                                      "v-icon",
                                                                      {
                                                                        on: {
                                                                          click: function(
                                                                            $event
                                                                          ) {
                                                                            return _vm.removeAt(
                                                                              i,
                                                                              _vm
                                                                                .data_form
                                                                                .options
                                                                            )
                                                                          }
                                                                        }
                                                                      },
                                                                      [
                                                                        _vm._v(
                                                                          "mdi-close"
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
                                                          _vm._v(
                                                            "\n\t\t\t\t\t\t\t\t\t\t                Xoá\n\t\t\t\t\t\t\t\t\t\t              "
                                                          )
                                                        ]
                                                      )
                                                    ]
                                                  },
                                                  proxy: true
                                                }
                                              ],
                                              null,
                                              true
                                            ),
                                            model: {
                                              value: item.value,
                                              callback: function($$v) {
                                                _vm.$set(item, "value", $$v)
                                              },
                                              expression: "item.value"
                                            }
                                          })
                                        ],
                                        1
                                      )
                                    ],
                                    1
                                  )
                                }),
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
                                      return _vm.addItem(_vm.data_form.options)
                                    }
                                  }
                                },
                                [
                                  _c("v-icon", { attrs: { dark: "" } }, [
                                    _vm._v("mdi-plus")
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
                  _c("v-spacer"),
                  _vm._v(" "),
                  _c(
                    "v-btn",
                    {
                      attrs: { color: "primary darken-1", text: "" },
                      on: {
                        click: function($event) {
                          _vm.form_attribute = false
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
                      on: { click: _vm.saveData }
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
      ),
      _vm._v(" "),
      _c(
        "v-row",
        [
          _c(
            "v-col",
            { attrs: { cols: "5" } },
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
                    itemsPerPageOptions: [10, 30, 50]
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
                                    "\n\t\t\t    \t\t\t\t\tSản phẩm\n\t\t\t    \t\t\t\t"
                                  )
                                ]),
                                _vm._v(" "),
                                _c("v-tab", [
                                  _vm._v(
                                    "\n\t\t\t    \t\t\t\t\tĐơn hàng\n\t\t\t    \t\t\t\t"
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
                                                        return _vm.createAttribute()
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
                                                  [_vm._v("mdi-plus")]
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
                                    _c("span", [_vm._v("Tạo thuộc tính")])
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
                                label: "Tìm kiếm",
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
                        _c("v-card-text")
                      ]
                    },
                    proxy: true
                  },
                  {
                    key: "item.status",
                    fn: function(ref) {
                      var enable = ref.enable
                      return [
                        _vm._v(
                          "\n       \t\t\t\t \t" +
                            _vm._s(
                              _vm.item.enable == 1 ? "Kích hoạt" : "Vô hiệu hoá"
                            ) +
                            "\n\n      \t\t\t\t"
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
          ),
          _vm._v(" "),
          _c(
            "v-col",
            { attrs: { cols: "7" } },
            [
              _c(
                "base-material-card",
                {
                  staticClass: "px-5 py-3",
                  attrs: { color: "primary" },
                  scopedSlots: _vm._u([
                    {
                      key: "heading",
                      fn: function() {
                        return [
                          _c(
                            "v-tabs",
                            {
                              attrs: {
                                "background-color": "transparent",
                                "slider-color": "white"
                              },
                              model: {
                                value: _vm.tabs,
                                callback: function($$v) {
                                  _vm.tabs = $$v
                                },
                                expression: "tabs"
                              }
                            },
                            [
                              _c(
                                "span",
                                {
                                  staticClass:
                                    "subheading font-weight-light mx-3",
                                  staticStyle: { "align-self": "center" }
                                },
                                [_vm._v("Cài đặt khác")]
                              ),
                              _vm._v(" "),
                              _c(
                                "v-tab",
                                { staticClass: "mr-3" },
                                [
                                  _c("v-icon", { staticClass: "mr-2" }, [
                                    _vm._v(
                                      "\n                  \t\t\t\t\tmdi-format-columns\n                \t\t\t\t"
                                    )
                                  ]),
                                  _vm._v(
                                    "\n                \t\t\t\tSăp xếp\n              \t\t\t\t"
                                  )
                                ],
                                1
                              ),
                              _vm._v(" "),
                              _c(
                                "v-tab",
                                { staticClass: "mr-3" },
                                [
                                  _c("v-icon", { staticClass: "mr-2" }, [
                                    _vm._v(
                                      "\n                  \t\t\t\t\tmdi-cog-transfer-outline\n                \t\t\t\t"
                                    )
                                  ]),
                                  _vm._v(
                                    "\n                \t\t\t\tThuộc tính cơ bản\n              \t\t\t\t"
                                  )
                                ],
                                1
                              ),
                              _vm._v(" "),
                              _c(
                                "v-tab",
                                {
                                  directives: [
                                    {
                                      name: "show",
                                      rawName: "v-show",
                                      value: _vm.type_list == 1,
                                      expression: "type_list == 1"
                                    }
                                  ],
                                  staticClass: "mr-3"
                                },
                                [
                                  _c("v-icon", { staticClass: "mr-2" }, [
                                    _vm._v(
                                      "\n                  \t\t\t\t\tmdi-truck\n                \t\t\t\t"
                                    )
                                  ]),
                                  _vm._v(
                                    "\n                \t\t\t\tTrạng thái vận đơn\n              \t\t\t\t"
                                  )
                                ],
                                1
                              ),
                              _vm._v(" "),
                              _c(
                                "v-tab",
                                {
                                  directives: [
                                    {
                                      name: "show",
                                      rawName: "v-show",
                                      value: _vm.type_list == 1,
                                      expression: "type_list == 1"
                                    }
                                  ],
                                  staticClass: "mr-3"
                                },
                                [
                                  _c("v-icon", { staticClass: "mr-2" }, [
                                    _vm._v(
                                      "\n                  \t\t\t\t\tmdi-cart\n                \t\t\t\t"
                                    )
                                  ]),
                                  _vm._v(
                                    "\n                \t\t\t\tKhác\n              \t\t\t\t"
                                  )
                                ],
                                1
                              )
                            ],
                            1
                          )
                        ]
                      },
                      proxy: true
                    }
                  ])
                },
                [
                  _vm._v(" "),
                  _c(
                    "v-tabs-items",
                    {
                      staticClass: "transparent",
                      model: {
                        value: _vm.tabs,
                        callback: function($$v) {
                          _vm.tabs = $$v
                        },
                        expression: "tabs"
                      }
                    },
                    [
                      _c(
                        "v-tab-item",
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
                                          staticClass: "full-height",
                                          attrs: { color: "primary", dark: "" }
                                        },
                                        [
                                          _c("v-subheader", [
                                            _vm._v("Hoạt động")
                                          ]),
                                          _vm._v(" "),
                                          _c(
                                            "v-list-item-group",
                                            { staticClass: "full-height" },
                                            [
                                              _c(
                                                "draggable",
                                                {
                                                  staticClass: "full-height",
                                                  attrs: {
                                                    list: _vm.enable_attributes,
                                                    group: "attribute"
                                                  },
                                                  on: {
                                                    end: _vm.saveOrderAttribute
                                                  }
                                                },
                                                _vm._l(
                                                  _vm.enable_attributes,
                                                  function(item, i) {
                                                    return _c(
                                                      "v-list-item",
                                                      { key: i },
                                                      [
                                                        _c(
                                                          "v-list-item-content",
                                                          {
                                                            domProps: {
                                                              textContent: _vm._s(
                                                                item.attribute_label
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
                                          staticClass: "full-height",
                                          attrs: {
                                            color: "secondary",
                                            dark: ""
                                          }
                                        },
                                        [
                                          _c("v-subheader", [
                                            _vm._v("Không hoạt động")
                                          ]),
                                          _vm._v(" "),
                                          _c(
                                            "v-list-item-group",
                                            { staticClass: "full-height" },
                                            [
                                              _c(
                                                "draggable",
                                                {
                                                  staticClass: "full-height",
                                                  attrs: {
                                                    list:
                                                      _vm.disable_attributes,
                                                    group: "attribute"
                                                  },
                                                  on: {
                                                    end: _vm.saveOrderAttribute
                                                  }
                                                },
                                                _vm._l(
                                                  _vm.disable_attributes,
                                                  function(item, i) {
                                                    return _c(
                                                      "v-list-item",
                                                      { key: i },
                                                      [
                                                        _c(
                                                          "v-list-item-content",
                                                          {
                                                            domProps: {
                                                              textContent: _vm._s(
                                                                item.attribute_label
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
                      ),
                      _vm._v(" "),
                      _c(
                        "v-tab-item",
                        [
                          _c(
                            "v-card-text",
                            [
                              _c("v-simple-table", {
                                attrs: {
                                  "fixed-header": "",
                                  height: "calc(100vh - 285px)"
                                },
                                scopedSlots: _vm._u([
                                  {
                                    key: "default",
                                    fn: function() {
                                      return [
                                        _c("thead", [
                                          _c("tr", [
                                            _c("th", [_vm._v("Tên")]),
                                            _vm._v(" "),
                                            _c("th", [_vm._v("Hiện lọc")]),
                                            _vm._v(" "),
                                            _c("th", [_vm._v("Hiện bảng")])
                                          ])
                                        ]),
                                        _vm._v(" "),
                                        _c(
                                          "tbody",
                                          _vm._l(_vm.base_attr, function(
                                            attr,
                                            code
                                          ) {
                                            return _c("tr", { key: code }, [
                                              _c(
                                                "td",
                                                [
                                                  _c("v-text-field", {
                                                    attrs: {
                                                      outlined: "",
                                                      "hide-details": "",
                                                      dense: ""
                                                    },
                                                    model: {
                                                      value: attr.label,
                                                      callback: function($$v) {
                                                        _vm.$set(
                                                          attr,
                                                          "label",
                                                          $$v
                                                        )
                                                      },
                                                      expression: "attr.label"
                                                    }
                                                  })
                                                ],
                                                1
                                              ),
                                              _vm._v(" "),
                                              _c(
                                                "td",
                                                [
                                                  _c("v-checkbox", {
                                                    model: {
                                                      value:
                                                        attr.show_on_filter,
                                                      callback: function($$v) {
                                                        _vm.$set(
                                                          attr,
                                                          "show_on_filter",
                                                          $$v
                                                        )
                                                      },
                                                      expression:
                                                        "attr.show_on_filter"
                                                    }
                                                  })
                                                ],
                                                1
                                              ),
                                              _vm._v(" "),
                                              _c(
                                                "td",
                                                [
                                                  _c("v-checkbox", {
                                                    model: {
                                                      value: attr.show_on_list,
                                                      callback: function($$v) {
                                                        _vm.$set(
                                                          attr,
                                                          "show_on_list",
                                                          $$v
                                                        )
                                                      },
                                                      expression:
                                                        "attr.show_on_list"
                                                    }
                                                  })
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
                              _c("br"),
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
                                  on: { click: _vm.savebaseattribute }
                                },
                                [
                                  _c("v-icon", { attrs: { dark: "" } }, [
                                    _vm._v("mdi-content-save-all")
                                  ])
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
                        "v-tab-item",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: _vm.type_list == 1,
                              expression: "type_list == 1"
                            }
                          ]
                        },
                        [
                          _c(
                            "v-card-text",
                            [
                              _c(
                                "v-list",
                                [
                                  _c(
                                    "draggable",
                                    {
                                      attrs: {
                                        list: _vm.order_status,
                                        handle: ".handle"
                                      }
                                    },
                                    _vm._l(_vm.order_status, function(item, i) {
                                      return _c(
                                        "v-list-item",
                                        { key: i },
                                        [
                                          _c(
                                            "v-list-item-content",
                                            [
                                              _c("v-text-field", {
                                                attrs: {
                                                  outlined: "",
                                                  dense: "",
                                                  "hide-details": "",
                                                  color: item.color
                                                },
                                                scopedSlots: _vm._u(
                                                  [
                                                    {
                                                      key: "prepend",
                                                      fn: function() {
                                                        return [
                                                          _c(
                                                            "v-tooltip",
                                                            {
                                                              attrs: {
                                                                bottom: ""
                                                              },
                                                              scopedSlots: _vm._u(
                                                                [
                                                                  {
                                                                    key:
                                                                      "activator",
                                                                    fn: function(
                                                                      ref
                                                                    ) {
                                                                      var on =
                                                                        ref.on
                                                                      return [
                                                                        _c(
                                                                          "v-icon",
                                                                          _vm._g(
                                                                            {
                                                                              staticClass:
                                                                                "handle"
                                                                            },
                                                                            on
                                                                          ),
                                                                          [
                                                                            _vm._v(
                                                                              "mdi-dots-vertical"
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
                                                              _vm._v(
                                                                "\n\t\t\t\t\t\t\t\t\t\t\t                \tSắp xếp\n\t\t\t\t\t\t\t\t\t\t              \t"
                                                              )
                                                            ]
                                                          )
                                                        ]
                                                      },
                                                      proxy: true
                                                    },
                                                    {
                                                      key: "append",
                                                      fn: function() {
                                                        return [
                                                          _c(
                                                            "v-menu",
                                                            {
                                                              attrs: {
                                                                "close-on-content-click": false,
                                                                "min-width":
                                                                  "300px",
                                                                "max-height":
                                                                  "500px",
                                                                "offset-y": ""
                                                              },
                                                              scopedSlots: _vm._u(
                                                                [
                                                                  {
                                                                    key:
                                                                      "activator",
                                                                    fn: function(
                                                                      ref
                                                                    ) {
                                                                      var on =
                                                                        ref.on
                                                                      var attrs =
                                                                        ref.attrs
                                                                      return [
                                                                        _c(
                                                                          "v-icon",
                                                                          _vm._g(
                                                                            _vm._b(
                                                                              {
                                                                                attrs: {
                                                                                  color:
                                                                                    item.color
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
                                                                              "mdi-palette"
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
                                                                "v-card-text",
                                                                [
                                                                  _c(
                                                                    "v-color-picker",
                                                                    {
                                                                      attrs: {
                                                                        "hide-inputs":
                                                                          ""
                                                                      },
                                                                      model: {
                                                                        value:
                                                                          item.color,
                                                                        callback: function(
                                                                          $$v
                                                                        ) {
                                                                          _vm.$set(
                                                                            item,
                                                                            "color",
                                                                            $$v
                                                                          )
                                                                        },
                                                                        expression:
                                                                          "item.color"
                                                                      }
                                                                    }
                                                                  )
                                                                ],
                                                                1
                                                              )
                                                            ],
                                                            1
                                                          )
                                                        ]
                                                      },
                                                      proxy: true
                                                    },
                                                    {
                                                      key: "append-outer",
                                                      fn: function() {
                                                        return [
                                                          item.is_new
                                                            ? _c(
                                                                "v-icon",
                                                                {
                                                                  on: {
                                                                    click: function(
                                                                      $event
                                                                    ) {
                                                                      return _vm.removestatus(
                                                                        i
                                                                      )
                                                                    }
                                                                  }
                                                                },
                                                                [
                                                                  _vm._v(
                                                                    "mdi-close"
                                                                  )
                                                                ]
                                                              )
                                                            : _vm._e(),
                                                          _vm._v(" "),
                                                          !item.is_new
                                                            ? _c("v-switch", {
                                                                attrs: {
                                                                  "hide-details":
                                                                    ""
                                                                },
                                                                model: {
                                                                  value:
                                                                    item.enable,
                                                                  callback: function(
                                                                    $$v
                                                                  ) {
                                                                    _vm.$set(
                                                                      item,
                                                                      "enable",
                                                                      $$v
                                                                    )
                                                                  },
                                                                  expression:
                                                                    "item.enable"
                                                                }
                                                              })
                                                            : _vm._e()
                                                        ]
                                                      },
                                                      proxy: true
                                                    }
                                                  ],
                                                  null,
                                                  true
                                                ),
                                                model: {
                                                  value: item.label,
                                                  callback: function($$v) {
                                                    _vm.$set(item, "label", $$v)
                                                  },
                                                  expression: "item.label"
                                                }
                                              })
                                            ],
                                            1
                                          )
                                        ],
                                        1
                                      )
                                    }),
                                    1
                                  ),
                                  _vm._v(" "),
                                  _c("br"),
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
                                          return _vm.addstatus()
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
                                          return _vm.savestatus()
                                        }
                                      }
                                    },
                                    [
                                      _c("v-icon", { attrs: { dark: "" } }, [
                                        _vm._v("mdi-content-save-all")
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
                      ),
                      _vm._v(" "),
                      _c(
                        "v-tab-item",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: _vm.type_list == 1,
                              expression: "type_list == 1"
                            }
                          ]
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
                                    { attrs: { cols: "4" } },
                                    [
                                      _c("v-text-field", {
                                        attrs: {
                                          label: "Phí ship mặc định",
                                          type: "number"
                                        },
                                        on: {
                                          change: function($event) {
                                            return _vm.saveShippingDefault()
                                          }
                                        },
                                        model: {
                                          value: _vm.shipping_default,
                                          callback: function($$v) {
                                            _vm.shipping_default = $$v
                                          },
                                          expression: "shipping_default"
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

/***/ "./resources/js/components/admin/setting/Attribute.vue":
/*!*************************************************************!*\
  !*** ./resources/js/components/admin/setting/Attribute.vue ***!
  \*************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Attribute_vue_vue_type_template_id_7d1f4bc2_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Attribute.vue?vue&type=template&id=7d1f4bc2&scoped=true& */ "./resources/js/components/admin/setting/Attribute.vue?vue&type=template&id=7d1f4bc2&scoped=true&");
/* harmony import */ var _Attribute_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Attribute.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/setting/Attribute.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _Attribute_vue_vue_type_style_index_0_id_7d1f4bc2_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css& */ "./resources/js/components/admin/setting/Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css&");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VCheckbox__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VCheckbox */ "./node_modules/vuetify/lib/components/VCheckbox/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VColorPicker__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VColorPicker */ "./node_modules/vuetify/lib/components/VColorPicker/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuetify/lib/components/VDivider */ "./node_modules/vuetify/lib/components/VDivider/index.js");
/* harmony import */ var vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! vuetify/lib/components/VForm */ "./node_modules/vuetify/lib/components/VForm/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! vuetify/lib/components/VList */ "./node_modules/vuetify/lib/components/VList/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! vuetify/lib/components/VSubheader */ "./node_modules/vuetify/lib/components/VSubheader/index.js");
/* harmony import */ var vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! vuetify/lib/components/VSwitch */ "./node_modules/vuetify/lib/components/VSwitch/index.js");
/* harmony import */ var vuetify_lib_components_VTabs__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! vuetify/lib/components/VTabs */ "./node_modules/vuetify/lib/components/VTabs/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");
/* harmony import */ var vuetify_lib_components_VTooltip__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! vuetify/lib/components/VTooltip */ "./node_modules/vuetify/lib/components/VTooltip/index.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _Attribute_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Attribute_vue_vue_type_template_id_7d1f4bc2_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Attribute_vue_vue_type_template_id_7d1f4bc2_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "7d1f4bc2",
  null
  
)

/* vuetify-loader */
































_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4___default()(component, {VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCard"],VCardActions: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardActions"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardText"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_6__["VCardTitle"],VCheckbox: vuetify_lib_components_VCheckbox__WEBPACK_IMPORTED_MODULE_7__["VCheckbox"],VCol: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VCol"],VColorPicker: vuetify_lib_components_VColorPicker__WEBPACK_IMPORTED_MODULE_9__["VColorPicker"],VContainer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VContainer"],VDataTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_10__["VDataTable"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_11__["VDialog"],VDivider: vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_12__["VDivider"],VForm: vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_13__["VForm"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_14__["VIcon"],VList: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_15__["VList"],VListItem: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_15__["VListItem"],VListItemContent: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_15__["VListItemContent"],VListItemGroup: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_15__["VListItemGroup"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_16__["VMenu"],VRow: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VRow"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_17__["VSelect"],VSimpleTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_10__["VSimpleTable"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VSpacer"],VSubheader: vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_18__["VSubheader"],VSwitch: vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_19__["VSwitch"],VTab: vuetify_lib_components_VTabs__WEBPACK_IMPORTED_MODULE_20__["VTab"],VTabItem: vuetify_lib_components_VTabs__WEBPACK_IMPORTED_MODULE_20__["VTabItem"],VTabs: vuetify_lib_components_VTabs__WEBPACK_IMPORTED_MODULE_20__["VTabs"],VTabsItems: vuetify_lib_components_VTabs__WEBPACK_IMPORTED_MODULE_20__["VTabsItems"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_21__["VTextField"],VTooltip: vuetify_lib_components_VTooltip__WEBPACK_IMPORTED_MODULE_22__["VTooltip"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/setting/Attribute.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/setting/Attribute.vue?vue&type=script&lang=js&":
/*!**************************************************************************************!*\
  !*** ./resources/js/components/admin/setting/Attribute.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Attribute.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/setting/Attribute.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/setting/Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css&":
/*!**********************************************************************************************************************!*\
  !*** ./resources/js/components/admin/setting/Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css& ***!
  \**********************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_style_index_0_id_7d1f4bc2_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/style-loader!../../../../../node_modules/css-loader??ref--5-1!../../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../../node_modules/postcss-loader/src??ref--5-2!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css& */ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/setting/Attribute.vue?vue&type=style&index=0&id=7d1f4bc2&scoped=true&lang=css&");
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_style_index_0_id_7d1f4bc2_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_style_index_0_id_7d1f4bc2_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_style_index_0_id_7d1f4bc2_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_style_index_0_id_7d1f4bc2_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_style_index_0_id_7d1f4bc2_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ "./resources/js/components/admin/setting/Attribute.vue?vue&type=template&id=7d1f4bc2&scoped=true&":
/*!********************************************************************************************************!*\
  !*** ./resources/js/components/admin/setting/Attribute.vue?vue&type=template&id=7d1f4bc2&scoped=true& ***!
  \********************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_template_id_7d1f4bc2_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../node_modules/vue-loader/lib??vue-loader-options!./Attribute.vue?vue&type=template&id=7d1f4bc2&scoped=true& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/setting/Attribute.vue?vue&type=template&id=7d1f4bc2&scoped=true&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_template_id_7d1f4bc2_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Attribute_vue_vue_type_template_id_7d1f4bc2_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);