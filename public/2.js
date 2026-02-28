(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[2],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=script&lang=js&":
/*!************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=script&lang=js& ***!
  \************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vue_underscore__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue-underscore */ "./node_modules/vue-underscore/index.js");
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      attributes: window.account_setting.product_attributes,
      attribute_default: window.account_setting.attribute_product_default,
      data_product: {},
      valid_before: false,
      attribute_generate_sku: window.account_setting.attribute_generate_sku,
      show_form: false,
      isLoading: false,
      valid: true,
      rules: [function (v) {
        return !!v || 'Trường bắt buộc';
      }],
      lazy: true,
      sku_generated: false,
      image_zoom: '',
      attribute_generated_selected: [],
      attribute_generated_option_selected: [],
      zoomfull: false,
      dialog: false,
      child_sku_data: [],
      items: ['Foo', 'Bar', 'Fizz', 'Buzz'],
      fullPage: true,
      options_product_type: [{
        value: 0,
        text: 'Đơn'
      }, {
        value: 1,
        text: 'Có mã phụ'
      }]
    };
  },
  computed: {},
  components: {
    Loading: vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default.a
  },
  methods: {
    backtogenerate: function backtogenerate() {
      this.sku_generated = false;
      this.child_sku_data = [];
    },
    convertSku: function convertSku() {
      var self = this;
      $.each(this.child_sku_data, function (i, e) {
        e.sku = self.removeAccents(e.sku).toUpperCase();
      });
    },
    addGenerated: function addGenerated() {
      this.child_sku_data.push({
        sku: this.data_product['sku'],
        name: this.data_product['name'],
        sale_price: this.data_product['sale_price'],
        base_price: this.data_product['base_price'],
        id: ''
      });
    },
    removeGenerated: function removeGenerated(idx) {
      this.child_sku_data.splice(idx, 1);
    },
    openlink: function openlink(link) {
      var win = window.open(link, '_blank');
      win.focus();
    },
    removeAccents: function removeAccents(str) {
      var AccentsMap = ["aàảãáạăằẳẵắặâầẩẫấậ", "AÀẢÃÁẠĂẰẲẴẮẶÂẦẨẪẤẬ", "dđ", "DĐ", "eèẻẽéẹêềểễếệ", "EÈẺẼÉẸÊỀỂỄẾỆ", "iìỉĩíị", "IÌỈĨÍỊ", "oòỏõóọôồổỗốộơờởỡớợ", "OÒỎÕÓỌÔỒỔỖỐỘƠỜỞỠỚỢ", "uùủũúụưừửữứự", "UÙỦŨÚỤƯỪỬỮỨỰ", "yỳỷỹýỵ", "YỲỶỸÝỴ"];

      for (var i = 0; i < AccentsMap.length; i++) {
        var re = new RegExp('[' + AccentsMap[i].substr(1) + ']', 'g');
        var _char = AccentsMap[i][0];
        str = str.replace(re, _char);
      }

      return str;
    },
    generatedSub: function generatedSub() {
      var self = this;
      this.$refs.form.validate();
      this.valid_before = true;
      setTimeout(function () {
        if (self.valid) {
          self.child_sku_data = [];
          var attributes = self.generateVariation(JSON.parse(JSON.stringify(self.attribute_generated_option_selected)));
          var sku_generated = [];

          vue_underscore__WEBPACK_IMPORTED_MODULE_1__["_"].each(attributes, function (options) {
            var sku, name, base_price, sale_price, variation;
            sku = self.data_product['sku'] + vue_underscore__WEBPACK_IMPORTED_MODULE_1__["_"].reduce(options, function (memo, option) {
              return memo + '-' + option.text;
            }, '');
            sku = self.removeAccents(sku).toUpperCase();
            name = self.data_product['name'] + vue_underscore__WEBPACK_IMPORTED_MODULE_1__["_"].reduce(options, function (memo, option) {
              return memo + ' ' + option.text;
            }, '');
            sale_price = self.data_product['sale_price'];
            base_price = self.data_product['base_price'];
            variation = {
              sku: sku,
              name: name,
              sale_price: sale_price,
              base_price: base_price,
              id: ''
            };
            self.child_sku_data.push(variation);
          }, self);

          self.sku_generated = true;
        }
      }, 100);
    },
    generateVariation: function generateVariation(attributes) {
      return vue_underscore__WEBPACK_IMPORTED_MODULE_1__["_"].reduce(attributes, function (matrix, attribute) {
        var tmp = [];

        vue_underscore__WEBPACK_IMPORTED_MODULE_1__["_"].each(matrix, function (variations) {
          vue_underscore__WEBPACK_IMPORTED_MODULE_1__["_"].each(attribute.option_selected, function (option) {
            tmp.push(vue_underscore__WEBPACK_IMPORTED_MODULE_1__["_"].union(variations, [option]));
          });
        });

        if (!tmp.length) {
          return vue_underscore__WEBPACK_IMPORTED_MODULE_1__["_"].map(attribute.option_selected, function (option) {
            return [option];
          });
        }

        return tmp;
      }, []);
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
    save: function save() {
      this.$refs.form.validate();
      this.valid_before = true;
      var self = this;
      setTimeout(function () {
        if (self.valid == false) {
          return false;
        }

        self.isLoading = true;
        var data_product = self.data_product;
        var data = new FormData();
        $.each(data_product, function (key, value) {
          data.append(key, value);
        });
        data.append('child_product_data', JSON.stringify(self.child_sku_data));
        self.axios.post('/admin/product/save', data, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }).then(function (response) {
          if (response.data.error) {
            $.each(response.data.message, function (idx, message) {
              self.$toastr.w(message);
            });
          } else {
            self.$toastr.s(response.data.message);
            $('body').trigger('drawTable');
            self.hide();
          }

          self.isLoading = false;
        });
      }, 100);
    },
    setData: function setData(data) {
      this.data_product = data;
      this.sku_generated = data.child_sku_data.length > 0;
      this.child_sku_data = data.child_sku_data;
    },
    show: function show() {
      this.show_form = true;

      if (this.valid_before) {
        this.$refs.form.resetValidation();
      }
    },
    hide: function hide() {
      this.show_form = false;
    }
  },
  watch: {
    attribute_generated_selected: function attribute_generated_selected(newValue) {
      var dt = JSON.parse(JSON.stringify(newValue));
      var dtt = {};
      var self = this;
      $.each(dt, function (i, v) {
        v.option_selected = [];

        if (typeof self.attribute_generated_option_selected[v.attribute_code] != 'undefined') {
          v.option_selected = self.attribute_generated_option_selected[v.attribute_code]['option_selected'];
        }

        dtt[v.attribute_code] = v;
      });
      this.attribute_generated_option_selected = dtt;
    }
  },
  created: function created() {
    this.data_product = JSON.parse(JSON.stringify(window.account_setting.default_data_product));
  }
});

/***/ }),

/***/ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css&":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader??ref--5-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--5-2!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(/*! ../../../../../../node_modules/css-loader/lib/css-base.js */ "./node_modules/css-loader/lib/css-base.js")(false);
// imports


// module
exports.push([module.i, "\n.ps[data-v-4734cf65] {\n  height: calc(100vh - 160px)\n}\n.v-text-field[data-v-4734cf65]{\n    padding: 0;\n}\n.v-text-field__details[data-v-4734cf65]{\n    min-height: 0\n}\n.col-6[data-v-4734cf65],.col-3[data-v-4734cf65]{\n    padding: 0 12px;\n}\n.v-card__text[data-v-4734cf65]{\n    padding: 2px 10px;\n}\n", ""]);

// exports


/***/ }),

/***/ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css&":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/style-loader!./node_modules/css-loader??ref--5-1!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src??ref--5-2!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


var content = __webpack_require__(/*! !../../../../../../node_modules/css-loader??ref--5-1!../../../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../node_modules/postcss-loader/src??ref--5-2!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css& */ "./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css&");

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

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=template&id=4734cf65&scoped=true&":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=template&id=4734cf65&scoped=true& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************/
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
                  _c("v-toolbar-title", [_vm._v("Tạo/sửa sản phẩm")]),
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
                        [_vm._v("Save")]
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
                      _c("input", {
                        directives: [
                          {
                            name: "model",
                            rawName: "v-model",
                            value: _vm.data_product["id"],
                            expression: "data_product['id']"
                          }
                        ],
                        attrs: { type: "hidden" },
                        domProps: { value: _vm.data_product["id"] },
                        on: {
                          input: function($event) {
                            if ($event.target.composing) {
                              return
                            }
                            _vm.$set(
                              _vm.data_product,
                              "id",
                              $event.target.value
                            )
                          }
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
                              _c("v-text-field", {
                                attrs: {
                                  label: _vm.attribute_default.sku.label,
                                  rules: _vm.rules,
                                  required: "",
                                  dense: "",
                                  outlined: "",
                                  placeholder: _vm.attribute_default.sku.label
                                },
                                model: {
                                  value: _vm.data_product["sku"],
                                  callback: function($$v) {
                                    _vm.$set(_vm.data_product, "sku", $$v)
                                  },
                                  expression: "data_product['sku']"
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
                              _c("v-text-field", {
                                attrs: {
                                  label: _vm.attribute_default.name.label,
                                  required: "",
                                  rules: _vm.rules,
                                  outlined: "",
                                  dense: "",
                                  placeholder: _vm.attribute_default.name.label
                                },
                                model: {
                                  value: _vm.data_product["name"],
                                  callback: function($$v) {
                                    _vm.$set(_vm.data_product, "name", $$v)
                                  },
                                  expression: "data_product['name']"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-col",
                            { attrs: { cols: "3" } },
                            [
                              _c("v-text-field", {
                                attrs: {
                                  type: "number",
                                  label: _vm.attribute_default.base_price.label,
                                  suffix: "đ",
                                  required: "",
                                  rules: _vm.rules,
                                  outlined: "",
                                  dense: "",
                                  placeholder:
                                    _vm.attribute_default.base_price.label
                                },
                                model: {
                                  value: _vm.data_product["base_price"],
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_product,
                                      "base_price",
                                      $$v
                                    )
                                  },
                                  expression: "data_product['base_price']"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-col",
                            { attrs: { cols: "3" } },
                            [
                              _c("v-text-field", {
                                attrs: {
                                  type: "number",
                                  label: _vm.attribute_default.sale_price.label,
                                  suffix: "đ",
                                  required: "",
                                  rules: _vm.rules,
                                  dense: "",
                                  outlined: "",
                                  placeholder:
                                    _vm.attribute_default.sale_price.label
                                },
                                model: {
                                  value: _vm.data_product["sale_price"],
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_product,
                                      "sale_price",
                                      $$v
                                    )
                                  },
                                  expression: "data_product['sale_price']"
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
                              _c("v-text-field", {
                                attrs: {
                                  type: "number",
                                  label: _vm.attribute_default.weight.label,
                                  suffix: "g",
                                  dense: "",
                                  required: "",
                                  rules: _vm.rules,
                                  outlined: "",
                                  placeholder:
                                    _vm.attribute_default.weight.label
                                },
                                model: {
                                  value: _vm.data_product["weight"],
                                  callback: function($$v) {
                                    _vm.$set(_vm.data_product, "weight", $$v)
                                  },
                                  expression: "data_product['weight']"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-col",
                            { attrs: { cols: "3" } },
                            [
                              _c("v-file-input", {
                                attrs: {
                                  outlined: "",
                                  dense: "",
                                  "show-size": "",
                                  label: "Ảnh sản phẩm",
                                  accept: "image/png, image/jpeg, image/bmp"
                                },
                                model: {
                                  value: _vm.data_product["image_product"],
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_product,
                                      "image_product",
                                      $$v
                                    )
                                  },
                                  expression: "data_product['image_product']"
                                }
                              }),
                              _vm._v(" "),
                              _vm.data_product.image
                                ? _c("v-img", {
                                    attrs: {
                                      "max-width": "200",
                                      "max-height": "200",
                                      src: _vm.data_product.image
                                    },
                                    on: {
                                      click: function($event) {
                                        return _vm.viewImage(
                                          _vm.data_product.image
                                        )
                                      }
                                    }
                                  })
                                : _vm._e()
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-col",
                            { attrs: { cols: "3" } },
                            [
                              _c("v-select", {
                                attrs: {
                                  dense: "",
                                  outlined: "",
                                  items: _vm.options_product_type,
                                  disabled: _vm.data_product["id"] != "",
                                  label:
                                    _vm.attribute_default.type_product.label,
                                  required: ""
                                },
                                model: {
                                  value: _vm.data_product["type_product"],
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_product,
                                      "type_product",
                                      $$v
                                    )
                                  },
                                  expression: "data_product['type_product']"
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
                              _c("v-text-field", {
                                attrs: {
                                  dense: "",
                                  outlined: "",
                                  outlined: "",
                                  "append-icon": "mdi-link",
                                  placeholder: "Link nhập",
                                  label: "Link nhập"
                                },
                                on: {
                                  "click:append": function($event) {
                                    return _vm.openlink(
                                      _vm.data_product["link_source"]
                                    )
                                  }
                                },
                                model: {
                                  value: _vm.data_product["link_source"],
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.data_product,
                                      "link_source",
                                      $$v
                                    )
                                  },
                                  expression: "data_product['link_source']"
                                }
                              })
                            ],
                            1
                          )
                        ],
                        1
                      ),
                      _vm._v(" "),
                      _vm.data_product["type_product"] == 1
                        ? _c(
                            "v-row",
                            [
                              _c("v-col", { attrs: { cols: "12" } }, [
                                _c("h4", [_vm._v("Tạo sản phẩm con")]),
                                _vm._v(" "),
                                _vm.sku_generated == false
                                  ? _c(
                                      "div",
                                      [
                                        _c(
                                          "v-card-text",
                                          [
                                            _c(
                                              "h2",
                                              { staticClass: "title mb-2" },
                                              [_vm._v("Chọn thuộc tính")]
                                            ),
                                            _vm._v(" "),
                                            _c(
                                              "v-chip-group",
                                              {
                                                attrs: {
                                                  column: "",
                                                  multiple: ""
                                                },
                                                model: {
                                                  value:
                                                    _vm.attribute_generated_selected,
                                                  callback: function($$v) {
                                                    _vm.attribute_generated_selected = $$v
                                                  },
                                                  expression:
                                                    "attribute_generated_selected"
                                                }
                                              },
                                              _vm._l(
                                                _vm.attribute_generate_sku,
                                                function(attr) {
                                                  return _c(
                                                    "v-chip",
                                                    {
                                                      key: attr.attribute_code,
                                                      attrs: {
                                                        value: attr,
                                                        filter: "",
                                                        outlined: ""
                                                      }
                                                    },
                                                    [
                                                      _vm._v(
                                                        _vm._s(
                                                          attr.attribute_label
                                                        )
                                                      )
                                                    ]
                                                  )
                                                }
                                              ),
                                              1
                                            )
                                          ],
                                          1
                                        ),
                                        _vm._v(" "),
                                        _vm.attribute_generated_selected
                                          .length > 0
                                          ? _c(
                                              "v-card-text",
                                              [
                                                _c(
                                                  "h2",
                                                  { staticClass: "title mb-2" },
                                                  [_vm._v("Chọn options")]
                                                ),
                                                _vm._v(" "),
                                                _vm._l(
                                                  _vm.attribute_generated_selected,
                                                  function(attr_selected) {
                                                    return _c(
                                                      "v-card-text",
                                                      {
                                                        key:
                                                          attr_selected.attribute_code
                                                      },
                                                      [
                                                        _c(
                                                          "h4",
                                                          {
                                                            staticClass:
                                                              "title mb-2"
                                                          },
                                                          [
                                                            _vm._v(
                                                              _vm._s(
                                                                attr_selected.attribute_label
                                                              )
                                                            )
                                                          ]
                                                        ),
                                                        _vm._v(" "),
                                                        _c(
                                                          "v-chip-group",
                                                          {
                                                            attrs: {
                                                              column: "",
                                                              multiple: ""
                                                            },
                                                            model: {
                                                              value:
                                                                _vm
                                                                  .attribute_generated_option_selected[
                                                                  attr_selected
                                                                    .attribute_code
                                                                ][
                                                                  "option_selected"
                                                                ],
                                                              callback: function(
                                                                $$v
                                                              ) {
                                                                _vm.$set(
                                                                  _vm
                                                                    .attribute_generated_option_selected[
                                                                    attr_selected
                                                                      .attribute_code
                                                                  ],
                                                                  "option_selected",
                                                                  $$v
                                                                )
                                                              },
                                                              expression:
                                                                "attribute_generated_option_selected[attr_selected.attribute_code]['option_selected']"
                                                            }
                                                          },
                                                          _vm._l(
                                                            attr_selected.options,
                                                            function(opt) {
                                                              return _c(
                                                                "v-chip",
                                                                {
                                                                  key: opt.id,
                                                                  attrs: {
                                                                    value: opt,
                                                                    filter: "",
                                                                    outlined: ""
                                                                  }
                                                                },
                                                                [
                                                                  _vm._v(
                                                                    _vm._s(
                                                                      opt.text
                                                                    )
                                                                  )
                                                                ]
                                                              )
                                                            }
                                                          ),
                                                          1
                                                        )
                                                      ],
                                                      1
                                                    )
                                                  }
                                                )
                                              ],
                                              2
                                            )
                                          : _vm._e(),
                                        _vm._v(" "),
                                        _c(
                                          "v-card-text",
                                          [
                                            _c(
                                              "v-btn",
                                              {
                                                attrs: {
                                                  color: "primary",
                                                  dark: ""
                                                },
                                                on: {
                                                  click: function($event) {
                                                    return _vm.generatedSub()
                                                  }
                                                }
                                              },
                                              [_vm._v("Tạo mã")]
                                            )
                                          ],
                                          1
                                        )
                                      ],
                                      1
                                    )
                                  : _vm._e(),
                                _vm._v(" "),
                                _vm.sku_generated == true
                                  ? _c(
                                      "div",
                                      [
                                        _c(
                                          "v-col",
                                          { attrs: { cols: "11" } },
                                          [
                                            _c("v-simple-table", {
                                              attrs: {
                                                "fixed-header": "",
                                                height: "300px"
                                              },
                                              scopedSlots: _vm._u(
                                                [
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
                                                                  "text-left"
                                                              },
                                                              [
                                                                _vm._v(
                                                                  "Tên sản phẩm"
                                                                )
                                                              ]
                                                            ),
                                                            _vm._v(" "),
                                                            _c(
                                                              "th",
                                                              {
                                                                staticClass:
                                                                  "text-left"
                                                              },
                                                              [
                                                                _vm._v(
                                                                  "Mã sản phẩm"
                                                                )
                                                              ]
                                                            ),
                                                            _vm._v(" "),
                                                            _c(
                                                              "th",
                                                              {
                                                                staticClass:
                                                                  "text-left"
                                                              },
                                                              [
                                                                _vm._v(
                                                                  "Giá nhập"
                                                                )
                                                              ]
                                                            ),
                                                            _vm._v(" "),
                                                            _c(
                                                              "th",
                                                              {
                                                                staticClass:
                                                                  "text-left"
                                                              },
                                                              [
                                                                _vm._v(
                                                                  "Giá bán"
                                                                )
                                                              ]
                                                            ),
                                                            _vm._v(" "),
                                                            _c("th")
                                                          ])
                                                        ]),
                                                        _vm._v(" "),
                                                        _c(
                                                          "tbody",
                                                          _vm._l(
                                                            _vm.child_sku_data,
                                                            function(
                                                              item,
                                                              key
                                                            ) {
                                                              return _c(
                                                                "tr",
                                                                { key: key },
                                                                [
                                                                  _c("td", [
                                                                    _c(
                                                                      "input",
                                                                      {
                                                                        directives: [
                                                                          {
                                                                            name:
                                                                              "model",
                                                                            rawName:
                                                                              "v-model",
                                                                            value:
                                                                              item.name,
                                                                            expression:
                                                                              "item.name"
                                                                          }
                                                                        ],
                                                                        staticStyle: {
                                                                          width:
                                                                            "100%"
                                                                        },
                                                                        domProps: {
                                                                          value:
                                                                            item.name
                                                                        },
                                                                        on: {
                                                                          input: function(
                                                                            $event
                                                                          ) {
                                                                            if (
                                                                              $event
                                                                                .target
                                                                                .composing
                                                                            ) {
                                                                              return
                                                                            }
                                                                            _vm.$set(
                                                                              item,
                                                                              "name",
                                                                              $event
                                                                                .target
                                                                                .value
                                                                            )
                                                                          }
                                                                        }
                                                                      }
                                                                    )
                                                                  ]),
                                                                  _vm._v(" "),
                                                                  _c("td", [
                                                                    _c(
                                                                      "input",
                                                                      {
                                                                        directives: [
                                                                          {
                                                                            name:
                                                                              "model",
                                                                            rawName:
                                                                              "v-model",
                                                                            value:
                                                                              item.sku,
                                                                            expression:
                                                                              "item.sku"
                                                                          }
                                                                        ],
                                                                        staticStyle: {
                                                                          width:
                                                                            "100%"
                                                                        },
                                                                        domProps: {
                                                                          value:
                                                                            item.sku
                                                                        },
                                                                        on: {
                                                                          input: function(
                                                                            $event
                                                                          ) {
                                                                            if (
                                                                              $event
                                                                                .target
                                                                                .composing
                                                                            ) {
                                                                              return
                                                                            }
                                                                            _vm.$set(
                                                                              item,
                                                                              "sku",
                                                                              $event
                                                                                .target
                                                                                .value
                                                                            )
                                                                          }
                                                                        }
                                                                      }
                                                                    )
                                                                  ]),
                                                                  _vm._v(" "),
                                                                  _c("td", [
                                                                    _c(
                                                                      "input",
                                                                      {
                                                                        directives: [
                                                                          {
                                                                            name:
                                                                              "model",
                                                                            rawName:
                                                                              "v-model",
                                                                            value:
                                                                              item.base_price,
                                                                            expression:
                                                                              "item.base_price"
                                                                          }
                                                                        ],
                                                                        staticStyle: {
                                                                          width:
                                                                            "100%"
                                                                        },
                                                                        attrs: {
                                                                          type:
                                                                            "number"
                                                                        },
                                                                        domProps: {
                                                                          value:
                                                                            item.base_price
                                                                        },
                                                                        on: {
                                                                          input: function(
                                                                            $event
                                                                          ) {
                                                                            if (
                                                                              $event
                                                                                .target
                                                                                .composing
                                                                            ) {
                                                                              return
                                                                            }
                                                                            _vm.$set(
                                                                              item,
                                                                              "base_price",
                                                                              $event
                                                                                .target
                                                                                .value
                                                                            )
                                                                          }
                                                                        }
                                                                      }
                                                                    )
                                                                  ]),
                                                                  _vm._v(" "),
                                                                  _c("td", [
                                                                    _c(
                                                                      "input",
                                                                      {
                                                                        directives: [
                                                                          {
                                                                            name:
                                                                              "model",
                                                                            rawName:
                                                                              "v-model",
                                                                            value:
                                                                              item.sale_price,
                                                                            expression:
                                                                              "item.sale_price"
                                                                          }
                                                                        ],
                                                                        staticStyle: {
                                                                          width:
                                                                            "100%"
                                                                        },
                                                                        attrs: {
                                                                          type:
                                                                            "number"
                                                                        },
                                                                        domProps: {
                                                                          value:
                                                                            item.sale_price
                                                                        },
                                                                        on: {
                                                                          input: function(
                                                                            $event
                                                                          ) {
                                                                            if (
                                                                              $event
                                                                                .target
                                                                                .composing
                                                                            ) {
                                                                              return
                                                                            }
                                                                            _vm.$set(
                                                                              item,
                                                                              "sale_price",
                                                                              $event
                                                                                .target
                                                                                .value
                                                                            )
                                                                          }
                                                                        }
                                                                      }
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
                                                                            small:
                                                                              ""
                                                                          },
                                                                          on: {
                                                                            click: function(
                                                                              $event
                                                                            ) {
                                                                              return _vm.removeGenerated(
                                                                                key
                                                                              )
                                                                            }
                                                                          }
                                                                        },
                                                                        [
                                                                          _vm._v(
                                                                            "\n                                                mdi-delete\n                                            "
                                                                          )
                                                                        ]
                                                                      )
                                                                    ],
                                                                    1
                                                                  )
                                                                ]
                                                              )
                                                            }
                                                          ),
                                                          0
                                                        )
                                                      ]
                                                    },
                                                    proxy: true
                                                  }
                                                ],
                                                null,
                                                false,
                                                2391509739
                                              )
                                            }),
                                            _vm._v(" "),
                                            _c(
                                              "v-btn",
                                              {
                                                on: {
                                                  click: function($event) {
                                                    return _vm.addGenerated()
                                                  }
                                                }
                                              },
                                              [
                                                _vm._v(
                                                  "\n                                        Thêm\n                                  "
                                                )
                                              ]
                                            ),
                                            _vm._v(" "),
                                            !_vm.data_product["id"]
                                              ? _c(
                                                  "v-btn",
                                                  {
                                                    on: {
                                                      click: function($event) {
                                                        return _vm.backtogenerate()
                                                      }
                                                    }
                                                  },
                                                  [
                                                    _vm._v(
                                                      "\n                                        Tạo lại\n                                  "
                                                    )
                                                  ]
                                                )
                                              : _vm._e()
                                          ],
                                          1
                                        )
                                      ],
                                      1
                                    )
                                  : _vm._e()
                              ])
                            ],
                            1
                          )
                        : _vm._e(),
                      _vm._v(" "),
                      _c("h4", [_vm._v("Thông tin thêm")]),
                      _vm._v(" "),
                      _c(
                        "v-row",
                        _vm._l(_vm.attributes, function(attribute_data) {
                          return _c(
                            "v-col",
                            {
                              key: attribute_data.attribute_code,
                              attrs: { cols: "6" }
                            },
                            [
                              attribute_data.attribute_type == "text" ||
                              attribute_data.attribute_type == "date"
                                ? _c("v-text-field", {
                                    attrs: {
                                      dense: "",
                                      outlined: "",
                                      label: attribute_data.attribute_label,
                                      type: attribute_data.attribute_type,
                                      outlined: "",
                                      placeholder:
                                        attribute_data.attribute_label
                                    },
                                    model: {
                                      value:
                                        _vm.data_product[
                                          attribute_data.attribute_code
                                        ],
                                      callback: function($$v) {
                                        _vm.$set(
                                          _vm.data_product,
                                          attribute_data.attribute_code,
                                          $$v
                                        )
                                      },
                                      expression:
                                        "data_product[attribute_data.attribute_code]"
                                    }
                                  })
                                : _vm._e(),
                              _vm._v(" "),
                              attribute_data.attribute_type == "link"
                                ? _c("v-text-field", {
                                    attrs: {
                                      dense: "",
                                      outlined: "",
                                      outlined: "",
                                      "append-icon": "mdi-link",
                                      placeholder:
                                        attribute_data.attribute_label,
                                      label: attribute_data.attribute_label
                                    },
                                    on: {
                                      "click:append": function($event) {
                                        return _vm.openlink(
                                          _vm.data_product[
                                            attribute_data.attribute_code
                                          ]
                                        )
                                      }
                                    },
                                    model: {
                                      value:
                                        _vm.data_product[
                                          attribute_data.attribute_code
                                        ],
                                      callback: function($$v) {
                                        _vm.$set(
                                          _vm.data_product,
                                          attribute_data.attribute_code,
                                          $$v
                                        )
                                      },
                                      expression:
                                        "data_product[attribute_data.attribute_code]"
                                    }
                                  })
                                : _vm._e(),
                              _vm._v(" "),
                              attribute_data.attribute_type == "textarea"
                                ? _c("v-textarea", {
                                    attrs: {
                                      dense: "",
                                      outlined: "",
                                      outlined: "",
                                      placeholder:
                                        attribute_data.attribute_label,
                                      dense: "",
                                      label: attribute_data.attribute_label,
                                      type: attribute_data.attribute_type
                                    },
                                    model: {
                                      value:
                                        _vm.data_product[
                                          attribute_data.attribute_code
                                        ],
                                      callback: function($$v) {
                                        _vm.$set(
                                          _vm.data_product,
                                          attribute_data.attribute_code,
                                          $$v
                                        )
                                      },
                                      expression:
                                        "data_product[attribute_data.attribute_code]"
                                    }
                                  })
                                : _vm._e(),
                              _vm._v(" "),
                              attribute_data.attribute_type == "boolean"
                                ? _c("v-switch", {
                                    attrs: {
                                      dense: "",
                                      outlined: "",
                                      label: attribute_data.attribute_label
                                    },
                                    model: {
                                      value:
                                        _vm.data_product[
                                          attribute_data.attribute_code
                                        ],
                                      callback: function($$v) {
                                        _vm.$set(
                                          _vm.data_product,
                                          attribute_data.attribute_code,
                                          $$v
                                        )
                                      },
                                      expression:
                                        "data_product[attribute_data.attribute_code]"
                                    }
                                  })
                                : _vm._e(),
                              _vm._v(" "),
                              attribute_data.attribute_type == "select" ||
                              attribute_data.attribute_type == "multiselect"
                                ? _c("v-autocomplete", {
                                    attrs: {
                                      dense: "",
                                      outlined: "",
                                      items: attribute_data.options,
                                      chips: "",
                                      "small-chips": "",
                                      label: attribute_data.attribute_label,
                                      multiple:
                                        attribute_data.attribute_type ==
                                        "multiselect"
                                    },
                                    model: {
                                      value:
                                        _vm.data_product[
                                          attribute_data.attribute_code
                                        ],
                                      callback: function($$v) {
                                        _vm.$set(
                                          _vm.data_product,
                                          attribute_data.attribute_code,
                                          $$v
                                        )
                                      },
                                      expression:
                                        "data_product[attribute_data.attribute_code]"
                                    }
                                  })
                                : _vm._e(),
                              _vm._v(" "),
                              attribute_data.attribute_type == "image"
                                ? _c("v-file-input", {
                                    attrs: {
                                      outlined: "",
                                      dense: "",
                                      label: attribute_data.attribute_label
                                    },
                                    model: {
                                      value:
                                        _vm.data_product[
                                          attribute_data.attribute_code
                                        ],
                                      callback: function($$v) {
                                        _vm.$set(
                                          _vm.data_product,
                                          attribute_data.attribute_code,
                                          $$v
                                        )
                                      },
                                      expression:
                                        "data_product[attribute_data.attribute_code]"
                                    }
                                  })
                                : _vm._e()
                            ],
                            1
                          )
                        }),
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

/***/ "./resources/js/components/admin/product/list/FormProduct.vue":
/*!********************************************************************!*\
  !*** ./resources/js/components/admin/product/list/FormProduct.vue ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _FormProduct_vue_vue_type_template_id_4734cf65_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./FormProduct.vue?vue&type=template&id=4734cf65&scoped=true& */ "./resources/js/components/admin/product/list/FormProduct.vue?vue&type=template&id=4734cf65&scoped=true&");
/* harmony import */ var _FormProduct_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./FormProduct.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/product/list/FormProduct.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _FormProduct_vue_vue_type_style_index_0_id_4734cf65_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css& */ "./resources/js/components/admin/product/list/FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css&");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VAutocomplete */ "./node_modules/vuetify/lib/components/VAutocomplete/index.js");
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VChip */ "./node_modules/vuetify/lib/components/VChip/index.js");
/* harmony import */ var vuetify_lib_components_VChipGroup__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VChipGroup */ "./node_modules/vuetify/lib/components/VChipGroup/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VFileInput__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuetify/lib/components/VFileInput */ "./node_modules/vuetify/lib/components/VFileInput/index.js");
/* harmony import */ var vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! vuetify/lib/components/VForm */ "./node_modules/vuetify/lib/components/VForm/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! vuetify/lib/components/VImg */ "./node_modules/vuetify/lib/components/VImg/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! vuetify/lib/components/VSwitch */ "./node_modules/vuetify/lib/components/VSwitch/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");
/* harmony import */ var vuetify_lib_components_VTextarea__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! vuetify/lib/components/VTextarea */ "./node_modules/vuetify/lib/components/VTextarea/index.js");
/* harmony import */ var vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! vuetify/lib/components/VToolbar */ "./node_modules/vuetify/lib/components/VToolbar/index.js");






/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _FormProduct_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _FormProduct_vue_vue_type_template_id_4734cf65_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _FormProduct_vue_vue_type_template_id_4734cf65_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "4734cf65",
  null
  
)

/* vuetify-loader */























_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_4___default()(component, {VAutocomplete: vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_5__["VAutocomplete"],VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_6__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_7__["VCard"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_7__["VCardText"],VChip: vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_8__["VChip"],VChipGroup: vuetify_lib_components_VChipGroup__WEBPACK_IMPORTED_MODULE_9__["VChipGroup"],VCol: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__["VCol"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_11__["VDialog"],VFileInput: vuetify_lib_components_VFileInput__WEBPACK_IMPORTED_MODULE_12__["VFileInput"],VForm: vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_13__["VForm"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_14__["VIcon"],VImg: vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_15__["VImg"],VRow: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__["VRow"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_16__["VSelect"],VSimpleTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_17__["VSimpleTable"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__["VSpacer"],VSwitch: vuetify_lib_components_VSwitch__WEBPACK_IMPORTED_MODULE_18__["VSwitch"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_19__["VTextField"],VTextarea: vuetify_lib_components_VTextarea__WEBPACK_IMPORTED_MODULE_20__["VTextarea"],VToolbar: vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_21__["VToolbar"],VToolbarItems: vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_21__["VToolbarItems"],VToolbarTitle: vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_21__["VToolbarTitle"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/product/list/FormProduct.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/product/list/FormProduct.vue?vue&type=script&lang=js&":
/*!*********************************************************************************************!*\
  !*** ./resources/js/components/admin/product/list/FormProduct.vue?vue&type=script&lang=js& ***!
  \*********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./FormProduct.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/product/list/FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css&":
/*!*****************************************************************************************************************************!*\
  !*** ./resources/js/components/admin/product/list/FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css& ***!
  \*****************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_style_index_0_id_4734cf65_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/style-loader!../../../../../../node_modules/css-loader??ref--5-1!../../../../../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../node_modules/postcss-loader/src??ref--5-2!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css& */ "./node_modules/style-loader/index.js!./node_modules/css-loader/index.js?!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/postcss-loader/src/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=style&index=0&id=4734cf65&scoped=true&lang=css&");
/* harmony import */ var _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_style_index_0_id_4734cf65_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_style_index_0_id_4734cf65_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_style_index_0_id_4734cf65_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_style_index_0_id_4734cf65_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_style_loader_index_js_node_modules_css_loader_index_js_ref_5_1_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_postcss_loader_src_index_js_ref_5_2_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_style_index_0_id_4734cf65_scoped_true_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ "./resources/js/components/admin/product/list/FormProduct.vue?vue&type=template&id=4734cf65&scoped=true&":
/*!***************************************************************************************************************!*\
  !*** ./resources/js/components/admin/product/list/FormProduct.vue?vue&type=template&id=4734cf65&scoped=true& ***!
  \***************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_template_id_4734cf65_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./FormProduct.vue?vue&type=template&id=4734cf65&scoped=true& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/FormProduct.vue?vue&type=template&id=4734cf65&scoped=true&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_template_id_4734cf65_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_FormProduct_vue_vue_type_template_id_4734cf65_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);