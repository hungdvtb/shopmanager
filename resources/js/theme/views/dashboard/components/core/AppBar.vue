<template>
  <v-app-bar
    id="app-bar"
    absolute
    app
    dense

    color="transparent"
    flat
    height="75"
  >
    <v-btn
      class="mr-3"
      elevation="1"
      fab
      small
      color="primary"
      dark
      @click="setDrawer(!drawer)"
    >
      <v-icon v-if="value">
        mdi-view-quilt
      </v-icon>

      <v-icon v-else>
        mdi-dots-vertical
      </v-icon>
    </v-btn>

    <v-toolbar-title
      class="hidden-sm-and-down font-weight-light"
      v-text="$route.name"
    />
    <v-chip class="ma-2" color="primary">
      <v-icon left>
        mdi-account-box
      </v-icon>
      {{current_account.account_name}}
    </v-chip>
    <v-chip class="ma-2" color="primary">
    <vue-countdown-timer
      v-if="current_account.end_time"
      :start-time="today"
      :end-time="current_account.end_time"
      >
      <template slot="start-label" slot-scope="scope">
        Tài khoản hêt hạn trong:
      </template>

      <template slot="countdown" slot-scope="scope">
        <span>{{scope.props.days}}</span> Ngày
        <span>{{scope.props.hours}}</span>  Giờ
        <span>{{scope.props.minutes}}</span> Phút
        <span>{{scope.props.seconds}}</span>
      </template>
    </vue-countdown-timer>
  </v-chip>
      <v-chip class="ma-2" color="primary">
          Người dùng: {{data_account.total_user}}/{{data_account.max_user}}
      </v-chip>
      <v-chip class="ma-2" color="primary">
          Đơn hàng: {{data_account.total_order}}/{{data_account.max_order}}
      </v-chip>
    <v-spacer /> 
		<v-btn
        class="ma-2"
        color="primary"
        dark   href="https://www.youtube.com/watch?v=xE10zOdEAXA&list=PL9O0QBCHDSnc0dBOHxbY8B-qgKnh4v5AO" target="_blank"
      >
        Youtube
        <v-icon
          dark
          right
        >
          mdi-youtube
        </v-icon>
      </v-btn>
		<v-chip class="ma-2" color="primary"><span>Zalo: 0364 697 093</span></v-chip>
      <v-chip class="ma-2" color="primary">
          <span>Tài liệu</span>
      <v-menu
          bottom
          left
          offset-y
          origin="top right"
          transition="scale-transition"
      >
          <template v-slot:activator="{ attrs, on }">

              <v-btn
                  fab
                  min-width="0"
                  text dark
                  v-bind="attrs"
                  v-on="on"
              >

                  <v-icon>mdi-file-download</v-icon>

              </v-btn>

          </template>

          <v-list
              :tile="false"
              nav
          >
              <div>
                  <app-bar-item
                      v-for="(n, i) in link_download"
                      :key="`item-${i}`"
                  >
                      <a v-bind:href="n.link">{{n.text}}</a>
                  </app-bar-item>
              </div>
          </v-list>
      </v-menu>
      </v-chip>
     <v-chip class="ma-2" color="primary">
      <span>{{current_user.name}}</span>
      <v-menu
      bottom
      left
      offset-y
      origin="top right"
      transition="scale-transition"
    >
      <template v-slot:activator="{ attrs, on }">

        <v-btn
            fab
          min-width="0"
          text dark
          v-bind="attrs"
          v-on="on"
        >

          <v-icon>mdi-account</v-icon>

        </v-btn>

      </template>

      <v-list
        :tile="false"
        nav
      >
        <div>
          <app-bar-item
            v-for="(n, i) in links_user"
            :key="`item-${i}`"
          >
            <a v-bind:href="n.link">{{n.text}}</a>
          </app-bar-item>
        </div>
      </v-list>
    </v-menu>

    </v-chip>


  </v-app-bar>
</template>

<script>
  // Components
  import { VHover, VListItem } from 'vuetify/lib'

  // Utilities
  import { mapState, mapMutations } from 'vuex'

  export default {
    name: 'DashboardCoreAppBar',

    components: {
      AppBarItem: {
        render (h) {
          return h(VHover, {
            scopedSlots: {
              default: ({ hover }) => {
                return h(VListItem, {
                  attrs: this.$attrs,
                  class: {
                    'black--text': !hover,
                    'white--text secondary elevation-12': hover,
                  },
                  props: {
                    activeClass: '',
                    dark: hover,
                    link: true,
                    ...this.$attrs,
                  },
                }, this.$slots.default)
              },
            },
          })
        },
      },
    },

    props: {
      value: {
        type: Boolean,
        default: false,
      },
    },

    data: () => ({
      today: '',

      data_account: window.account_setting.data_account,
      current_user: window.account_setting.current_user,
      current_account: window.account_setting.account_info,
        link_download: [
            {
                link: 'https://hungdv01.s3-ap-southeast-1.amazonaws.com/BA%CC%89NG-THO%CC%82%CC%81NG-KE%CC%82-LA%CC%83I-LO%CC%82%CC%83-MA%CC%82%CC%83U.xlsx',
                text: 'Bảng thống kê mẫu'
            }

        ],
      links_user: [
        {
          link: '/logout',
          text: 'Đăng xuất'
        },
        {
          link: '/?change_account=1',
          text: 'Đổi tài khoản'
        }
      ],
    }),

    created: function(){
      var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
    var yyyy = today.getFullYear();

    today = yyyy + '/' + mm + '/' + dd;
    this.today = today;
    },
    computed: {
      ...mapState(['drawer']),
    },

    methods: {
      ...mapMutations({
        setDrawer: 'SET_DRAWER',
      }),
    },
  }
</script>
