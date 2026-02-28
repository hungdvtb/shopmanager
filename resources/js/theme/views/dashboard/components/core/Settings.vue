<template>
  <div id="settings-wrapper">
    <v-card
      id="settings"
      class="py-2 px-4"
      color="rgba(0, 0, 0, .3)"
      dark
      flat
      max-height="500"
      min-width="75"
      style="position: fixed; top: 35px; right: -35px; border-radius: 8px;"
    >
      <v-icon small>
        mdi-cog
      </v-icon>
    </v-card>

    <v-menu
      v-model="menu"
      :close-on-content-click="false"
      activator="#settings"
      bottom
      content-class="v-settings"
      left
      nudge-left="8"
      offset-x
      origin="top right"
      transition="scale-transition"
    >
      <v-card
        class="text-center mb-0"
        width="600"
      >
      <v-row>
        <v-col cols="6">
            <v-card-text>
          <strong class="mb-3 d-inline-block">Màu chính</strong>

            <v-color-picker
              v-model="color" 
            ></v-color-picker>

          <v-divider class="my-4 secondary" />
          <strong class="mb-3 d-inline-block">Màu phụ</strong>

            <v-color-picker
              v-model="color2nd" 
            ></v-color-picker>

          <v-divider class="my-4 secondary" />
          <v-row
            align="center"
            no-gutters
          >
            <v-col cols="auto">
              Chế độ tối
            </v-col>

            <v-spacer />

            <v-col cols="auto">
              <v-switch
                v-model="darkmode"
                true-value="1"
                false-value="0"
                class="ma-0 pa-0"
                color="secondary"
                hide-details
              />
            </v-col>
          </v-row>

          <!-- <v-divider class="my-4 secondary" />
 
          <v-row
            align="center"
            no-gutters
          >
            <v-col cols="auto">
              Sidebar Image
            </v-col>

            <v-spacer />

            <v-col cols="auto">
              <v-switch
                v-model="showImg"
                class="ma-0 pa-0"
                color="secondary"
                hide-details
              />
            </v-col>
          </v-row> -->

         <!--  <v-divider class="my-4 secondary" />

          <strong class="mb-3 d-inline-block">IMAGES</strong>

          <v-item-group
            v-model="image"
            class="d-flex justify-space-between mb-3"
          >
            <v-item
              v-for="image in images"
              :key="image"
              :value="image"
              class="mx-1"
            >
              <template v-slot="{ active, toggle }">
                <v-sheet
                  :class="active && 'v-settings__item--active'"
                  class="d-inline-block v-settings__item"
                  @click="toggle"
                >
                  <v-img
                    :src="image"
                    height="100"
                    width="50"
                  />
                </v-sheet>
              </template>
            </v-item>
          </v-item-group>   -->
        </v-card-text>
        </v-col>
        <v-col cols="6">
            <v-card-text>
          <strong class="mb-3 d-inline-block">Màu menu</strong>

            <v-color-picker
              v-model="barcolor" mode="rgba"
            ></v-color-picker>

          <v-divider class="my-4 secondary" />  
        </v-card-text>
        </v-col>
      </v-row>
        
      </v-card>
    </v-menu>
  </div>
</template>

<script>
  // Mixins
  import Proxyable from 'vuetify/lib/mixins/proxyable'
  import { mapMutations, mapState } from 'vuex'

  export default {
    name: 'DashboardCoreSettings',

    mixins: [Proxyable],

    data: () => ({
      color: '#647DD3',
      color2nd: '#BAC3E2',
      barcolor: '#4D75BB62',
      darkmode: 0,
      colors: [
        '#9C27b0',
        '#00CAE3',
        '#4CAF50',
        '#ff9800',
        '#E91E63',
        '#FF5252',
      ],
      image: 'https://demos.creative-tim.com/material-dashboard/assets/img/sidebar-1.jpg',
      images: [
        'https://demos.creative-tim.com/material-dashboard/assets/img/sidebar-1.jpg',
        'https://demos.creative-tim.com/material-dashboard/assets/img/sidebar-2.jpg',
        'https://demos.creative-tim.com/material-dashboard/assets/img/sidebar-3.jpg',
        'https://demos.creative-tim.com/material-dashboard/assets/img/sidebar-4.jpg',
      ],
      menu: false,
      saveImage: '',
      saveColor: '',
      showImg: true,
    }),

    computed: {
      ...mapState(['barImage','barColor']),
    },
    mounted(){
      var val = localStorage['color_primary'];
      if(val){
        this.color = val; 
      }
      val = localStorage['color_2nd'];
      if(val){
        this.color2nd = val; 
      }
      // val = localStorage['show_image');
      // if(val){
      //   this.showImg = val;
         
      // }
      
      // val = localStorage['image_bar');
      // if(val){
      //   this.image = val; 
      // }
      

      val = localStorage['dark_mode']; 
      if(val != null){  
        this.darkmode = val;
      } 

       val = localStorage['bar_color'];
      if(val){
        this.barcolor = val; 
      }
    },

    watch: {
      darkmode(val){ 
        if(val == 1){
          this.$vuetify.theme.dark = true; 
        }else{
          this.$vuetify.theme.dark = false;   
        }
         
        localStorage['dark_mode']  = val;
      },
      color2nd(val){
        this.$vuetify.theme.themes[this.isDark ? 'dark' : 'light'].secondary = val
  
        localStorage['color_2nd']  = val;
      },
      barcolor(val){ 
        var vl = val + ',' + val;
        if (!vl) {
          this.saveColor = this.barColor
          this.setBarColor('')
        } else if (this.saveColor) {
          this.setBarColor(this.saveColor)
          this.saveColor = ''
        } else {
          this.setBarColor(vl)
        } 
        localStorage['bar_color']  = val;
      },
      color (val) {
        this.$vuetify.theme.themes[this.isDark ? 'dark' : 'light'].primary = val 
        localStorage['color_primary']  = val;
      },
      showImg (val) {
        if (!val) {
          this.saveImage = this.barImage
          this.setBarImage('')
        } else if (this.saveImage) {
          this.setBarImage(this.saveImage)
          this.saveImage = ''
        } else {
          this.setBarImage(val)
        } 
        localStorage['show_image']  = val;
      },
      image (val) {
        this.setBarImage(val) 
        localStorage['image_bar']  = val;
      },
    },

    methods: {
      ...mapMutations({
        setBarImage: 'SET_BAR_IMAGE',
        setBarColor: 'SET_BAR_COL0R'
      }),
    },
  }
</script>

<style lang="sass">
  .v-settings
    .v-item-group > *
      cursor: pointer

    &__item
      border-width: 3px
      border-style: solid
      border-color: transparent !important

      &--active
        border-color: #00cae3 !important
</style>
