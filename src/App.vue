<template>
  <v-app>
    <!-- navigation drawer -->
    <v-navigation-drawer
      v-model="drawer"
      :rail="mdAndUp ? rail : false"
      :permanent="mdAndUp"
      :temporary="!mdAndUp"
      expand-on-hover
      @mouseleave="onDrawerLeave"
      
    >
      <v-list>
        <v-list-item
          title="Materialize"
          class="navigationheader"
          density="compact"
        >
        <template #prepend>
    <div class="brand-icon">
      <svg width="32" height="18" viewBox="0 0 38 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30.0944 2.22569C29.0511 0.444187 26.7508 -0.172113 24.9566 0.849138C23.1623 1.87039 22.5536 4.14247 23.5969 5.92397L30.5368 17.7743C31.5801 19.5558 33.8804 20.1721 35.6746 19.1509C37.4689 18.1296 38.0776 15.8575 37.0343 14.076L30.0944 2.22569Z" fill="currentColor"></path>
      <path d="M30.171 2.22569C29.1277 0.444187 26.8274 -0.172113 25.0332 0.849138C23.2389 1.87039 22.6302 4.14247 23.6735 5.92397L30.6134 17.7743C31.6567 19.5558 33.957 20.1721 35.7512 19.1509C37.5455 18.1296 38.1542 15.8575 37.1109 14.076L30.171 2.22569Z" fill="url(#paint0_linear_2989_100980)" fill-opacity="0.4"></path>
      <path d="M22.9676 2.22569C24.0109 0.444187 26.3112 -0.172113 28.1054 0.849138C29.8996 1.87039 30.5084 4.14247 29.4651 5.92397L22.5251 17.7743C21.4818 19.5558 19.1816 20.1721 17.3873 19.1509C15.5931 18.1296 14.9843 15.8575 16.0276 14.076L22.9676 2.22569Z" fill="currentColor"></path>
      <path d="M14.9558 2.22569C13.9125 0.444187 11.6122 -0.172113 9.818 0.849138C8.02377 1.87039 7.41502 4.14247 8.45833 5.92397L15.3983 17.7743C16.4416 19.5558 18.7418 20.1721 20.5361 19.1509C22.3303 18.1296 22.9391 15.8575 21.8958 14.076L14.9558 2.22569Z" fill="currentColor"></path>
      <path d="M14.9558 2.22569C13.9125 0.444187 11.6122 -0.172113 9.818 0.849138C8.02377 1.87039 7.41502 4.14247 8.45833 5.92397L15.3983 17.7743C16.4416 19.5558 18.7418 20.1721 20.5361 19.1509C22.3303 18.1296 22.9391 15.8575 21.8958 14.076L14.9558 2.22569Z" fill="url(#paint1_linear_2989_100980)" fill-opacity="0.4"></path>
      <path d="M7.82901 2.22569C8.87231 0.444187 11.1726 -0.172113 12.9668 0.849138C14.7611 1.87039 15.3698 4.14247 14.3265 5.92397L7.38656 17.7743C6.34325 19.5558 4.04298 20.1721 2.24875 19.1509C0.454514 18.1296 -0.154233 15.8575 0.88907 14.076L7.82901 2.22569Z" fill="currentColor"></path>
      <defs>
        <linearGradient id="paint0_linear_2989_100980" x1="5.36642" y1="0.849138" x2="10.532" y2="24.104" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-opacity="1"></stop>
          <stop offset="1" stop-opacity="0"></stop>
        </linearGradient>
        <linearGradient id="paint1_linear_2989_100980" x1="5.19475" y1="0.849139" x2="10.3357" y2="24.1155" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-opacity="1"></stop>
          <stop offset="1" stop-opacity="0"></stop>
        </linearGradient>
      </defs>
    </svg>
    </div>
  </template>
          <template v-slot:append>
            <v-btn
              :icon="rail?'mdi-chevron-double-left':'mdi-chevron-double-right'"
              variant="text"
              @click.stop="toggleRail"
            ></v-btn>
          </template>
        </v-list-item>
      </v-list>

      <v-divider></v-divider>

      <v-list density="compact" nav>

                <v-list-group value="Dashboard" :model-value="showDashboardItems">
          <template v-slot:activator="{ props }">
            <v-list-item
              v-bind="props"
              title="Dashboard"
              prepend-icon="mdi-view-dashboard-outline"
              :class="{ 'group-active': isDashboardActive }"
            ></v-list-item>
          </template>
           
          
          <v-list-item
            v-for="([title,to], i) in pages"
            :key="i"
            prepend-icon="mdi-circle-medium"
            :title="title"
            :value="title"
            :to="to"
            class="admin-item"
            active-class="activepage"
           @click="ondashboardchildclick"
          ></v-list-item>
        </v-list-group>

        <v-list-item v-for="(item, index) in navigationOptions" :key="index"
          :prepend-icon="item.prependicon"
          :title="item.title"
          :value="item.value"
          :to="item.to"
          @click="onNavItemClick"
          class="navigationlistitem"

        ></v-list-item>
      </v-list>
    </v-navigation-drawer>
    <!-- APP BAR -->
    <v-app-bar height="60" color="#f5f5f7" elevation="0" app class="headerbar">
      <!-- MOBILE MENU ICON -->
      <v-btn
        icon
        class="d-md-none ml-0"
        variant="text"
        @click="drawer = !drawer"
      >
        <v-icon size="26">mdi-menu</v-icon>
      </v-btn>

      <!-- SEARCH -->
      <div class="d-flex align-center ga-2">
        <v-icon class="d-none d-sm-flex">mdi-magnify</v-icon>
        <div class="search-wrapper d-none d-sm-flex align-center">
          <v-text-field
            density="compact"
            variant="plain"
            hide-details
            single-line
            placeholder="Search [CTRL + K]"
            class="searchfield"
          />
        </div>
      </div>

      <v-spacer />

      <!-- ACTION ICONS -->
      <v-icon size="22" class="d-sm-none">mdi-magnify</v-icon>

      <LanguageDialog />
      <ThemeDialog />
      <OptionsDialog />
      <NotificationDialog />

      <!-- PROFILE MENU -->
      <v-menu location="bottom end" offset="8">
        <template #activator="{ props }">
          <v-badge
            location="bottom right"
            offset-x="6"
            color="green"
            dot
            class="notificationdot"
          >
            <v-avatar v-bind="props" class="cursor-pointer">
              <v-img src="@/assets/1.png" />
            </v-avatar>
          </v-badge>
        </template>

        <v-card min-width="250" elevation="1">
          <v-list density="compact">
           
            <div  class="profileimagenamesec">
            <v-list-item>
              
              <template #prepend>
                <v-avatar>
                  <v-img src="@/assets/1.png" />
                </v-avatar>
              </template>

              <v-list-item-title>Suhail Khan</v-list-item-title>
              <v-list-item-subtitle>Admin</v-list-item-subtitle>
              
            </v-list-item>
            </div>

            <v-divider />

            <template v-for="(item, index) in ProfileOption" :key="index">
              <v-divider v-if="item.type === 'divider'" />

              <v-list-item
                v-else
                link
                density="compact"
                :prepend-icon="item.icon"
              >
                <v-list-item-title>{{ item.text }}</v-list-item-title>

                <template #append v-if="item.badge">
                  <v-badge :content="item.badge" color="#ff4d49" inline />
                </template>
              </v-list-item>
            </template>

            <v-divider />

            <v-list-item @click="logout">
              <v-btn
                color="#ff4d49"
                class="w-100 text-none"
                append-icon="mdi-logout"
              >
                Logout
              </v-btn>
            </v-list-item>
          </v-list>
        </v-card>
      </v-menu>
    </v-app-bar>
    <v-main>
      <div style="background-color: #f5f5f7">
        <router-view />
      </div>
    </v-main>
  </v-app>
</template>

<script>
import { useDisplay } from "vuetify";
import LanguageDialog from "@/components/Header/Dialogs/LanguageDialog.vue";
import ThemeDialog from "@/components/Header/Dialogs/ThemeDialog.vue";
import NotificationDialog from "@/components/Header/Dialogs/NotificationDialog.vue";
import OptionsDialog from "@/components/Header/Dialogs/OptionsDialog.vue";

export default {
  components: {
    LanguageDialog,
    ThemeDialog,
    NotificationDialog,
    OptionsDialog,
  },

  setup() {
    const { mdAndUp } = useDisplay();

    return { mdAndUp };
  },

  data() {
    return {
      drawer: false,
      rail: true,
      expandOnHover: true,
      dashboardOpen:true,
      ProfileOption: [
        { icon: "mdi-account-outline", text: "My Profile" },
        { icon: "mdi-cog-outline", text: "Settings" },
        { icon: "mdi-file-document-outline", text: "Billing Plan", badge: 4 },
        { type: "divider" },
        { icon: "mdi-currency-usd", text: "Pricing" },
        { icon: "mdi-help-circle-outline", text: "FAQ" },
      ],
      navigationOptions: [
        { prependicon: "mdi-home-city", title: "Home", value: "home",to:'/' },
        { prependicon: "mdi-account", title: "My Account", value: "account",to:'/account' },
        { prependicon: "mdi-information", title: "About", value: "about",to:'/about' },
      ],
       pages:[
    ['CRM','/dashboard/CRM' ],
    ['Logistics','/dashboard/Logistics'],
    ['eCommerce','/dashboard/Ecom']
  ],
    };
  },
  methods:{
  toggleRail() {
    if(!this.mdAndUp){
      this.drawer=false
      return
    }
  this.rail = !this.rail
  this.drawer = true
  this.expandOnHover = true   // ✅ always allow hover
   if (this.rail) {
      this.dashboardOpen = false   // ✅ close group when rail
    }
},
  onNavItemClick() {
  if (!this.mdAndUp) {
    // mobile
    this.drawer = false
  } else {
    // desktop
    this.expandOnHover = true
  }
},
onDrawerLeave() {
    if (this.rail) {
      this.dashboardOpen = false
    }
  },
  ondashboardchildclick(){
    if (this.mdAndUp) {
    this.rail = true
  }
    this.dashboardOpen = false
  }
},
  watch: {
  mdAndUp(val) {
    if (val) {
      this.drawer = true
      this.rail = true
      this.expandOnHover = true
    } else {
      this.drawer = false
      this.expandOnHover = false

    }
  },
  drawer(val) {
    if (!val) {
      this.dashboardOpen = false
    }
  },
  rail(val) {
    if (!val) {
      // drawer expanded (hover or click)
      this.dashboardOpen = true
    }
  }
}
,

  mounted() {
  if (this.mdAndUp) {
    this.drawer = true
    this.rail = true 
  }
},
computed: {
  showDashboardItems() {
     return  !this.rail  
  },
  isDashboardActive() {
    return this.pages.some(
      ([, route]) => this.$route.path.includes(route)
    )
  }
}

};
</script>

<style>
.v-toolbar__content{
  gap: 4px;
  padding: 8px;
}

.search-wrapper {
  width: 260px;
  flex: none; 
}

.searchfield {
  width: 100%;
}
.searchfield .v-field__input {
  padding: 0px 0px 3px 0;
}

.notificationdot .v-badge__badge {
  border: 1px solid white;
}
.brand-icon {
  width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666cff; /* 🔥 controls SVG color */
}

.svg-icon {
  display: block;
}
.navigationheader{
  padding: 0px;
}
.v-list-item--density-compact:not(.v-list-item--nav).v-list-item--one-line {
    /* padding-inline: 16px; */
    padding: 0px 10px;
    gap: 6px;
}
.navigationheader .v-list-item-title {
    font-size: 20px;
    letter-spacing: 0.009375em;
    line-height: 1.5;
    text-transform: none;
    font-weight: 600;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

.v-list-group__items .v-list-item {
    padding-inline-start: 8px!important;
    padding: 4px 8px 4px 8px;
}
.v-list-group__items .v-list-item--active {
  background-color: #666cff;
  color: white;
}

.v-list-group__items .v-list-item--active .v-icon  {
  color: white;
  
}
.navigationlistitem.v-list-item--active{
background-color: #666cff;
  color: white;  
}
.profileimagenamesec{
  padding:6px 0px ;
}

.group-active {
  background-color: lightgrey;
  color: black;
}
*{
  font-family: "Inter", -apple-system, blinkmacsystemfont, "Segoe UI", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif;;
}

</style>
