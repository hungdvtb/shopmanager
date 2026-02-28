(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[25],{

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=script&lang=js&":
/*!***************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vuetify_lib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vuetify/lib */ "./node_modules/vuetify/lib/index.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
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
// Components
 // Utilities


/* harmony default export */ __webpack_exports__["default"] = ({
  name: 'DashboardCoreAppBar',
  components: {
    AppBarItem: {
      render: function render(h) {
        var _this = this;

        return h(vuetify_lib__WEBPACK_IMPORTED_MODULE_0__["VHover"], {
          scopedSlots: {
            "default": function _default(_ref) {
              var hover = _ref.hover;
              return h(vuetify_lib__WEBPACK_IMPORTED_MODULE_0__["VListItem"], {
                attrs: _this.$attrs,
                "class": {
                  'black--text': !hover,
                  'white--text secondary elevation-12': hover
                },
                props: _objectSpread({
                  activeClass: '',
                  dark: hover,
                  link: true
                }, _this.$attrs)
              }, _this.$slots["default"]);
            }
          }
        });
      }
    }
  },
  props: {
    value: {
      type: Boolean,
      "default": false
    }
  },
  data: function data() {
    return {
      today: '',
      data_account: window.account_setting.data_account,
      current_user: window.account_setting.current_user,
      current_account: window.account_setting.account_info,
      link_download: [{
        link: 'https://hungdv01.s3-ap-southeast-1.amazonaws.com/BA%CC%89NG-THO%CC%82%CC%81NG-KE%CC%82-LA%CC%83I-LO%CC%82%CC%83-MA%CC%82%CC%83U.xlsx',
        text: 'Bảng thống kê mẫu'
      }],
      links_user: [{
        link: '/logout',
        text: 'Đăng xuất'
      }, {
        link: '/?change_account=1',
        text: 'Đổi tài khoản'
      }]
    };
  },
  created: function created() {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!

    var yyyy = today.getFullYear();
    today = yyyy + '/' + mm + '/' + dd;
    this.today = today;
  },
  computed: _objectSpread({}, Object(vuex__WEBPACK_IMPORTED_MODULE_1__["mapState"])(['drawer'])),
  methods: _objectSpread({}, Object(vuex__WEBPACK_IMPORTED_MODULE_1__["mapMutations"])({
    setDrawer: 'SET_DRAWER'
  }))
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=template&id=ad9490ae&":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vuetify-loader/lib/loader.js??ref--10-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=template&id=ad9490ae& ***!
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
    "v-app-bar",
    {
      attrs: {
        id: "app-bar",
        absolute: "",
        app: "",
        dense: "",
        color: "transparent",
        flat: "",
        height: "75"
      }
    },
    [
      _c(
        "v-btn",
        {
          staticClass: "mr-3",
          attrs: {
            elevation: "1",
            fab: "",
            small: "",
            color: "primary",
            dark: ""
          },
          on: {
            click: function($event) {
              return _vm.setDrawer(!_vm.drawer)
            }
          }
        },
        [
          _vm.value
            ? _c("v-icon", [_vm._v("\n        mdi-view-quilt\n      ")])
            : _c("v-icon", [_vm._v("\n        mdi-dots-vertical\n      ")])
        ],
        1
      ),
      _vm._v(" "),
      _c("v-toolbar-title", {
        staticClass: "hidden-sm-and-down font-weight-light",
        domProps: { textContent: _vm._s(_vm.$route.name) }
      }),
      _vm._v(" "),
      _c(
        "v-chip",
        { staticClass: "ma-2", attrs: { color: "primary" } },
        [
          _c("v-icon", { attrs: { left: "" } }, [
            _vm._v("\n        mdi-account-box\n      ")
          ]),
          _vm._v(
            "\n      " + _vm._s(_vm.current_account.account_name) + "\n    "
          )
        ],
        1
      ),
      _vm._v(" "),
      _c(
        "v-chip",
        { staticClass: "ma-2", attrs: { color: "primary" } },
        [
          _vm.current_account.end_time
            ? _c("vue-countdown-timer", {
                attrs: {
                  "start-time": _vm.today,
                  "end-time": _vm.current_account.end_time
                },
                scopedSlots: _vm._u(
                  [
                    {
                      key: "start-label",
                      fn: function(scope) {
                        return [
                          _vm._v("\n        Tài khoản hêt hạn trong:\n      ")
                        ]
                      }
                    },
                    {
                      key: "countdown",
                      fn: function(scope) {
                        return [
                          _c("span", [_vm._v(_vm._s(scope.props.days))]),
                          _vm._v(" Ngày\n        "),
                          _c("span", [_vm._v(_vm._s(scope.props.hours))]),
                          _vm._v("  Giờ\n        "),
                          _c("span", [_vm._v(_vm._s(scope.props.minutes))]),
                          _vm._v(" Phút\n        "),
                          _c("span", [_vm._v(_vm._s(scope.props.seconds))])
                        ]
                      }
                    }
                  ],
                  null,
                  false,
                  1361279713
                )
              })
            : _vm._e()
        ],
        1
      ),
      _vm._v(" "),
      _c("v-chip", { staticClass: "ma-2", attrs: { color: "primary" } }, [
        _vm._v(
          "\n          Người dùng: " +
            _vm._s(_vm.data_account.total_user) +
            "/" +
            _vm._s(_vm.data_account.max_user) +
            "\n      "
        )
      ]),
      _vm._v(" "),
      _c("v-chip", { staticClass: "ma-2", attrs: { color: "primary" } }, [
        _vm._v(
          "\n          Đơn hàng: " +
            _vm._s(_vm.data_account.total_order) +
            "/" +
            _vm._s(_vm.data_account.max_order) +
            "\n      "
        )
      ]),
      _vm._v(" "),
      _c("v-spacer"),
      _vm._v(" "),
      _c(
        "v-btn",
        {
          staticClass: "ma-2",
          attrs: {
            color: "primary",
            dark: "",
            href:
              "https://www.youtube.com/watch?v=xE10zOdEAXA&list=PL9O0QBCHDSnc0dBOHxbY8B-qgKnh4v5AO",
            target: "_blank"
          }
        },
        [
          _vm._v("\n        Youtube\n        "),
          _c("v-icon", { attrs: { dark: "", right: "" } }, [
            _vm._v("\n          mdi-youtube\n        ")
          ])
        ],
        1
      ),
      _vm._v(" "),
      _c("v-chip", { staticClass: "ma-2", attrs: { color: "primary" } }, [
        _c("span", [_vm._v("Zalo: 0364 697 093")])
      ]),
      _vm._v(" "),
      _c(
        "v-chip",
        { staticClass: "ma-2", attrs: { color: "primary" } },
        [
          _c("span", [_vm._v("Tài liệu")]),
          _vm._v(" "),
          _c(
            "v-menu",
            {
              attrs: {
                bottom: "",
                left: "",
                "offset-y": "",
                origin: "top right",
                transition: "scale-transition"
              },
              scopedSlots: _vm._u([
                {
                  key: "activator",
                  fn: function(ref) {
                    var attrs = ref.attrs
                    var on = ref.on
                    return [
                      _c(
                        "v-btn",
                        _vm._g(
                          _vm._b(
                            {
                              attrs: {
                                fab: "",
                                "min-width": "0",
                                text: "",
                                dark: ""
                              }
                            },
                            "v-btn",
                            attrs,
                            false
                          ),
                          on
                        ),
                        [_c("v-icon", [_vm._v("mdi-file-download")])],
                        1
                      )
                    ]
                  }
                }
              ])
            },
            [
              _vm._v(" "),
              _c("v-list", { attrs: { tile: false, nav: "" } }, [
                _c(
                  "div",
                  _vm._l(_vm.link_download, function(n, i) {
                    return _c("app-bar-item", { key: "item-" + i }, [
                      _c("a", { attrs: { href: n.link } }, [
                        _vm._v(_vm._s(n.text))
                      ])
                    ])
                  }),
                  1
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
        "v-chip",
        { staticClass: "ma-2", attrs: { color: "primary" } },
        [
          _c("span", [_vm._v(_vm._s(_vm.current_user.name))]),
          _vm._v(" "),
          _c(
            "v-menu",
            {
              attrs: {
                bottom: "",
                left: "",
                "offset-y": "",
                origin: "top right",
                transition: "scale-transition"
              },
              scopedSlots: _vm._u([
                {
                  key: "activator",
                  fn: function(ref) {
                    var attrs = ref.attrs
                    var on = ref.on
                    return [
                      _c(
                        "v-btn",
                        _vm._g(
                          _vm._b(
                            {
                              attrs: {
                                fab: "",
                                "min-width": "0",
                                text: "",
                                dark: ""
                              }
                            },
                            "v-btn",
                            attrs,
                            false
                          ),
                          on
                        ),
                        [_c("v-icon", [_vm._v("mdi-account")])],
                        1
                      )
                    ]
                  }
                }
              ])
            },
            [
              _vm._v(" "),
              _c("v-list", { attrs: { tile: false, nav: "" } }, [
                _c(
                  "div",
                  _vm._l(_vm.links_user, function(n, i) {
                    return _c("app-bar-item", { key: "item-" + i }, [
                      _c("a", { attrs: { href: n.link } }, [
                        _vm._v(_vm._s(n.text))
                      ])
                    ])
                  }),
                  1
                )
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
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./resources/js/theme/views/dashboard/components/core/AppBar.vue":
/*!***********************************************************************!*\
  !*** ./resources/js/theme/views/dashboard/components/core/AppBar.vue ***!
  \***********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _AppBar_vue_vue_type_template_id_ad9490ae___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AppBar.vue?vue&type=template&id=ad9490ae& */ "./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=template&id=ad9490ae&");
/* harmony import */ var _AppBar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./AppBar.vue?vue&type=script&lang=js& */ "./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../../node_modules/vuetify-loader/lib/runtime/installComponents.js */ "./node_modules/vuetify-loader/lib/runtime/installComponents.js");
/* harmony import */ var _node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var vuetify_lib_components_VAppBar__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuetify/lib/components/VAppBar */ "./node_modules/vuetify/lib/components/VAppBar/index.js");
/* harmony import */ var vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuetify/lib/components/VBtn */ "./node_modules/vuetify/lib/components/VBtn/index.js");
/* harmony import */ var vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vuetify/lib/components/VChip */ "./node_modules/vuetify/lib/components/VChip/index.js");
/* harmony import */ var vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuetify/lib/components/VIcon */ "./node_modules/vuetify/lib/components/VIcon/index.js");
/* harmony import */ var vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vuetify/lib/components/VList */ "./node_modules/vuetify/lib/components/VList/index.js");
/* harmony import */ var vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! vuetify/lib/components/VMenu */ "./node_modules/vuetify/lib/components/VMenu/index.js");
/* harmony import */ var vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! vuetify/lib/components/VGrid */ "./node_modules/vuetify/lib/components/VGrid/index.js");
/* harmony import */ var vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! vuetify/lib/components/VToolbar */ "./node_modules/vuetify/lib/components/VToolbar/index.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _AppBar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _AppBar_vue_vue_type_template_id_ad9490ae___WEBPACK_IMPORTED_MODULE_0__["render"],
  _AppBar_vue_vue_type_template_id_ad9490ae___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* vuetify-loader */









_node_modules_vuetify_loader_lib_runtime_installComponents_js__WEBPACK_IMPORTED_MODULE_3___default()(component, {VAppBar: vuetify_lib_components_VAppBar__WEBPACK_IMPORTED_MODULE_4__["VAppBar"],VBtn: vuetify_lib_components_VBtn__WEBPACK_IMPORTED_MODULE_5__["VBtn"],VChip: vuetify_lib_components_VChip__WEBPACK_IMPORTED_MODULE_6__["VChip"],VIcon: vuetify_lib_components_VIcon__WEBPACK_IMPORTED_MODULE_7__["VIcon"],VList: vuetify_lib_components_VList__WEBPACK_IMPORTED_MODULE_8__["VList"],VMenu: vuetify_lib_components_VMenu__WEBPACK_IMPORTED_MODULE_9__["VMenu"],VSpacer: vuetify_lib_components_VGrid__WEBPACK_IMPORTED_MODULE_10__["VSpacer"],VToolbarTitle: vuetify_lib_components_VToolbar__WEBPACK_IMPORTED_MODULE_11__["VToolbarTitle"]})


/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/theme/views/dashboard/components/core/AppBar.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=script&lang=js&":
/*!************************************************************************************************!*\
  !*** ./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=script&lang=js& ***!
  \************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_AppBar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../node_modules/babel-loader/lib??ref--4-0!../../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../../node_modules/vue-loader/lib??vue-loader-options!./AppBar.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_AppBar_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=template&id=ad9490ae&":
/*!******************************************************************************************************!*\
  !*** ./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=template&id=ad9490ae& ***!
  \******************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_AppBar_vue_vue_type_template_id_ad9490ae___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../../node_modules/vuetify-loader/lib/loader.js??ref--10-0!../../../../../../../node_modules/vue-loader/lib??vue-loader-options!./AppBar.vue?vue&type=template&id=ad9490ae& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vuetify-loader/lib/loader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/theme/views/dashboard/components/core/AppBar.vue?vue&type=template&id=ad9490ae&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_AppBar_vue_vue_type_template_id_ad9490ae___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vuetify_loader_lib_loader_js_ref_10_0_node_modules_vue_loader_lib_index_js_vue_loader_options_AppBar_vue_vue_type_template_id_ad9490ae___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);