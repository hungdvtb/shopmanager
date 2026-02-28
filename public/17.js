(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[17],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=script&lang=js&":
/*!***************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuedraggable */ "./node_modules/vuedraggable/dist/vuedraggable.common.js");
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vuedraggable__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _FormProduct_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./FormProduct.vue */ "./resources/js/components/admin/product/list/FormProduct.vue");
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
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      attribute_link: window.account_setting.attribute_link_product,
      import_dialog: false,
      export_columns: {},
      reason: '',
      file_import: null,
      fullPage: true,
      singleExpand: true,
      placeholder_image: '/image/placeholder.png',
      expanded: [],
      filter_text: ['text', 'textarea', 'link'],
      totalDesserts: 0,
      hide_column: [],
      image_zoom: '',
      zoomfull: false,
      dialog: false,
      desserts: [],
      search: '',
      sortBy: 'id',
      draw: 0,
      dialog_delelte: false,
      sortDesc: true,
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
      localStorage[window.account_setting.account_id + 'user_header_cookie'] = JSON.stringify(savecookie);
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
  mounted: function mounted() {},
  methods: {
    confirmRemove: function confirmRemove() {
      this.dialog_delelte = true;
    },
    importdata: function importdata() {
      var self = this;
      var data_import = this.file_import;

      if (!data_import) {
        return false;
      }

      var data = new FormData();
      data.append('file', data_import);
      this.isLoading = true;
      self.axios.post('/admin/product/importdata', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }).then(function (response) {
        if (!response.data.error) {
          self.$toastr.s('Import thành công');
          self.import_dialog = false;
          self.drawTable();
          self.isLoading = false;
        } else {
          self.$toastr.w(response.data.message);
          self.isLoading = false;
        }
      })["catch"](function (error) {
        self.$toastr.w(error.response.data.message);
        self.isLoading = false;
      });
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
        this.axios["delete"]('/admin/product/remove/' + id).then(function (response) {
          self.drawTable();
        });
      }
    },
    dbclickEvent: function dbclickEvent(event, _ref) {
      var item = _ref.item;
      this.editItem(item);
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
      this.draw = this.draw + 1;
    },
    removeSelected: function removeSelected() {
      var self = this;
      this.dialog_delelte = false;
      this.reason = '';

      var selected_id_delete = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].map(this.selected, function (slt) {
        return slt.id;
      });

      this.axios.post('/admin/product/removemany', {
        deleted_ids: selected_id_delete
      }).then(function (response) {
        self.$toastr.s('Xoá thành công');
        self.selected = [];
        self.drawTable();
      });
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
        localStorage[window.account_setting.account_id + 'filter_save_cookie_product'] = JSON.stringify(_this3.options);

        _this3.axios.post('/admin/product/list', _this3.options).then(function (response) {
          self.loading = false;
          var items = response.data.items;
          var total = response.data.total;
          self.convertDataAttribute(items);
          resolve({
            items: items,
            total: total
          });
        })["catch"](function (error) {
          console.log('Xảy ra lỗi  load lại page');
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
    'form-product': _FormProduct_vue__WEBPACK_IMPORTED_MODULE_2__["default"]
  },
  created: function created() {
    var self = this;
    this.filter_apply = JSON.parse(JSON.stringify(window.account_setting.filter_default));
    this.filter_default = JSON.parse(JSON.stringify(window.account_setting.filter_default));
    this.headers = JSON.parse(JSON.stringify(window.account_setting.product_header_default));
    var filter_cookie = localStorage[window.account_setting.account_id + 'filter_save_cookie_product'];

    var old_filter_apply_key = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].keys(this.filter_apply);

    var default_filter = this.filter_apply;
    var export_columns = JSON.parse(JSON.stringify(window.account_setting.product_header_default));

    vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].each(export_columns, function (col) {
      self.export_columns[col.text] = col.value;
    });

    if (filter_cookie) {
      var filter_apply = JSON.parse(filter_cookie).filter_apply;

      var newfilter_apply = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].keys(filter_apply);

      var diff = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].difference(newfilter_apply, old_filter_apply_key).concat(vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].difference(old_filter_apply_key, newfilter_apply));

      vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].each(diff, function (dif) {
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

    var savecookie = localStorage[window.account_setting.account_id + 'user_header_cookie'];
    $('body').on('drawTable', function () {
      self.drawTable();
    });

    if (savecookie != null && savecookie != '[]') {
      var header_with_key = JSON.parse(JSON.stringify(window.account_setting.product_header_default_with_key));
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
      localStorage[window.account_setting.account_id + 'user_header_cookie'] = JSON.stringify(save_cookie);
    }
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=template&id=59deaf49&":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=template&id=59deaf49& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************/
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
                _vm._v("Import sản phẩm")
              ]),
              _vm._v(" "),
              _c("v-divider"),
              _vm._v(" "),
              _c(
                "v-card-text",
                [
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
      _c("form-product", { ref: "product_form" }),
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
              "show-expand": "",
              "single-expand": _vm.singleExpand,
              expanded: _vm.expanded,
              "show-select": "",
              search: _vm.search,
              "sort-by": _vm.sortBy,
              "sort-desc": _vm.sortDesc,
              "server-items-length": _vm.totalDesserts,
              loading: _vm.loading,
              "fixed-header": "",
              height: "calc(100vh - 250px)",
              "footer-props": {
                itemsPerPageOptions: [50, 100, 500, 1000, 5000, 10000]
              }
            },
            on: {
              "update:options": function($event) {
                _vm.options = $event
              },
              "update:expanded": function($event) {
                _vm.expanded = $event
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
                      [_vm._v("\n\t\t\t\t        mdi-pencil\n\t\t\t\t      ")]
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
                      [_vm._v("\n\t\t\t\t        mdi-delete\n\t\t\t      \t")]
                    )
                  ]
                }
              },
              {
                key: "expanded-item",
                fn: function(ref) {
                  var headers = ref.headers
                  var item = ref.item
                  return [
                    _c("td", { attrs: { colspan: headers.length } }, [
                      item.child_sku_data.length > 0
                        ? _c(
                            "div",
                            [
                              _c("h6", { staticClass: "text-h6" }, [
                                _vm._v("Sản phẩm con")
                              ]),
                              _vm._v(" "),
                              _c("v-simple-table", {
                                attrs: { "fixed-header": "", height: "300px" },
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
                                                { staticClass: "text-left" },
                                                [_vm._v("Tên sản phẩm")]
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
                                                [_vm._v("Giá nhập")]
                                              ),
                                              _vm._v(" "),
                                              _c(
                                                "th",
                                                { staticClass: "text-left" },
                                                [_vm._v("Giá bán")]
                                              )
                                            ])
                                          ]),
                                          _vm._v(" "),
                                          _c(
                                            "tbody",
                                            _vm._l(
                                              item.child_sku_data,
                                              function(el, key) {
                                                return _c("tr", { key: key }, [
                                                  _c("td", [
                                                    _vm._v(_vm._s(el.name))
                                                  ]),
                                                  _vm._v(" "),
                                                  _c("td", [
                                                    _vm._v(_vm._s(el.sku))
                                                  ]),
                                                  _vm._v(" "),
                                                  _c("td", [
                                                    _vm._v(
                                                      _vm._s(el.base_price)
                                                    )
                                                  ]),
                                                  _vm._v(" "),
                                                  _c("td", [
                                                    _vm._v(
                                                      _vm._s(el.sale_price)
                                                    )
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
                                  ],
                                  null,
                                  true
                                )
                              }),
                              _vm._v(" "),
                              _c("br"),
                              _vm._v(" "),
                              _c("br")
                            ],
                            1
                          )
                        : _vm._e()
                    ])
                  ]
                }
              },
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
                            attrs: { href: item.link_source, target: "_blank" }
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
                key: "item.links",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _c(
                      "v-menu",
                      {
                        attrs: {
                          "min-width": "300px",
                          "max-height": "500px",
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
                                        "\n                                Chi tiết\n                            "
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
                            _c(
                              "v-list",
                              { attrs: { dense: "" } },
                              [
                                _c("v-subheader", [_vm._v("Links SP")]),
                                _vm._v(" "),
                                _vm._l(_vm.attribute_link, function(attr, k) {
                                  return _c(
                                    "v-list-item",
                                    { key: k },
                                    [
                                      _c(
                                        "v-list-item-content",
                                        [
                                          _c("v-list-item-title", [
                                            _vm._v(_vm._s(attr.attribute_label))
                                          ]),
                                          _vm._v(" "),
                                          _c("v-list-item-subtitle", [
                                            item[attr.attribute_code]
                                              ? _c(
                                                  "a",
                                                  {
                                                    attrs: {
                                                      href:
                                                        item[
                                                          attr.attribute_code
                                                        ],
                                                      target: "_blank"
                                                    }
                                                  },
                                                  [_vm._v("Link")]
                                                )
                                              : _vm._e()
                                          ])
                                        ],
                                        1
                                      )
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
                  ]
                }
              },
              {
                key: "item.base_price",
                fn: function(ref) {
                  var item = ref.item
                  return [
                    _vm._v(
                      "\n\t   \t\t\t\t " +
                        _vm._s(
                          item.base_price
                            ? item.base_price
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                            : ""
                        ) +
                        "\n\t  \t\t\t"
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
                      "\n\t   \t\t\t\t " +
                        _vm._s(
                          item.sale_price
                            ? item.sale_price
                                .toString()
                                .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "đ"
                            : ""
                        ) +
                        "\n\t  \t\t\t"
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
                                _c("span", [_vm._v("Import sản phẩm")])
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
                                                staticClass:
                                                  "border-radius-right-remove",
                                                attrs: {
                                                  small: "",
                                                  dark: _vm.selected.length > 0,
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
                                                  fields: _vm.export_columns,
                                                  name: "SP.xls"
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
                                _c("span", [_vm._v("Export sản phẩm")])
                              ]
                            ),
                            _vm._v(" "),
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
                                                            _vm.filter_default[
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
                                                                      ]["from"],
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
                                                                    type: "date"
                                                                  },
                                                                  model: {
                                                                    value:
                                                                      _vm
                                                                        .filter_default[
                                                                        attribute_data
                                                                          .attribute_code
                                                                      ]["from"],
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
                                                              key: "selection",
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
                                                            _vm.filter_default[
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
                                    attrs: { "max-width": "600", color: "#fff" }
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
                                                    staticClass: "full-height",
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
                                                              list: _vm.headers,
                                                              group:
                                                                "columnheader"
                                                            }
                                                          },
                                                          _vm._l(
                                                            _vm.headers,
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
                                                    staticClass: "full-height",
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
                              [
                                _vm._v(" "),
                                _c("span", [_vm._v("Xoá sản phẩm ")])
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
                              [_vm._v(_vm._s(_vm.getFilterLabel(value, name)))]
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
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./resources/js/components/admin/product/list/ProductListNew.vue":
/*!***********************************************************************!*\
  !*** ./resources/js/components/admin/product/list/ProductListNew.vue ***!
  \***********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ProductListNew_vue_vue_type_template_id_59deaf49___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ProductListNew.vue?vue&type=template&id=59deaf49& */ "./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=template&id=59deaf49&");
/* harmony import */ var _ProductListNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ProductListNew.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VChip */ "./node_modules/vuetify/lib/components/VChip/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VDivider */ "./node_modules/vuetify/lib/components/VDivider/index.js");
/* harmony import */ var vuetify_lib_components_VFileInput__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VFileInput */ "./node_modules/vuetify/lib/components/VFileInput/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! vuetify/lib/components/VImg */ "./node_modules/vuetify/lib/components/VImg/index.js");
/* harmony import */ var vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! vuetify/lib/components/VList */ "./node_modules/vuetify/lib/components/VList/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! vuetify/lib/components/VSubheader */ "./node_modules/vuetify/lib/components/VSubheader/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");
/* harmony import */ var vuetify_lib_components_VTooltip__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! vuetify/lib/components/VTooltip */ "./node_modules/vuetify/lib/components/VTooltip/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _ProductListNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _ProductListNew_vue_vue_type_template_id_59deaf49___WEBPACK_IMPORTED_MODULE_0__["render"],
  _ProductListNew_vue_vue_type_template_id_59deaf49___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */





























_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_4__["VBtn"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCard"],VCardActions: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardActions"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardText"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_5__["VCardTitle"],VChip: vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__["VChip"],VCol: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VCol"],VContainer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VContainer"],VDataTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_8__["VDataTable"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_9__["VDialog"],VDivider: vuetify_lib_components_VDivider__WEBPACK_IMPORTED_MODULE_10__["VDivider"],VFileInput: vuetify_lib_components_VFileInput__WEBPACK_IMPORTED_MODULE_11__["VFileInput"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_12__["VIcon"],VImg: vuetify_lib_components_VImg__WEBPACK_IMPORTED_MODULE_13__["VImg"],VList: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_14__["VList"],VListItem: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_14__["VListItem"],VListItemContent: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_14__["VListItemContent"],VListItemGroup: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_14__["VListItemGroup"],VListItemSubtitle: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_14__["VListItemSubtitle"],VListItemTitle: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_14__["VListItemTitle"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_15__["VMenu"],VRow: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VRow"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_16__["VSelect"],VSimpleTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_8__["VSimpleTable"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_7__["VSpacer"],VSubheader: vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_17__["VSubheader"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_18__["VTextField"],VTooltip: vuetify_lib_components_VTooltip__WEBPACK_IMPORTED_MODULE_19__["VTooltip"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/product/list/ProductListNew.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=script&lang=js&":
/*!************************************************************************************************!*\
  !*** ./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=script&lang=js& ***!
  \************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductListNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./ProductListNew.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductListNew_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=template&id=59deaf49&":
/*!******************************************************************************************************!*\
  !*** ./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=template&id=59deaf49& ***!
  \******************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductListNew_vue_vue_type_template_id_59deaf49___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./ProductListNew.vue?vue&type=template&id=59deaf49& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/product/list/ProductListNew.vue?vue&type=template&id=59deaf49&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductListNew_vue_vue_type_template_id_59deaf49___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductListNew_vue_vue_type_template_id_59deaf49___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);