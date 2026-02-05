<template >
   <v-container fluid class="pt-6">

    <v-row>
      <!-- first logistics cards -->
      <v-col  v-for="(item, index) in logesticsCardList" :key="index" cols="12" sm="6" md="3" class="d-flex flex-row  " >
        <v-hover v-slot="{isHovering, props }">
        <v-card class="w-100 " style="border-radius: 10px; padding-bottom:2px ;" :color="isHovering?item.iconcolor:item.iconbackground">
        <v-card variant="flat" rounded="lg" v-bind="props" class="w-100 "     >
          <v-container fluid>
            <v-layout row class="mb-2 align-center">
              <v-avatar
                size="40"
                :color="item.iconbackground"
                style="border-radius: 6px;"
                class="mr-3"
              >
                <v-icon size="24" :color="item.iconcolor">{{ item.icon }}</v-icon>
    
              </v-avatar>
              <h2 class="font-weight-medium">{{ item.heading }}</h2>
            </v-layout>
  
            <p  style="color:#262b43 ;">{{ item.about }}</p>

            <p  style="color: #676a7b;" class="font-weight-medium">{{item.percentage}}%<span class="ml-2 font-weight-regular" style="color: #a8aab4; font-size: 13px;">{{ item.percentagespan }}</span></p>
          </v-container>
        </v-card>
        </v-card>
        </v-hover>
      </v-col>
 
      <!-- orders by country cards -->
    <v-col cols="12" sm="6" md="6" lg="4">
       <v-card elevation="3" rounded="lg" class="h-100">
        <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: top;">
          <v-layout class="flex-column">
            <div class="font-weight-semibold" style="font-size: 18px;">Organic Sessions</div>
            <div style="font-size: 15px; color: #676a7b;">62 deliveries in progress</div>
          </v-layout>
          <SelectallRefreshShareDialog/>
      </v-layout>
      
<v-sheet elevation="0" class="w-100" >
  <v-tabs color="#666cff" v-model="tab" grow  class="custom-tabs">
    <v-tab value="one" class="text-none" >New</v-tab>
    <v-tab value="two" class="text-none" >Preparing</v-tab>
    <v-tab value="three" class="text-none">Shipping</v-tab>
  </v-tabs>
  <v-divider></v-divider>

  <v-tabs-window v-model="tab">
   <!-- first tab -->
    <v-tabs-window-item value="one">
      <v-sheet class="pa-1 "  >
    <v-timeline side="end" align="start"  truncate-line="both">
    <v-timeline-item
      v-for="(item, i) in orderbycountriesnew1"
      :key="i"
      dot-color="transparent"
      :icon="item.icon"
      fill-dot
      size="small"
       :style="{background:'white',color:item.color}"
    >
       <div>
        <p :style="{color:item.color}">{{ item.from }}</p>
        <div style="color: #262b43;">{{ item.name }}</div>
        <div style="color: #676a7b;">{{ item.city }}</div>
       </div>
    </v-timeline-item>
  </v-timeline>
  <v-divider></v-divider>
   <v-timeline side="end" align="start"  truncate-line="both"> 
   <v-timeline-item
      v-for="(item, i) in orderbycountriesnew2 "
      :key="i"
      dot-color="transparent"
      :icon="item.icon"
      fill-dot
      size="small"
      :style="{background:'white',color:item.color,padding:'10px'} "
    >
       <div>
        <p :style="{color:item.color}">{{ item.from }}</p>
         <div style="color: #262b43;">{{ item.name }}</div>
        <div style="color: #676a7b;">{{ item.city }}</div>
       </div>
    </v-timeline-item>
  </v-timeline>
       

      </v-sheet>
    </v-tabs-window-item>
    <!-- Second tab -->
    <v-tabs-window-item value="two">
      <v-sheet class="pa-1" >

         <v-timeline side="end" align="start"  truncate-line="both">
    <v-timeline-item
      v-for="(item, i) in orderbycountriesPreparing1"
      :key="i"
      dot-color="transparent"
      :icon="item.icon"
      fill-dot
      size="small"
       :style="{background:'white',color:item.color}"
    >
       <div>
        <p :style="{color:item.color}">{{ item.from }}</p>
        <div style="color: #262b43;">{{ item.name }}</div>
        <div style="color: #676a7b;">{{ item.city }}</div>
       </div>
    </v-timeline-item>
  </v-timeline>
  <v-divider></v-divider>
   <v-timeline side="end" align="start"  truncate-line="both"> 
   <v-timeline-item
      v-for="(item, i) in orderbycountriesPreparing2 "
      :key="i"
      dot-color="transparent"
      :icon="item.icon"
      fill-dot
      size="small"
      :style="{background:'white',color:item.color,padding:'10px'} "
    >
       <div>
        <p :style="{color:item.color}">{{ item.from }}</p>
         <div style="color: #262b43;">{{ item.name }}</div>
        <div style="color: #676a7b;">{{ item.city }}</div>
       </div>
    </v-timeline-item>
  </v-timeline>
      </v-sheet>
    </v-tabs-window-item>
    <!-- third app -->
    <v-tabs-window-item value="three">
      <v-sheet class="pa-1">
         <v-timeline side="end" align="start"  truncate-line="both">
    <v-timeline-item
      v-for="(item, i) in orderbycountriesShiping1"
      :key="i"
      dot-color="transparent"
      :icon="item.icon"
      fill-dot
      size="small"
       :style="{background:'white',color:item.color}"
    >
       <div>
        <p :style="{color:item.color}">{{ item.from }}</p>
        <div style="color: #262b43;">{{ item.name }}</div>
        <div style="color: #676a7b;">{{ item.city }}</div>
       </div>
    </v-timeline-item>
  </v-timeline>
  <v-divider></v-divider>
   <v-timeline side="end" align="start"  truncate-line="both"> 
   <v-timeline-item
      v-for="(item, i) in orderbycountriesShiping2 "
      :key="i"
      dot-color="transparent"
      :icon="item.icon"
      fill-dot
      size="small"
      :style="{background:'white',color:item.color,padding:'10px'} "
    >
       <div>
        <p :style="{color:item.color}">{{ item.from }}</p>
         <div style="color: #262b43;">{{ item.name }}</div>
        <div style="color: #676a7b;">{{ item.city }}</div>
       </div>
    </v-timeline-item>
  </v-timeline>
      </v-sheet>
    </v-tabs-window-item>
  </v-tabs-window>
</v-sheet>
         
      </v-container>
       </v-card>
    </v-col>


    <!-- Reasons for delivery exceptions card -->
      <v-col cols="12" sm="6" md="6" lg="4" >
    <v-card elevation="3" rounded="lg" class="h-100">
      <v-container fluid class="h-100">
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: center;">
         <div class="font-weight-semibold" style="font-size: 18px;">Reasons for delivery exceptions</div>
          <SelectallRefreshShareDialog/>
      </v-layout>
         <ReasonsForDeliveryExceptionsChart/>
         
      </v-container>
      
      
    </v-card>
  </v-col>

  <!-- Delivery Performance card -->
     <v-col cols="12" md="6" lg="4">
       <v-card elevation="3" rounded="lg" class="h-100">
        <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: top;">
          <v-layout class="flex-column">
            <div class="font-weight-semibold" style="font-size: 18px;">Delivery Performance</div>
            <div style="font-size: 15px; color: #676a7b;">12% increase in this month</div>
          </v-layout>
          <SelectallRefreshShareDialog/>
      </v-layout>
        
      <v-layout row class="ga-2 align-center mb-5" v-for="(item, index) in DeliveryPerformanceList" :key="index"  >
        <v-avatar
          size="40"
          :color="item.iconbackground"
          style="border-radius: 6px;"
        >
          <v-icon size="24" :color="item.iconcolor">{{ item.icon }}</v-icon>
        </v-avatar>

        <v-layout row  class=" flex-wrap justify-space-between align-center ga-2 ">

          <div class="d-flex flex-column ">
            <p style="color: #262b43;">{{ item.title }}</p>
             <p :style="{color:item.arrowColor,fontSize:'13px'}"><v-icon>{{ item.arrow }}</v-icon>{{ item.arrowPercentage }}</p>
          </div>

          <div style="color: #262b43;">
   {{ item.count }}
          </div>
          
        </v-layout>
        
      </v-layout>


      </v-container>
      </v-card>
      </v-col>

      <!-- Shipment statistics card -->
      <v-col cols="12" md="6" lg="6">
       <v-card elevation="3" rounded="lg" class="h-100">
        <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: top;">
          <v-layout class="flex-column">
            <div class="font-weight-semibold" style="font-size: 18px;">Shipment statistics</div>
            <div style="font-size: 15px; color: #676a7b;">Total number of deliveries 23.8k</div>
          </v-layout>
          <ShipmentCardDropDown/>
      </v-layout>
     
      <ShipmentStatisticsChart/>


      </v-container>
      </v-card>
      </v-col>

      <!--Vehicles overview card  -->
    <v-col cols="12" md="12" lg="6">
       <v-card elevation="3" rounded="lg" class="h-100">
        <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: top;">
            <div class="font-weight-semibold" style="font-size: 18px;">Delivery Performance</div>
          <SelectallRefreshShareDialog/>
      </v-layout>
       <VehiclesOverviewChart/>
  
        <v-sheet class="overflow-x-auto overflow-y-hidden">
  <div style="min-width: 400px">
    
    <div
      v-for="(country, i) in VehiclesOverviewCardList"
      :key="i"
    >
      <v-row class="py-3 align-center w-100">
        
        <!-- ICON + NAME -->
        <v-col cols="6">
          <v-layout row class="align-center ga-2">
            <v-icon :color="country.iconcolor" size="18">
              {{ country.Icon }}
            </v-icon>
            <div class="font-weight-medium" style="color:#262b43">
              {{ country.countryName }}
            </div>
          </v-layout>
        </v-col>

        <!-- COUNT -->
        <v-col cols="3" class="text-end" style="color:#262b43">
          {{ country.count }}
        </v-col>

        <!-- PERCENTAGE -->
        <v-col cols="3" class="d-flex justify-end" style="color:#262b43">
          {{ country.percentage }}%
        </v-col>

      </v-row>

      <v-divider v-if="i !== VehiclesOverviewCardList.length - 1" />
    </div>

  </div>
</v-sheet>


      </v-container>
      </v-card>
      </v-col>

      <!-- On route Vechiles card -->
       <v-col cols="12">
         <v-card elevation="3" rounded="lg" class="h-100">
        <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: top;">
            <div class="font-weight-semibold" style="font-size: 18px;">On route vehicles</div>
          <SelectallRefreshShareDialog/>
      </v-layout>
      </v-container>

      <OnrouteVechilesTable/>


      </v-card>
       </v-col>

    </v-row>

    
    
  </v-container>
</template>
<script>
import OnrouteVechilesTable from '@/components/dashboard/LogisticsComponent/Cards/OnrouteVechilesTable.vue';
import ReasonsForDeliveryExceptionsChart from '@/components/dashboard/LogisticsComponent/Cards/ReasonsForDeliveryExceptionsChart.vue';
import ShipmentStatisticsChart from '@/components/dashboard/LogisticsComponent/Cards/ShipmentStatisticsChart.vue';
import VehiclesOverviewChart from '@/components/dashboard/LogisticsComponent/Cards/VehiclesOverviewChart.vue';
import SelectallRefreshShareDialog from '@/components/dashboard/LogisticsComponent/Dialogs/SelectallRefreshShareDialog.vue';
import ShipmentCardDropDown from '@/components/dashboard/LogisticsComponent/Dialogs/ShipmentCardDropDown.vue';
export default {
  components:{
SelectallRefreshShareDialog,
ShipmentCardDropDown,
ShipmentStatisticsChart,
ReasonsForDeliveryExceptionsChart,
VehiclesOverviewChart,
OnrouteVechilesTable
  },
  data(){
    return{
     logesticsCardList:[
      {icon:'mdi-car-outline',iconcolor:'#666cff',iconbackground:"#e7e7ff",heading:'42',about:'On route vehicles',percentage:'+18.2',percentagespan:'than last week'},
      {icon:'mdi-alert-outline',iconcolor:'orange',iconbackground:"#fff3dd",heading:'8',about:'Vehicles with errors',percentage:'-8.7',percentagespan:'than last week'},
      {icon:'mdi-map-marker-distance',iconcolor:'red',iconbackground:"#ffe3e2",heading:'27',about:'Deviated from route',percentage:'+4.3',percentagespan:'than last week'},
      {icon:'mdi-clock-outline',iconcolor:'blue',iconbackground:"#dcf6fe",heading:'13',about:'Late vehicles',percentage:'-2.5',percentagespan:'than last week'},
     ],
     tab:'one', 
  orderbycountriesnew1:[
    {from:'sender',name:'Myrtle Ullrich',city:'101 Boulder, California(CA), 95959',color:'#72e128',icon:'mdi-check-circle-outline'},
    {from:'Receiver',name:'Barry Schowalter',city:'939 Orange, California(CA), 92118',color:'#666cff',icon:'mdi-map-marker-outline'},
  ],
  orderbycountriesnew2:[
    {from:'sender',name:'Veronica Herman',city:'162 Windsor, California(CA), 95492',color:'#72e128',icon:'mdi-check-circle-outline'},
    {from:'Receiver',name:'Helen Jacobs',city:'487 Sunset, California(CA), 94043',color:'#666cff',icon:'mdi-map-marker-outline'},
  ],

   orderbycountriesPreparing1:[
    {from:'sender',name:'Barry Schowalter',city:'939 Orange, California(CA), 92118',color:'#72e128',icon:'mdi-check-circle-outline'},
    {from:'Receiver',name:'Myrtle Ullrich',city:'101 Boulder, California(CA), 95959',color:'#666cff',icon:'mdi-map-marker-outline'},
  ],
  orderbycountriesPreparing2:[
    {from:'sender',name:'Veronica Herman',city:'162 Windsor, California(CA), 95492',color:'#72e128',icon:'mdi-check-circle-outline'},
    {from:'Receiver',name:'Helen Jacobs',city:'487 Sunset, California(CA), 94043',color:'#666cff',icon:'mdi-map-marker-outline'},
  ],
   orderbycountriesShiping1:[
    {from:'sender',name:'Veronica Herman',city:'101 Boulder, California(CA), 95959',color:'#72e128',icon:'mdi-check-circle-outline'},
    {from:'Receiver',name:'Barry Schowalter',city:'939 Orange, California(CA), 92118',color:'#666cff',icon:'mdi-map-marker-outline'},
  ],
  orderbycountriesShiping2:[
    {from:'sender',name:'Myrtle Ullrich',city:'162 Windsor, California(CA), 95492',color:'#72e128',icon:'mdi-check-circle-outline'},
    {from:'Receiver',name:'Helen Jacobs',city:'487 Sunset, California(CA), 94043',color:'#666cff',icon:'mdi-map-marker-outline'},
  ],
  DeliveryPerformanceList:[
    {icon:'mdi-gift-outline',iconcolor:'#666cff',iconbackground:'#e7e7ff',title:'Packages in transit',arrow:'mdi-chevron-up',arrowColor:'#72e128',arrowPercentage:'25.8%',count:'10k'},
    {icon:'mdi-car-outline',iconcolor:'#26c6f9',iconbackground:'#dcf6fe',title:'Packages out for delivery',arrow:'mdi-chevron-up',arrowColor:'#72e128',arrowPercentage:'4.3%',count:'5k'},
    {icon:'mdi-check',iconcolor:'#72e128',iconbackground:'#e8fadd',title:'Packages delivered',arrow:'mdi-chevron-down',arrowColor:'red',arrowPercentage:'12.5',count:'15k'},
    {icon:'mdi-home-outline',iconcolor:'#fdb528',iconbackground:'#fff3dd',title:'Delivery success rate',arrow:'mdi-chevron-up',arrowColor:'#72e128',arrowPercentage:'35.6%',count:'95%'},
    {icon:'mdi-clock-outline',iconcolor:'#6d788d',iconbackground:'#e8e9ed',title:'Average delivery time',arrow:'mdi-chevron-down',arrowColor:'red',arrowPercentage:'2.15',count:'2.5 Days'},
    {icon:'mdi-account-outline',iconcolor:'#ff4d49',iconbackground:'#ffe3e2',title:'Customer satisfaction',arrow:'mdi-chevron-up',arrowColor:'#72e128',arrowPercentage:'5.7%',count:'4.5/5'},

  ],
  VehiclesOverviewCardList:[
  {countryName:'On the way',count:'2hr 10min',percentage:'39.7',Icon:'mdi-car-outline',},
  {countryName:'Unloading',count:'3hr 15min',percentage:'28.3',Icon:'mdi-arrow-collapse-down',},
  {countryName:'Loading',count:'1hr 24min',percentage:'17.4',Icon:'mdi-arrow-collapse-up',},
  {countryName:'Waiting',count:'5hr 19min',percentage:'14.6',Icon:'mdi-clock-outline',},


]
    }
  }
  
}
</script>
<style >
 .custom-tabs .v-tab {
  color: #676a7b;            /* normal text */
  background: transparent;  /* no bg change */
}

.custom-tabs .v-tab:hover {
  color: #666cff; 
}

.v-timeline--truncate-line-start .v-timeline-item:first-child .v-timeline-divider__after {
    --v-timeline-line-size-offset: 12px;
    border-left: 2px dotted grey;
}

.v-timeline--truncate-line-end .v-timeline-item:last-child .v-timeline-divider__before {
    --v-timeline-line-size-offset: 12px;
      border-left: 2px dotted grey;
}
.v-timeline-divider__after {
    position: absolute;
}
.v-timeline-divider__before {
    position: absolute;
}
.v-timeline--vertical.v-timeline--align-start {
    align-items: flex-start;
    padding: 10px;
}
</style>