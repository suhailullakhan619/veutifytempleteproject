<template>
  <v-container fluid class="pt-6">
 <!-- first row of the crm page -->
    <v-row>
      <v-col cols="12" lg="4" >
        <v-card elevation="3" rounded="lg">
        <v-container fluid class="pa-5">
    <p class="mb-1 font-weight-semibold"  style="font-size: 18px;">Congratulations <span class="font-weight-black">Norris!</span>🎉</p>
    <p class="mb-3"  style="font-size: 15px;color:#888a98">Best seller of the month</p>
    <p  style="font-size: 22px;color:#666cff;">$42.8k</p>
    <p class="mb-3"  style="font-size: 15px;color:#888a98">78% of target 🚀</p>
    <v-btn color="#666cff" elevation="0" class="text-none " style="font-size: 13px;">View Sales</v-btn>
   </v-container>
   <v-img class="position-absolute bottom-0 right-0 z-index-1 mr-4" width="106" lazy-src="../assets/trophy.png" src="../assets/trophy.png" alt="trophyimg"></v-img>
        </v-card>
  
   </v-col>

   <v-col v-for="(item, index) in ordersales" :key="index" cols="12" sm="6" md="3" lg="2">
       <v-card elevation="3" class="h-100" rounded="lg">
        <v-container fluid>
          <v-layout row class="d-flex align-center justify-space-between">
            <v-avatar
              size="40"
              :color="item.backg"
              style="border-radius: 8px;"
            >
              <v-icon size="24" :color="item.iconcolor">{{ item.icon }}</v-icon>
            </v-avatar>

            <div  style="color: #72e128;font-size: 15px;">{{ item.percentage }}%<v-icon size="18">mdi-chevron-up</v-icon> </div>
          </v-layout>
          <div class="mt-5">
          <p class="mb-2 font-weight-medium" style="font-size: 18px;">{{ item.numbers }}</p>
          <p class="mb-4" style="font-size:15px;color:#676a7b;">{{ item.about }}</p>
  <v-chip close density="compact" size="default" style="color: #6d788d;" >{{ item.chip }}</v-chip>
        </div>
          
        </v-container>
       </v-card>
   </v-col>

   <v-col v-for="(item, index) in profitgrowth" :key="index" cols="12" sm="6" md="3" lg="2">
      <v-card elevation="3" rounded="lg" class="h-100">
        <v-container fluid>
          <v-layout row class="align-center mb-1 ga-1">
            <p class="font-weight-medium" style="font-size: 18px;">{{ item.dollars }}</p>
   <div  style="color: #72e128;font-size: 15px;">{{ item.percentage }}%</div>
          </v-layout>
          <p class="mb-2" style="font-size:15px;color:#676a7b;">{{ item.about }}</p>
        <component :is="item.components"></component>
        </v-container>
        
      </v-card>
   </v-col>

    </v-row>

    <!-- second row of the crm page -->

    <v-row>
      <!-- organic session card -->
  <v-col cols="12" md="4" sm="6" order-sm="9" order-md="1"  >
    <v-card elevation="3" rounded="lg" class="h-100">
      <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: center;">
         <div class="font-weight-semibold" style="font-size: 18px;">Organic Sessions</div>
          <FilterDaysDialog/>
      </v-layout>
         <OrganicSessionChart/>
         
      </v-container>
      
      
    </v-card>
  </v-col>
  
  <!-- project timeline and projectlist -->

  <v-col cols="12" md="8" order-sm="1" order-md="2"  >
    <v-card elevation="3" rounded="lg" class="h-100">
      <v-layout class="d-flex flex-column-reverse flex-md-row"  >
        <v-col cols="12" md="8">
      <h3>Project Timeline</h3>
      <p style="font-size: 15px;color: #262b43;">Total 840 Task Completed</p>
      <ProjectTimelineChart/>
    </v-col >
      <v-divider :vertical="$vuetify.display.mdAndUp" class="d-none d-md-block"></v-divider>
    <v-col cols="12" md="4">
      <!-- PROJECT LIST  -->
       <v-layout row class="justify-space-between mb-3" >
        <div>
        <h3>Project List</h3>
      <p style="font-size: 15px;color: #262b43;">4 Ongoing Project</p>
      </div>
       <RefreshUpdateDialog/>
       </v-layout>
      
       <v-layout v-for="(item, index) in projectLists" :key="index" row class="mb-2">
        <v-avatar
          size="40"
        :color="item.avatharcolor"
         style="border-radius: 6px;"
        >
         <v-icon size="24" :color='item.listiconColor' :icon="item.listicon"/>
        </v-avatar>

        <div class="ml-3">
          <p class="font-weigth-semibold" style="font-size: 15px;color:#262b43;">{{ item.listheading }}</p>
          <p style="font-size: 13px;color: #676a7b;">{{ item.listabout }}</p>

        </div>
        
       </v-layout>

         
    </v-col>
    
    
    </v-layout>
    </v-card>
  </v-col>
<!-- weekly overview card -->
<v-col cols="12"  lg="4" md="6" sm="6" order-sm="2" order-md="3" >
    <v-card elevation="3" rounded="lg" class="h-100">
      <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: center;">
         <div class="font-weight-semibold" style="font-size: 18px;">Weekly Overview</div>
          <FilterDaysDialog/>
      </v-layout>
         <WeeklyOverviewChart/>
         <div>
         <v-layout row class="ga-4 align-center mb-4">
          <div class="font-weight-semibold" style="font-size: 24px;color:#262b43;">62%</div>
          <div style="font-size: 15px;color:#676a7b;">Your sales performance is 35% 😎 better compared to last month</div>
          
         </v-layout>
         <v-btn color="#666cff" class="text-none w-100" elevation="0">Details</v-btn>
         </div>
      </v-container>
      
      
    </v-card>
  </v-col>
  
<!-- social network visit card -->
<v-col cols="12" lg="4" md="6" sm="6" order-sm="3" order-md="4"  >
    <v-card elevation="3" rounded="lg" class="h-100">
      <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: center;">
         <div class="font-weight-semibold" style="font-size: 18px;">Social Network Visits</div>
          <FilterDaysDialog/>
      </v-layout>
      <v-layout class="flex-column mb-8">
        <v-layout row  class="align-center ga-2" >
          <h2 style="font-weight: 600;" class="">$24,895</h2>
            <div  style="color: #72e128;font-size: 15px;"><v-icon size="18">mdi-chevron-up</v-icon>62% </div>
        </v-layout>
         <p style="font-size: 15px;color: #676a7b;">Last 1 Year Visits</p>
      </v-layout>
<!-- platform list -->
      <v-layout v-for="(item, index) in socialNetworkList" :key="index" row class="mb-5 ga-2 align-center" >
      <div>
      <v-img :src="item.logoImages" alt="socialmediaimg" lazy style="width:38px;height: auto;"/>
      </div>
   <v-layout row class="justify-space-between flex-wrap ga-1">
    <div>
    <p class="font-weight-semibold" style="font-size: 15px;color: #262b43 ;">{{ item.platform }}</p>
    <p style="font-size: 15px;color: #676a7b;">{{ item.platformAbout }}</p>
    </div>
    <div class="d-flex align-center ga-2">
     <p class="font-weight-semibold" style="color: #262b43 ;">{{ item.count }}</p>
     <v-chip close density="comfortable" size="default" :color="item.chipColor">{{ item.chipContent }}%</v-chip>
    </div>
    
   </v-layout>
        
      </v-layout>
        
      </v-container>
   
      
    </v-card>
  </v-col>

  <!-- Monthly budget card -->

  <v-col cols="12" lg="4" md="6" sm="6" order-sm="4" order-md="5">
    <v-card elevation="3" rounded="lg" class="h-100">
      <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: center;">
         <div class="font-weight-semibold" style="font-size: 18px;">Monthly Budget</div>
          <RefreshUpdateDialog/>
      </v-layout>
    <MonthlyBudgetChart/>
  <p style="font-size: 15px;color: #676a7b;">Monthly Budget Last month you had $2.42 expense transactions, 12 savings entries and 4 bills.</p>
      </v-container>
      

      
    </v-card>
  </v-col>

  <!--Meeting schedule card  -->
  <v-col cols="12" lg="4" md="6" sm="6" order-sm="5" order-md="6">
    <v-card elevation="3" rounded="lg" class="h-100">
      <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: center;">
         <div class="font-weight-semibold" style="font-size: 18px;">Meeting Schedule</div>
          <FilterDaysDialog/>
      </v-layout>

      <v-list  class="pa-0">

        <v-list-item v-for="(item, index) in meetingScheduleList" :key="index" class="py-0 px-0 mb-4">
          <v-layout row class="ga-3" >
          <v-avatar
            size="40"
            color="transparent"
            style="border-radius: 8px;"
            
          >
            <v-img :src="item.profielImg" lazy alt="meetingprofileimg"/>
          </v-avatar>
           <v-layout row class="justify-space-between flex-wrap ga-2" >
            <div class="flex-column" >
            <div style="font-size: 15px;color: #676a7b;">{{ item.aboutMeeting }}</div>
            <div class="d-flex ga-2">
              <v-icon size="16">mdi-calendar-blank-outline</v-icon>
              <div style="font-size: 13px;color: #676a7b;">{{ item.timeing }}</div>
            </div>
          </div>
          <div>
          <v-chip close :color="item.chipColor" density="compact" class="font-weight-medium">{{ item.chipContent }}</v-chip>
        </div>
           </v-layout>
          
          </v-layout>
        </v-list-item>
      </v-list>
    
      </v-container>
      

      
    </v-card>
  </v-col>

<!-- External Links  card -->
 <v-col cols="12" lg="4" md="6" sm="6" order-sm="6" order-md="7">
    <v-card elevation="3" rounded="lg" class="h-100">
      <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: center;">
         <div class="font-weight-semibold" style="font-size: 18px;">External Links</div>
          <RefreshUpdateDialog/>
      </v-layout>
      <ExternalLinksChart/>
      
      <v-layout v-for="(item, index) in ExternalLinkReport" :key="index" row class=" align-center mb-2">
        <div class="d-flex align-center">
          <v-icon color="#666cff">mdi-circle-medium</v-icon>
          <p  style="font-size: 13px;color:#262b43 ">{{ item.content }}</p>
        </div>
          <v-spacer></v-spacer>
          <div class="d-flex justify-space-between align-center w-50" >
        <div class="d-flex" style="font-size: 13px; color:#676a7b">{{ item.reportNumber }}</div>
        <div class="d-flex align-center">
          <div  style="font-size: 13px;color:#262b43">{{item.percentage}}%</div>
          <v-icon :color="item.iconcolor" :icon="item.icon"/>
        </div>
        </div>
        
      </v-layout>
      </v-container>
      

      
    </v-card>
  </v-col>

  <!-- Payment history card -->

   <v-col cols="12" lg="4" md="6" sm="6" order-sm="7" order-md="8">
    <v-card elevation="3" rounded="lg" class="h-100">
      <v-container fluid>
        <v-layout class="mb-2" row style="justify-content: space-between;align-items: center;">
         <div class="font-weight-semibold" style="font-size: 18px;">Payment History</div>
          <FilterDaysDialog/>
      </v-layout>
<!-- payment table -->
  <v-row class="text-caption text-medium-emphasis pb-2">
    <v-col cols="6">CARD</v-col>
    <v-col cols="3">DATE</v-col>
    <v-col cols="3" class="text-end">SPEND</v-col>
  </v-row>

  <v-divider class="mb-2" />

  <!-- Rows -->
  <v-row
    v-for="(item, i) in payments"
    :key="i"
    class="align-center pa-0"
  >
    <!-- CARD -->
    <v-col cols="6" class="d-flex align-center ga-3 pa-1 px-sm-4 py-sm-2">
      <v-avatar
        size="46"
        rounded="sm"
        class="bg-grey-lighten-4 "
        style="height: 28px;"
        
      >
        <v-img :src="item.logo" lazy contain />
      </v-avatar>

      <div>
        <div class="font-weight-medium">
          *{{ item.last4 }}
        </div>
        <div style="color: #676a7b;" class="text-caption text-medium-emphasis">
          {{ item.type }}
        </div>
      </div>
    </v-col>

    <!-- DATE -->
    <v-col cols="3" style="color: #676a7b;" class="text-caption pa-1 px-sm-4 py-sm-2">
      {{ item.date }}
    </v-col>

    <!-- SPEND -->
    <v-col cols="3" class="text-end pa-1 pa-sm-3">
      <div class="font-weight-medium" style="font-size:15px;color: #262b43 ;">
        -${{ item.spend }}
      </div>
      <div class="text-caption text-medium-emphasis" style="color: #676a7b;">
        ${{ item.balance }}
      </div>
    </v-col>
  </v-row>


      </v-container>
      

      
    </v-card>
  </v-col>

  <!-- Most sales in country card -->
   <v-col cols="12" lg="4" md="4" sm="6" order-sm="8" order-md="9">
  <v-card elevation="3" rounded="lg" class="h-100">
      <v-container fluid>
        <v-layout class="mb-2 justify-space-between align-center" row >
         <div class="font-weight-semibold" style="font-size: 18px;">Most Sales in Countries</div>
          <FilterDaysDialog/>
      </v-layout>
      <div class="d-flex align-center ">
        <h1 class="mr-2" style="font-size:42px">$24,895</h1>
        <v-chip close color="#72e128" density="compact">+42%</v-chip>
      </div>
       <p class="mb-4"  style="color: #676a7b;">Sales Last 90 Days</p>

       <v-divider></v-divider>
        <!-- ROWS -->
         <div v-for="(country, i) in MostsalescountriesList"
          :key="i"
          no-gutters 
           >
        <v-row
        class="pt-3 pl-3 pb-3 align-center w-100"
        >
          <!-- country -->
          <v-col cols="5">
            <div class="font-weight-medium" style="color: #262b43;">{{ country.countryName }}</div>
          </v-col>

          <!-- count -->
          <v-col cols="4" class="text-medium-emphasis" style="color: #262b43; text-align: end;">
            {{ country.count }}
          </v-col>

          <!-- percenatage -->
          <v-col cols="3">
            <div class="d-flex align-center ga-2" style="color: #262b43;">
              {{ country.percentage }}%
              <v-icon :color="country.iconcolor" size="18">
                {{ country.Icon }}
              </v-icon>
            </div>
             
          </v-col>

        
          
        </v-row>
<v-divider v-if="i!==MostsalescountriesList.length-1"></v-divider>
        </div>
      
      </v-container>
   

  </v-card>
</v-col>

  <!-- User details with email role and status -->

<v-col cols="12" lg="8" md="8" sm="12" order-sm="10" order-md="10" >
  <v-card elevation="3" rounded="lg" class="h-100">

    <!-- SCROLL WRAPPER -->
    <v-sheet class="overflow-x-scroll overflow-y-hidden scrollwidth ">

      <!-- TABLE WIDTH CONTROLLER -->
      <div style="min-width: 700px">

        <!-- HEADER -->
        <v-row
          no-gutters
          class="text-caption text-medium-emphasis font-weight-semibold pa-3 "
          style="color:#262b43; background: #f5f5f7;"
        >
          <v-col cols="4">USER</v-col>
          <v-col cols="4">EMAIL</v-col>
          <v-col cols="2">ROLE</v-col>
          <v-col cols="2">STATUS</v-col>
        </v-row>

        <v-divider />

        <!-- ROWS -->
         <div v-for="(user, i) in baseItems"
          :key="i"
          no-gutters 
           >
        <v-row
        class="pa-2 align-center w-100"
        >
          <!-- USER -->
          <v-col cols="4" class="pa-0">
            <div class="d-flex align-center ga-3 px-3 py-2">
              <v-avatar size="36" class="cursor-pointer">
                <v-img :src="user.avatar" />
              </v-avatar>

              <div>
                <div class="font-weight-medium">{{ user.name }}</div>
                <div class="text-caption text-medium-emphasis">
                  @{{ user.username }}
                </div>
              </div>
            </div>
          </v-col>

          <!-- EMAIL -->
          <v-col cols="4" class="text-medium-emphasis">
            {{ user.email }}
          </v-col>

          <!-- ROLE -->
          <v-col cols="2">
            <div class="d-flex align-center ga-2">
              <v-icon :color="user.roleColor" size="18">
                {{ user.roleIcon }}
              </v-icon>
              {{ user.role }}
            </div>
          </v-col>

          <!-- STATUS -->
          <v-col cols="2" class="pr-0">
            <v-chip
              size="small"
              variant="tonal"
              class="font-weight-medium"
              :color="user.statusColor"
            >
              {{ user.status }}
            </v-chip>
          </v-col>
          
        </v-row>
<v-divider></v-divider>
        </div>
        

      </div>
    </v-sheet>

  </v-card>
</v-col>
    </v-row>



  </v-container>
</template>
<script>
import OrganicSessionChart from '@/components/dashboard/CRMComponents/cards/OrganicSessionChart.vue';
import ProjectTimelineChart from '@/components/dashboard/CRMComponents/cards/ProjectTimelineChart.vue';
import TotalGrowthChart from '@/components/dashboard/CRMComponents/cards/TotalGrowthChart.vue';
import TotalProfitChart from '@/components/dashboard/CRMComponents/cards/TotalProfitChart.vue';
import WeeklyOverviewChart from '@/components/dashboard/CRMComponents/cards/WeeklyOverviewChart.vue';
import FilterDaysDialog from '@/components/dashboard/CRMComponents/Dialogs/FilterDaysDialog.vue';
import RefreshUpdateDialog from '@/components/dashboard/CRMComponents/Dialogs/RefreshUpdateDialog.vue';
import MonthlyBudgetChart from '@/components/dashboard/CRMComponents/cards/MonthlyBudgetChart.vue';
import ExternalLinksChart from '@/components/dashboard/CRMComponents/cards/ExternalLinksChart.vue';
import faceBooklogo from '@/assets/facebook-logo.svg'
import dribblelogo from '@/assets/dribble.svg'
import xlogo from '@/assets/x.png'
import instagramlogo from '@/assets/instagram.svg'
import img1 from '@/assets/1.png'
import img2 from '@/assets/2.png'
import img3 from '@/assets/5.png'
import img4 from '@/assets/6.png' 
import visacard from '@/assets/visacard.png'
import mastercard from '@/assets/mastercard.png'
import americancard from '@/assets/americancard.png'
export default {
  components:{
TotalProfitChart,
TotalGrowthChart,
OrganicSessionChart,
FilterDaysDialog,
ProjectTimelineChart,
RefreshUpdateDialog,
WeeklyOverviewChart,
MonthlyBudgetChart,
ExternalLinksChart
  },
  data(){
    return{
      ordersales:[
        {icon:'mdi-cart-outline',iconcolor:'#666cff',backg:'#e7e7ff',percentage:'+22',numbers:'155k',about:'Total Orders',chip:'Last 4 Month'},
        {icon:'mdi-briefcase-variant-outline',iconcolor:'#72e128',backg:'#e8fadd',percentage:'+38',numbers:'$13.4k',about:'Total Sales',chip:'Last Six Month'}
      ],
      profitgrowth:[
        {dollars:'$88.5k',color:'ff4d49 ',percentage:'-18',about:'Total Profit',components:'TotalProfitChart'},
        {dollars:'$27.9k',color:'#72e128',percentage:'+16',about:'Total Growth',components:'TotalGrowthChart'}
      ],
      projectLists:[
        {listicon:'mdi-cellphone',listiconColor:'#666cff',avatharcolor:'#e7e7ff',listheading:'IOS Application',listabout:'Task 840/2.5k'},
        {listicon:'mdi-creation',listiconColor:'#72e128',avatharcolor:'#e8fadd',listheading:'Web Application',listabout:'Task 99/1.42k'},
        {listicon:'mdi-credit-card-outline',listiconColor:'#6d788d',avatharcolor:'#e8e9ed',listheading:'Bank Dashboard',listabout:'Task 58/100'},
        {listicon:'mdi-pencil-ruler',listiconColor:'#26c6f9',avatharcolor:'#dcf6fe',listheading:'UI Kit Design',listabout:'Task 120/350'},
      ],
      socialNetworkList:[
        {logoImages:faceBooklogo,platform:'Facebook',platformAbout:'Social Media',count:'12,348',chipColor:'#72e128',chipContent:'+12'},
        {logoImages:dribblelogo,platform:'Dribbble',platformAbout:'Community',count:'8,450',chipColor:'#72e128',chipContent:'+32'},
        {logoImages:xlogo,platform:'Twitter',platformAbout:'Social Media',count:'350',chipColor:'#ff4d49',chipContent:'-18'},
        {logoImages:instagramlogo,platform:'Instagram',platformAbout:'Social Media',count:'25,566',chipColor:'#72e128',chipContent:'+42'},
      ],
      meetingScheduleList:[
        {profielImg:img1,aboutMeeting:'Call with Woods',timeing:'21 Jul | 08:20-10:30',chipColor:'#666cff',chipContent:'Business'},
        {profielImg:img3,aboutMeeting:'Conference call',timeing:'21 Jul | 08:20-10:30',chipColor:'#fdb528',chipContent:'Dinner'},
        {profielImg:img2,aboutMeeting:'Meeting with Mark',timeing:'21 Jul | 08:20-10:30',chipColor:'#6d788d',chipContent:'Meetup'},
        {profielImg:img4,aboutMeeting:'Meeting in Oakland',timeing:'21 Jul | 08:20-10:30',chipColor:'#ff4d49',chipContent:'Dinner'},
        {profielImg:img2,aboutMeeting:'Call with hilda',timeing:'21 Jul | 08:20-10:30',chipColor:'#72e128',chipContent:'Meditation'},
        {profielImg:img3,aboutMeeting:'Meeting with Carl',timeing:'21 Jul | 08:20-10:30',chipColor:'#666cff',chipContent:'Business'},
      ],
      ExternalLinkReport:[
        {content:'Google Analytics',reportNumber:'$845k',percentage:'82',icon:'mdi-chevron-down',iconcolor:'red'},
        {content:'Facebook Ads',reportNumber:'$12.5k',percentage:'52',icon:'mdi-chevron-up',iconcolor:'#72e128'}

      ],
       headers: [
      { text: "CARD", value: "card", sortable: false },
      { text: "DATE", value: "date", sortable: false },
      { text: "SPEND", value: "spend", align: "end", sortable: false },
    ],
     payments: [
      {
        logo: visacard,
        last4: "4399",
        type: "Credit Card",
        date: "05/Jan",
        spend: "2,820",
        balance: "10,450",
      },
      {
        logo: mastercard,
        last4: "5545",
        type: "Debit Card",
        date: "12/Feb",
        spend: "345",
        balance: "8,709",
      },
      {
        logo: americancard,
        last4: "9860",
        type: "ATM Card",
        date: "24/Feb",
        spend: "999",
        balance: "25,900",
      },
       {
        logo: visacard,
        last4: "4300",
        type: "Credit Card",
        date: "08/Mar",
        spend: "8,453",
        balance: "9,233",
      },
      {
        logo: mastercard,
        last4: "5545",
        type: "Debit Card",
        date: "15/Apr",
        spend: "24",
        balance: "500",
      },
      {
        logo: americancard,
        last4: "4399",
        type: "Credit Card",
        date: "28/Apr",
        spend: "299",
        balance: "1,380",
      }
    ],
     tableheaders : [
     { title: 'USER', value: 'name' },   // 👈 change
  { title: 'EMAIL', value: 'email' },
  { title: 'ROLE', value: 'role' },
  { title: 'STATUS', value: 'status' },
  ],
   baseItems: [
  {
    name: 'Jordan Stevenson',
    username: 'amiccoo',
    email: 'susanna.Lind57@gmail.com',
    role: 'Admin',
    roleIcon: 'mdi-crown-outline',
    roleColor: 'primary',
    status: 'Pending',
    statusColor: 'warning',
    avatar: img1,
  },
  {
    name: 'Benedetto Rossiter',
    username: 'brossiter15',
    email: 'estelle.Bailey10@gmail.com',
    role: 'Editor',
    roleIcon: 'mdi-pencil-box-outline',
    roleColor: 'orange',
    status: 'Active',
    statusColor: 'success',
    avatar: img2,
  },
  {
    name: 'Bentlee Emblin',
    username: 'bemblinf',
    email: 'milo86@hotmail.com',
    role: 'Author',
    roleIcon: 'mdi-monitor',
    roleColor: 'red',
    status: 'Active',
    statusColor: 'success',
    avatar: img3,
  },
  {
    name: 'Bertha Biner',
    username: 'bbinerh',
    email: 'lonnie35@hotmail.com',
    role: 'Editor',
    roleIcon: 'mdi-pencil-box-outline',
    roleColor: 'orange',
    status: 'Pending',
    statusColor: 'warning',
    avatar: img4,
  },
  {
    name: 'Beverlie Krabbe',
    username: 'bkrabbed',
    email: 'ahmad_Collins@yahoo.com',
    role: 'Maintainer',
    roleIcon: 'mdi-chart-pie',
    roleColor: 'info',
    status: 'Inactive',
    statusColor: 'grey',
    avatar: img3,
  },

   {
    name: 'Bradan Rosebotham',
    username: 'brosebothamz',
    email: 'tillman.Gleason68@hotmail.com',
    role: 'Editor',
    roleIcon: 'mdi-pencil-box-outline',
    roleColor: 'orange',
    status: 'Pending',
    statusColor: 'orange',
    avatar: img2,
  },

   {
    name: 'Bree Kilday',
    username: 'bkildayr',
    email: 'otho21@gmail.com',
    role: 'Subscriber',
    roleIcon: 'mdi-account-outline',
    roleColor: 'green',
    status: 'Active',
    statusColor: 'green',
    avatar: img1,
  },
],
MostsalescountriesList:[
  {countryName:'Australia',count:'18,879',percentage:'15',Icon:'mdi-chevron-down',iconcolor:'red'},
  {countryName:'Canada',count:'10,357',percentage:'85',Icon:'mdi-chevron-up',iconcolor:'green'},
  {countryName:'India',count:'4,860',percentage:'48',Icon:'mdi-chevron-up',iconcolor:'green'},
  {countryName:'United State',count:'899',percentage:'16',Icon:'mdi-chevron-down',iconcolor:'red'},
  {countryName:'Brazil',count:'18',percentage:'12',Icon:'mdi-chevron-up',iconcolor:'green'},


]


    }
  }
  
}
</script>
<style >  
.scrollwidth {
  scrollbar-width: thin;
}
</style>