(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[16],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/Lead.vue?vue&type=script&lang=js&":
/*!***************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/Lead.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue-loading-overlay */ "./node_modules/vue-loading-overlay/dist/vue-loading.min.js");
/* harmony import */ var vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuedraggable */ "./node_modules/vuedraggable/dist/vuedraggable.common.js");
/* harmony import */ var vuedraggable__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vuedraggable__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _FormOrderNew_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./FormOrderNew.vue */ "./resources/js/components/admin/order/list/FormOrderNew.vue");
/* harmony import */ var vue_underscore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vue-underscore */ "./node_modules/vue-underscore/index.js");
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      details_item: window.account_setting.conversion_setting.details_item,
      order_employ_list: window.account_setting.conversion_setting.conversion_employ,
      order_status_list: window.account_setting.conversion_setting.conversion_status_setting,
      filter_default: [],
      order_status: [],
      result_status: {},
      fullPage: true,
      all_tag: window.account_setting.conversion_setting.all_tag,
      singleExpand: true,
      expanded: [],
      dialog_delelte: false,
      reason: '',
      filter_text: ['text', 'textarea', 'link'],
      totalDesserts: 0,
      hide_column: [],
      image_zoom: '',
      new_comment: '',
      zoomfull: false,
      dialog: false,
      desserts: [],
      search: '',
      sortBy: 'id',
      draw: 0,
      sortDesc: true,
      filter_apply: {
        order_date: {
          from: null,
          to: null
        },
        tag: [],
        status: []
      },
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
    order_status: function order_status(newvl) {
      var self = this;
      this.filter_apply.status = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].map(newvl, function (vl) {
        return self.order_status_list[vl].value;
      });
    },
    headers: function headers(newValue) {
      var savecookie = [];
      $.each(newValue, function (i, h) {
        savecookie.push(h.value);
      });
      localStorage[window.account_setting.account_id + 'user_header_cookie_order_lead'] = JSON.stringify(savecookie);
    },
    draw: {
      handler: function handler() {
        var _this = this;

        this.loadData().then(function (data) {
          _this.phone_data = data.phone_data;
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
          self.drawTable();
        }, 500);
      },
      deep: true
    },
    filter_apply: {
      handler: function handler() {
        var self = this;
        this.drawTable();
      },
      deep: true
    },
    options: {
      handler: function handler() {
        this.drawTable();
      },
      deep: true
    }
  },
  mounted: function mounted() {},
  methods: {
    addComment: function addComment(item) {
      var content = item.new_comment;

      if (content == '') {
        return false;
      }

      var self = this;
      this.axios.post('/admin/orderconversion/addcomment', {
        content: content,
        id: item.id
      }).then(function (response) {
        item.order_note = response.data;
        item.new_comment = '';
      });
      return false;
    },
    quickupdate: function quickupdate(item, type) {
      var self = this;
      this.axios.post('/admin/orderconversion/quickupdate', {
        item: item,
        type: type
      }).then(function (response) {
        self.$toastr.s('Đã cập nhật');
        self.drawTable();
      });
    },
    dbclickEvent: function dbclickEvent(event, _ref) {
      var item = _ref.item;

      if (!item.order_id) {
        this.createOrder(item);
      }
    },
    removeSelected: function removeSelected() {
      var self = this;
      this.dialog_delelte = false;
      this.reason_delete = '';

      var selected_id_delete = vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].map(this.selected, function (slt) {
        return slt.id;
      });

      this.axios.post('/admin/orderconversion/removemany', {
        deleted_ids: selected_id_delete
      }).then(function (response) {
        self.$toastr.s('Xoá thành công');
        self.drawTable();
      });
    },
    applyfilter: function applyfilter() {
      this.drawTable();
    },
    confirmRemove: function confirmRemove() {
      this.dialog_delelte = true;
    },
    deleteItem: function deleteItem(item) {
      if (confirm('Xác nhận xoá')) {
        var id = item.id;
        var self = this;
        this.axios["delete"]('/admin/orderconversion/remove/' + id).then(function (response) {
          self.$toastr.s('Xoá thành công');
          self.drawTable();
        });
      }
    },
    createOrder: function createOrder(item) {
      this.$refs.order_form.setData();
      this.$refs.order_form.show();
      this.$refs.order_form.setOrderConversionData(item);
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
    drawTable: function drawTable() {
      this.draw = this.draw + 1;
    },
    isJson: function isJson(str) {
      try {
        JSON.parse(str);
      } catch (e) {
        return false;
      }

      return true;
    },
    loadData: function loadData() {
      var _this2 = this;

      this.loading = true;
      var self = this;
      return new Promise(function (resolve, reject) {
        var _this2$options = _this2.options,
            sortBy = _this2$options.sortBy,
            sortDesc = _this2$options.sortDesc,
            page = _this2$options.page,
            itemsPerPage = _this2$options.itemsPerPage;
        var filter_apply = _this2.filter_apply;
        _this2.options['filter_apply'] = filter_apply;
        _this2.options['search'] = _this2.search;
        localStorage[window.account_setting.account_id + 'filter_save_cookie_lead'] = JSON.stringify(_this2.options);

        _this2.axios.post('/admin/orderconversion/list', _this2.options).then(function (response) {
          self.loading = false;
          var items = response.data.items;
          var total = response.data.total;
          var phone_data = response.data.phone_data;
          self.result_status = response.data.result_status;

          vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].each(items, function (item) {
            item.customer_phone = '0' + item.customer_phone;
            item.new_comment = '';
            item.order_note = item.order_note == '' || item.order_note == null ? [] : self.isJson(item.order_note) ? JSON.parse(item.order_note) : [{
              content: item.order_note,
              user_name: '',
              created: ''
            }];
          });

          resolve({
            items: items,
            total: total,
            phone_data: phone_data
          });
        })["catch"](function (error) {// alert('Xảy ra lỗi  load lại page')
        });
      });
    }
  },
  components: {
    'form-order': _FormOrderNew_vue__WEBPACK_IMPORTED_MODULE_2__["default"],
    Loading: vue_loading_overlay__WEBPACK_IMPORTED_MODULE_0___default.a
  },
  created: function created() {
    $('body').on('drawTable', function () {
      self.drawTable();
    });
    var self = this;
    this.headers = window.account_setting.conversion_setting.conversion_setting_header;
    var result_status = {};

    vue_underscore__WEBPACK_IMPORTED_MODULE_3__["_"].each(window.account_setting.conversion_setting.conversion_status_setting, function (status) {
      self.result_status['total_status_' + status.value] = 0;
    });

    var savecookie = localStorage[window.account_setting.account_id + 'user_header_cookie_order_lead'];

    if (savecookie != null && savecookie != '[]') {
      savecookie = JSON.parse(savecookie);
      var header = [];
      var hide_header = [];
      $.each(this.headers, function (key, item) {
        if (savecookie.includes(item.value)) {
          header.push(item);
        } else {
          hide_header.push(item);
        }
      });
      this.headers = header;
      this.hide_column = hide_header;
    }

    var filter_cookie = localStorage[window.account_setting.account_id + 'filter_save_cookie_lead'];

    if (filter_cookie) {
      this.filter_apply = JSON.parse(filter_cookie).filter_apply;
      this.search = JSON.parse(filter_cookie).search;
    }
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/Lead.vue?vue&type=template&id=06c622d1&":
/*!*******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/admin/order/list/Lead.vue?vue&type=template&id=06c622d1& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************/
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
            attrs: { persistent: "", "max-width": "290" },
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
                _c(
                  "v-card-actions",
                  [
                    _c("v-spacer"),
                    _vm._v(" "),
                    _c(
                      "v-btn",
                      {
                        attrs: { color: "green darken-1", text: "" },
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
                        attrs: { color: "green darken-1", text: "" },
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
                "dblclick:row": _vm.dbclickEvent
              },
              scopedSlots: _vm._u([
                {
                  key: "item.detail_order",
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
                              _c(
                                "v-list",
                                { attrs: { dense: "" } },
                                [
                                  _c("v-subheader", [
                                    _vm._v("Thông tin đơn hàng")
                                  ]),
                                  _vm._v(" "),
                                  _vm._l(_vm.details_item, function(dt, k) {
                                    return _c(
                                      "v-list-item",
                                      { key: k },
                                      [
                                        _c(
                                          "v-list-item-content",
                                          [
                                            _c("v-list-item-title", [
                                              _vm._v(_vm._s(dt.text))
                                            ]),
                                            _vm._v(" "),
                                            _c("v-list-item-subtitle", [
                                              _vm._v(_vm._s(item[dt.value]))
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
                  key: "item.action",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      !item.order_id
                        ? _c(
                            "v-icon",
                            {
                              staticClass: "mr-2",
                              on: {
                                click: function($event) {
                                  return _vm.createOrder(item)
                                }
                              }
                            },
                            [
                              _vm._v(
                                "\n\t\t\t\t       mdi-share-outline\n\t\t\t\t      "
                              )
                            ]
                          )
                        : _vm._e()
                    ]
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
                          class:
                            _vm.phone_data[item.customer_phone] > 1
                              ? "red--text"
                              : ""
                        },
                        [_vm._v(_vm._s(item.customer_phone))]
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
                          items: _vm.order_status_list,
                          "item-text": "label",
                          dense: "",
                          "hide-details": "",
                          outlined: ""
                        },
                        on: {
                          change: function($event) {
                            return _vm.quickupdate(item, "status")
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
                },
                {
                  key: "item.link",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _c(
                        "a",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: item.link,
                              expression: "item.link"
                            }
                          ],
                          attrs: { href: item.link, target: "_blank" }
                        },
                        [_vm._v("Link")]
                      )
                    ]
                  }
                },
                {
                  key: "item.order_note",
                  fn: function(ref) {
                    var item = ref.item
                    return [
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
                              _c("v-card-title", [_vm._v("Ghi chú")]),
                              _vm._v(" "),
                              _c(
                                "v-card-text",
                                [
                                  _c(
                                    "v-form",
                                    {
                                      on: {
                                        submit: function($event) {
                                          $event.preventDefault()
                                          return _vm.addComment(item)
                                        }
                                      }
                                    },
                                    [
                                      _c("v-text-field", {
                                        model: {
                                          value: item.new_comment,
                                          callback: function($$v) {
                                            _vm.$set(item, "new_comment", $$v)
                                          },
                                          expression: "item.new_comment"
                                        }
                                      })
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
                                    "v-timeline",
                                    {
                                      directives: [
                                        {
                                          name: "show",
                                          rawName: "v-show",
                                          value: item.order_note.length > 0,
                                          expression:
                                            "item.order_note.length > 0"
                                        }
                                      ]
                                    },
                                    _vm._l(item.order_note, function(
                                      note,
                                      key
                                    ) {
                                      return _c(
                                        "v-timeline-item",
                                        {
                                          key: key,
                                          attrs: { small: "", right: "" }
                                        },
                                        [
                                          _c(
                                            "span",
                                            {
                                              attrs: { slot: "opposite" },
                                              slot: "opposite"
                                            },
                                            [
                                              _vm._v(
                                                _vm._s(
                                                  note.user_name +
                                                    " " +
                                                    note.created
                                                )
                                              )
                                            ]
                                          ),
                                          _vm._v(" "),
                                          _c(
                                            "v-card",
                                            { staticClass: "elevation-2" },
                                            [
                                              _c("v-card-text", {
                                                staticClass: "padding",
                                                domProps: {
                                                  innerHTML: _vm._s(
                                                    note.content
                                                  )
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
                    ]
                  }
                },
                {
                  key: "item.employ",
                  fn: function(ref) {
                    var item = ref.item
                    return [
                      _c("v-select", {
                        attrs: {
                          items: _vm.order_employ_list,
                          label: "Nhân viên",
                          "item-text": "label",
                          dense: "",
                          "hide-details": "",
                          outlined: ""
                        },
                        on: {
                          change: function($event) {
                            return _vm.quickupdate(item, "employ")
                          }
                        },
                        model: {
                          value: item.employ,
                          callback: function($$v) {
                            _vm.$set(item, "employ", $$v)
                          },
                          expression: "item.employ"
                        }
                      })
                    ]
                  }
                },
                {
                  key: "top",
                  fn: function() {
                    return [
                      _c(
                        "v-card-text",
                        [
                          _c(
                            "v-btn-toggle",
                            {
                              attrs: { borderless: "", multiple: "" },
                              model: {
                                value: _vm.order_status,
                                callback: function($$v) {
                                  _vm.order_status = $$v
                                },
                                expression: "order_status"
                              }
                            },
                            _vm._l(_vm.order_status_list, function(stt) {
                              return _c(
                                "v-btn",
                                {
                                  key: stt.value,
                                  attrs: {
                                    color: "primary",
                                    dense: "",
                                    text: ""
                                  }
                                },
                                [
                                  _vm._v(
                                    "\n\t\t\t\t\t             " +
                                      _vm._s(
                                        stt.label +
                                          " (" +
                                          _vm.result_status[
                                            "total_status_" + stt.value
                                          ] +
                                          ")"
                                      ) +
                                      "\n\t\t\t\t          \t"
                                  )
                                ]
                              )
                            }),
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
                                [
                                  _c("v-icon", { attrs: { dark: "" } }, [
                                    _vm._v("mdi-delete")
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
                                            [
                                              _c(
                                                "v-col",
                                                { attrs: { cols: "4" } },
                                                [
                                                  _c("v-text-field", {
                                                    attrs: {
                                                      label: "Từ ngày",
                                                      type: "date"
                                                    },
                                                    model: {
                                                      value:
                                                        _vm.filter_apply
                                                          .order_date.from,
                                                      callback: function($$v) {
                                                        _vm.$set(
                                                          _vm.filter_apply
                                                            .order_date,
                                                          "from",
                                                          $$v
                                                        )
                                                      },
                                                      expression:
                                                        "filter_apply.order_date.from"
                                                    }
                                                  }),
                                                  _vm._v(" "),
                                                  _c("v-text-field", {
                                                    attrs: {
                                                      label: "Đến ngày",
                                                      type: "date"
                                                    },
                                                    model: {
                                                      value:
                                                        _vm.filter_apply
                                                          .order_date.to,
                                                      callback: function($$v) {
                                                        _vm.$set(
                                                          _vm.filter_apply
                                                            .order_date,
                                                          "to",
                                                          $$v
                                                        )
                                                      },
                                                      expression:
                                                        "filter_apply.order_date.to"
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
                                                  _c("v-autocomplete", {
                                                    attrs: {
                                                      items: _vm.all_tag,
                                                      chips: "",
                                                      "small-chips": "",
                                                      label: "Tag",
                                                      multiple: ""
                                                    },
                                                    model: {
                                                      value:
                                                        _vm.filter_apply.tag,
                                                      callback: function($$v) {
                                                        _vm.$set(
                                                          _vm.filter_apply,
                                                          "tag",
                                                          $$v
                                                        )
                                                      },
                                                      expression:
                                                        "filter_apply.tag"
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
                                                  _c("v-autocomplete", {
                                                    attrs: {
                                                      items:
                                                        _vm.order_status_list,
                                                      chips: "",
                                                      "item-text": "label",
                                                      "item-value": "value",
                                                      "small-chips": "",
                                                      label: "Trạng thái",
                                                      multiple: ""
                                                    },
                                                    model: {
                                                      value:
                                                        _vm.filter_apply.status,
                                                      callback: function($$v) {
                                                        _vm.$set(
                                                          _vm.filter_apply,
                                                          "status",
                                                          $$v
                                                        )
                                                      },
                                                      expression:
                                                        "filter_apply.status"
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
                                                      attrs: {
                                                        color: "primary",
                                                        dark: ""
                                                      }
                                                    },
                                                    [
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
                          _c("v-spacer"),
                          _vm._v(" "),
                          _c("v-text-field", {
                            attrs: {
                              "append-icon": "mdi-magnify",
                              label:
                                "Tìm kiếm nhanh(Mã đơn,Sản phẩm,Số ĐT,Tên khách hàng)",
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

/***/ "./resources/js/components/admin/order/list/Lead.vue":
/*!***********************************************************!*\
  !*** ./resources/js/components/admin/order/list/Lead.vue ***!
  \***********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Lead_vue_vue_type_template_id_06c622d1___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lead.vue?vue&type=template&id=06c622d1& */ "./resources/js/components/admin/order/list/Lead.vue?vue&type=template&id=06c622d1&");
/* harmony import */ var _Lead_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Lead.vue?vue&type=script&lang=js& */ "./resources/js/components/admin/order/list/Lead.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VAutocomplete */ "./node_modules/vuetify/lib/components/VAutocomplete/index.js");
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VBtnToggle__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VBtnToggle */ "./node_modules/vuetify/lib/components/VBtnToggle/index.js");
/* harmony import */ var vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VCard */ "./node_modules/vuetify/lib/components/VCard/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VDataTable */ "./node_modules/vuetify/lib/components/VDataTable/index.js");
/* harmony import */ var vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VDialog */ "./node_modules/vuetify/lib/components/VDialog/index.js");
/* harmony import */ var vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VForm */ "./node_modules/vuetify/lib/components/VForm/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! vuetify/lib/components/VList */ "./node_modules/vuetify/lib/components/VList/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! vuetify/lib/components/VSelect */ "./node_modules/vuetify/lib/components/VSelect/index.js");
/* harmony import */ var vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! vuetify/lib/components/VSubheader */ "./node_modules/vuetify/lib/components/VSubheader/index.js");
/* harmony import */ var vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! vuetify/lib/components/VTextField */ "./node_modules/vuetify/lib/components/VTextField/index.js");
/* harmony import */ var vuetify_lib_components_VTimeline__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! vuetify/lib/components/VTimeline */ "./node_modules/vuetify/lib/components/VTimeline/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Lead_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Lead_vue_vue_type_template_id_06c622d1___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Lead_vue_vue_type_template_id_06c622d1___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */




























_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VAutocomplete: vuetify_lib_components_VAutocomplete__WEBPACK_IMPORTED_MODULE_4__["VAutocomplete"],VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__["VBtn"],VBtnToggle: vuetify_lib_components_VBtnToggle__WEBPACK_IMPORTED_MODULE_6__["VBtnToggle"],VCard: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_7__["VCard"],VCardActions: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_7__["VCardActions"],VCardText: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_7__["VCardText"],VCardTitle: vuetify_lib_components_VCard__WEBPACK_IMPORTED_MODULE_7__["VCardTitle"],VCol: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VCol"],VContainer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VContainer"],VDataTable: vuetify_lib_components_VDataTable__WEBPACK_IMPORTED_MODULE_9__["VDataTable"],VDialog: vuetify_lib_components_VDialog__WEBPACK_IMPORTED_MODULE_10__["VDialog"],VForm: vuetify_lib_components_VForm__WEBPACK_IMPORTED_MODULE_11__["VForm"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_12__["VIcon"],VList: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__["VList"],VListItem: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__["VListItem"],VListItemContent: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__["VListItemContent"],VListItemGroup: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__["VListItemGroup"],VListItemSubtitle: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__["VListItemSubtitle"],VListItemTitle: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_13__["VListItemTitle"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_14__["VMenu"],VRow: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VRow"],VSelect: vuetify_lib_components_VSelect__WEBPACK_IMPORTED_MODULE_15__["VSelect"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_8__["VSpacer"],VSubheader: vuetify_lib_components_VSubheader__WEBPACK_IMPORTED_MODULE_16__["VSubheader"],VTextField: vuetify_lib_components_VTextField__WEBPACK_IMPORTED_MODULE_17__["VTextField"],VTimeline: vuetify_lib_components_VTimeline__WEBPACK_IMPORTED_MODULE_18__["VTimeline"],VTimelineItem: vuetify_lib_components_VTimeline__WEBPACK_IMPORTED_MODULE_18__["VTimelineItem"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/admin/order/list/Lead.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/admin/order/list/Lead.vue?vue&type=script&lang=js&":
/*!************************************************************************************!*\
  !*** ./resources/js/components/admin/order/list/Lead.vue?vue&type=script&lang=js& ***!
  \************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Lead_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./Lead.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/Lead.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Lead_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/admin/order/list/Lead.vue?vue&type=template&id=06c622d1&":
/*!******************************************************************************************!*\
  !*** ./resources/js/components/admin/order/list/Lead.vue?vue&type=template&id=06c622d1& ***!
  \******************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Lead_vue_vue_type_template_id_06c622d1___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./Lead.vue?vue&type=template&id=06c622d1& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/admin/order/list/Lead.vue?vue&type=template&id=06c622d1&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Lead_vue_vue_type_template_id_06c622d1___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Lead_vue_vue_type_template_id_06c622d1___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);