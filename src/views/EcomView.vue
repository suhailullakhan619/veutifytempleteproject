<template >
  <v-container fluid class="pt-6">
    <!-- First row -->
    <v-row>
      <!-- salesoverview Card -->
      <v-col cols="12"  md="6">
        <v-card elevation="3" rounded="lg" class="h-100">
        <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: top;">
          <v-layout class="flex-column">
            <div class="font-weight-semibold" style="font-size: 18px;">Sales Overview</div>
            <div class="d-flex  align-center" style="font-size: 15px; color: #676a7b;">Total 42.5k Sales <span class="ml-2" style="color:#72e128" > +18%<v-icon>mdi-chevron-up</v-icon></span></div>
          </v-layout>
          <RefreshUpdateDialog/>
      </v-layout>

      <v-layout row class="flex-wrap ga-2 justify-space-between">
        <v-layout v-for="(item, index) in salesoverviewList" :key="index" row wrap class="flex-wrap ga-2 align-center">
           <v-avatar
          size="40"
          :color="item.iconBG"
          style="border-radius: 6px;"
          class="cursor-pointer"
        >
          <v-icon size="22" :color="item.iconColor">{{ item.icon }}</v-icon>
        </v-avatar>

        <div>
          <h3>{{item.title }}</h3>
          <p style="color: #676a7b;">{{ item.about }}</p>
        </div>
        </v-layout>
       
        
      </v-layout>
         

      </v-container>
      </v-card>
      </v-col>

      <!-- rating and sessions -->
      <v-col v-for="(item, index) in ratingsessionList" :key="index" cols="12" sm="6" md="3">
       <v-card elevation="3" rounded="lg" class="h-100" >

          <v-layout row >
            <v-container fluid >
               <p class="mb-2">{{ item.title }}</p>
              <v-chip close :color="item.chipColor" density="compact" class="mb-4">{{ item.chipContent }}</v-chip>
              <div class="d-flex align-center ga-2">
                <h2>{{ item.count }}</h2>
                 <div :color="item.percentageColor">{{item.percentage}}%</div>
              </div>
            </v-container>
             
             <v-container fluid class="px-4 pt-4 pb-0 d-flex align-end justify-end" >
              <div class="manfemaleimg" >
            <v-img :src="item.image" alt="image"/>
            </div>
             </v-container>
             
          </v-layout>
          </v-card>


       
      </v-col>

      <!-- weeklysales with caresol component -->

       <v-col cols="12" >

       </v-col>



    </v-row>

    <!-- Second row -->
     <v-row>
      <v-col></v-col>
     </v-row>
    </v-container>
</template>
<script>
import RefreshUpdateDialog from '@/components/dashboard/CRMComponents/Dialogs/RefreshUpdateDialog.vue';
import ratingimg from '@/assets/manratings.png'
import sessionimg from '@/assets/femalesession.png'
export default {
  components:{
 RefreshUpdateDialog,
  },
  data(){
    return{
  salesoverviewList:[
    {icon:'mdi-account-star-outline',iconColor:"#666cff",iconBG:'#e7e7ff',title:'8,458',about:'New Customers'},
    {icon:'mdi-chart-pie',iconColor:"#fdb528",iconBG:'#fff3dd',title:'$28.5k',about:'Total Profit'},
    {icon:'mdi-swap-horizontal',iconColor:"#26c6f9",iconBG:'#dcf6fe',title:'2,450k',about:'New Transactions'},
  ],
  ratingsessionList:[
    {title:'Ratings',chipColor:'#666cff',chipContent:'Year of 2021',count:'8.14k',percentage:'+15.6',percentageColor:'#72e128',image:ratingimg},
    {title:'Sessions',chipColor:'#72e128',chipContent:'Last Month',count:'12.2k',percentage:'-25.5',percentageColor:'red',image:sessionimg}    
  ]
    }
  }
}
</script>
<style >
.manfemaleimg{
  max-width: 95px;
  height: 100%;
  width: 100%;
  height: auto;
}
  
</style>