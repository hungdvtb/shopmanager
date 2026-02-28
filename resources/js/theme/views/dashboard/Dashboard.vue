<template>
  <v-container
    id="dashboard"
    fluid
    tag="section"
  >
  <loading :active.sync="isLoading"  
            :is-full-page="fullPage"></loading>
    <v-row>
      <v-col
        cols="12"
        lg="4"
      >
        <base-material-chart-card
          :data="salesbymonth.data"
          :options="salesbymonth.options"
          :responsive-options="salesbymonth.responsiveOptions"
          color="#E91E63"
          hover-reveal
          type="Bar" >
          <template v-slot:reveal-actions>
            <v-tooltip bottom>
              <template v-slot:activator="{ attrs, on }">
                <v-btn
                  v-bind="attrs"
                  color="info"
                  icon
                  v-on="on"
                >
                  <v-icon
                    color="info"
                  >
                    mdi-refresh
                  </v-icon>
                </v-btn>
              </template>

              <span>Refresh</span>
            </v-tooltip>

            <v-tooltip bottom>
              <template v-slot:activator="{ attrs, on }">
                <v-btn
                  v-bind="attrs"
                  light
                  icon
                  v-on="on"
                >
                  <v-icon>mdi-pencil</v-icon>
                </v-btn>
              </template>

              <span>Change Date</span>
            </v-tooltip>
          </template>

          <h4 class="card-title font-weight-light mt-2 ml-2">
            Doanh số bán hàng trong năm
          </h4>
 

          <template v-slot:actions>
            <v-btn small  class="mx-2" fab  dark  color="#E91E63" @click="reloadData()"  >
                      <v-icon dark>mdi-reload</v-icon>
            </v-btn>
            
            
          </template>
        </base-material-chart-card>
      </v-col>

      <v-col
        cols="12"
        lg="8"
      >
        <base-material-chart-card
          :data="salebydayofmonth.data"
          :options="salebydayofmonth.options"
          color="success"
          hover-reveal
          type="Bar" >
          <template v-slot:reveal-actions>
            <v-tooltip bottom>
              <template v-slot:activator="{ attrs, on }">
                <v-btn
                  v-bind="attrs"
                  color="info"
                  icon
                  v-on="on"
                >
                  <v-icon
                    color="info"
                  >
                    mdi-refresh
                  </v-icon>
                </v-btn>
              </template>

              <span>Refresh</span>
            </v-tooltip>

            <v-tooltip bottom>
              <template v-slot:activator="{ attrs, on }">
                <v-btn
                  v-bind="attrs"
                  light
                  icon
                  v-on="on"
                >
                  <v-icon>mdi-pencil</v-icon>
                </v-btn>
              </template>

              <span>Change Date</span>
            </v-tooltip>
          </template>

          <h4 class="card-title font-weight-light mt-2 ml-2">
            Doanh số bán hàng trong tháng
          </h4>
 

          <template v-slot:actions>
            <v-btn small  class="mx-2" fab  dark  color="success"  @click="reloadData" >
                      <v-icon dark>mdi-reload</v-icon>
            </v-btn>
             
          </template>
        </base-material-chart-card>
      </v-col>

     

      <v-col
        cols="12"
        sm="6"
        lg="3"
      >
        <base-material-stats-card
          color="info"
          icon="mdi-cart"
          title="Đơn hàng"
          :value="data_today.order_total.toString()" 
          sub-icon="mdi-calendar"
          sub-text="Đơn hàng trong ngày"
        />
      </v-col>

      <v-col
        cols="12"
        sm="6"
        lg="3"
      >
        <base-material-stats-card
          color="primary"
          icon="mdi-cash"
          title="Doanh số"
          :value="data_today.sale_total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')" 
          sub-icon="mdi-calendar"
          sub-text="Doanh thu trong ngày"
        />
      </v-col>

    <!--   <v-col
        cols="12"
        sm="6"
        lg="3"
      >
        <base-material-stats-card
          color="success"
          icon="mdi-store"
          title="Revenue"
          value="$ 34,245"
          sub-icon="mdi-calendar"
          sub-text="Last 24 Hours"
        />
      </v-col>

      <v-col
        cols="12"
        sm="6"
        lg="3"
      >
        <base-material-stats-card
          color="orange"
          icon="mdi-sofa"
          title="Bookings"
          value="184"
          sub-icon="mdi-alert"
          sub-icon-color="red"
          sub-text="Get More Space..."
        />
      </v-col>  -->
    </v-row>
  </v-container>
</template>

<script>  
 import {_} from 'vue-underscore';
 import Loading from 'vue-loading-overlay';
 import 'vue-loading-overlay/dist/vue-loading.css';  
 import Chartist from 'chartist';
 import * as ChartistTooltips from 'chartist-plugin-tooltips';
  export default {
    name: 'DashboardDashboard',

    data () {
      return {
        isLoading: false,
        fullPage: true,
        data_today: {
          order_total: 0,
          sale_total:0
        },
         salesbymonth: {
          data: {
            labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
            series: [
              [0, 0, 0, 0, 123500000, 0, 163500000, 0, 193500000, 0, 123500000, 113500000],

            ],
          },  
          options: { 
            plugins: [this.$chartist.plugins.tooltip({currency: ' '})],
             axisY: {
              offset: 80,
              labelInterpolationFnc: function(value) {
                return (value/1000000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'M'
              },
              scaleMinSpace: 15
            },
            axisX: {
              showGrid: true,
            },
            low: 0, 
            chartPadding: {
              top: 0,
              right: 5,
              bottom: 0,
              left: 0,
            },
          },
          responsiveOptions: [
            ['screen and (max-width: 640px)', {
              seriesBarDistance: 5,
              axisX: {
                labelInterpolationFnc: function (value) {
                  return value[0]
                },
              },
            }],
          ],
        },
         salebydayofmonth: {
          data: {
            labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
            series: [
              [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],

            ],
          },
          
          options: {
             axisY: {
              offset: 80,
              labelInterpolationFnc: function(value) {
                return value > 1000000 ?  (value/1000000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + 'M' : value
              },
              scaleMinSpace: 15
            },
            axisX: {
              showGrid: true,
            },
            low: 0, 
            chartPadding: {
              top: 0,
              right: 5,
              bottom: 0,
              left: 0,
            },
          },
          responsiveOptions: [
            ['screen and (max-width: 640px)', {
              seriesBarDistance: 5,
              axisX: {
                labelInterpolationFnc: function (value) {
                  return value[0]
                },
              },
            }],
          ],
        },
        dailySalesChart: {
          data: {
            labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
            series: [
              [12, 17, 7, 17, 23, 18, 38],
            ],
          },
          options: {
            lineSmooth: this.$chartist.Interpolation.cardinal({
              tension: 0,
            }),
            low: 0,
            high: 50, // creative tim: we recommend you to set the high sa the biggest value + something for a better look
            chartPadding: {
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
            },
          },
        },
        dataCompletedTasksChart: {
          data: {
            labels: ['12am', '3pm', '6pm', '9pm', '12pm', '3am', '6am', '9am'],
            series: [
              [230, 750, 450, 300, 280, 240, 200, 190],
            ],
          },
          options: {
            lineSmooth: this.$chartist.Interpolation.cardinal({
              tension: 0,
            }),
            low: 0,
            high: 1000, // creative tim: we recommend you to set the high sa the biggest value + something for a better look
            chartPadding: {
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
            },
          },
        },
       
        headers: [
          {
            sortable: false,
            text: 'ID',
            value: 'id',
          },
          {
            sortable: false,
            text: 'Name',
            value: 'name',
          },
          {
            sortable: false,
            text: 'Salary',
            value: 'salary',
            align: 'right',
          },
          {
            sortable: false,
            text: 'Country',
            value: 'country',
            align: 'right',
          },
          {
            sortable: false,
            text: 'City',
            value: 'city',
            align: 'right',
          },
        ],
        items: [
          {
            id: 1,
            name: 'Dakota Rice',
            country: 'Niger',
            city: 'Oud-Tunrhout',
            salary: '$35,738',
          },
          {
            id: 2,
            name: 'Minerva Hooper',
            country: 'Curaçao',
            city: 'Sinaai-Waas',
            salary: '$23,738',
          },
          {
            id: 3,
            name: 'Sage Rodriguez',
            country: 'Netherlands',
            city: 'Overland Park',
            salary: '$56,142',
          },
          {
            id: 4,
            name: 'Philip Chanley',
            country: 'Korea, South',
            city: 'Gloucester',
            salary: '$38,735',
          },
          {
            id: 5,
            name: 'Doris Greene',
            country: 'Malawi',
            city: 'Feldkirchen in Kārnten',
            salary: '$63,542',
          },
        ],
        tabs: 0,
        tasks: {
          0: [
            {
              text: 'Sign contract for "What are conference organizers afraid of?"',
              value: true,
            },
            {
              text: 'Lines From Great Russian Literature? Or E-mails From My Boss?',
              value: false,
            },
            {
              text: 'Flooded: One year later, assessing what was lost and what was found when a ravaging rain swept through metro Detroit',
              value: false,
            },
            {
              text: 'Create 4 Invisible User Experiences you Never Knew About',
              value: true,
            },
          ],
          1: [
            {
              text: 'Flooded: One year later, assessing what was lost and what was found when a ravaging rain swept through metro Detroit',
              value: true,
            },
            {
              text: 'Sign contract for "What are conference organizers afraid of?"',
              value: false,
            },
          ],
          2: [
            {
              text: 'Lines From Great Russian Literature? Or E-mails From My Boss?',
              value: false,
            },
            {
              text: 'Flooded: One year later, assessing what was lost and what was found when a ravaging rain swept through metro Detroit',
              value: true,
            },
            {
              text: 'Sign contract for "What are conference organizers afraid of?"',
              value: true,
            },
          ],
        },
        list: {
          0: false,
          1: false,
          2: false,
        },
      }
    },
    components:{
        Loading 
    },
    methods: {
      complete (index) {
        this.list[index] = !this.list[index]
      },
      reloadData: function(){
        var self = this; 
        this.isLoading = true;
         this.axios.post('/admin/dashboard/salemonth')
              .then(function(response){ 
                self.isLoading = false
                var old_data = self.salesbymonth.data;
                self.salesbymonth.data = {labels:old_data.labels,series: [response.data.datamonth]}; 
                old_data = self.salebydayofmonth.data;
                self.salebydayofmonth.data = {labels:old_data.labels,series: [response.data.datadate]}; 
                self.data_today = response.data.data_today;
              }).catch(error => {
                console.log('Lỗi')
               self.isLoading = false
            });
      },


    },
    mounted: function() {
      var self = this;
      var date = new Date();
      var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
      firstDay = firstDay.getDate();
      var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
      lastDay = lastDay.getDate() + 1;
      var all_day_of_month = _.range(firstDay,lastDay);
    
      self.salebydayofmonth.data.labels = [];
      self.salebydayofmonth.data.series = [[]];
      _.each(all_day_of_month,function(day){
        self.salebydayofmonth.data.labels.push(day);
        self.salebydayofmonth.data.series[0].push(0);
      });
      this.reloadData(); 
    },
    created: function(){ 
      
    }
  }
</script>
