<template>
  <v-menu location="bottom end" offset="8" contained
  eager>
    <!-- ACTIVATOR -->
    <template #activator="{ props }">
      <v-btn
        icon
        color="transparent"
        elevation="0"
        rounded="circle"
        v-bind="props"
        ><v-icon size="22" color="black">mdi-star-outline</v-icon></v-btn
      >
    </template>

    <v-card class="options-card" elevation="1">
      <!-- 🔒 HEADER (FIXED) -->
      <div class="options-header">
        <div class="d-flex justify-space-between align-center">
          <span class="font-weight-medium">Shortcuts</span>
          <v-tooltip location="top" text="Add Shortcuts">
            <template #activator="{ props }">
    <v-btn
      v-bind="props"
      icon
      elevation="0"
      variant="text"
    >
      <v-icon size="20">mdi-plus</v-icon>
    </v-btn>
            </template>
          </v-tooltip> 
        </div>
      </div>
      <v-divider />

      <div class="optionsbody">
        <v-row no-gutters>
          <v-col
            v-for="(item, index) in shortcuts"
            :key="index"
            cols="6"
            class="shortcut-cell"
          >
            <div class="shortcut-item">
              <div class="shortcut-icon">
                <v-icon size="26">{{ item.icon }}</v-icon>
              </div>

              <div class="shortcut-title">
                {{ item.title }}
              </div>

              <div class="shortcut-subtitle">
                {{ item.subtitle }}
              </div>
            </div>
          </v-col>
        </v-row>
      </div>
    </v-card>
  </v-menu>
</template>
<script>
export default {
  data() {
    return {
      shortcuts: [
        {
          icon: "mdi-calendar-month",
          title: "Calendar",
          subtitle: "Appointments",
        },
        {
          icon: "mdi-file-document-outline",
          title: "Invoice App",
          subtitle: "Manage Accounts",
        },
        {
          icon: "mdi-account-outline",
          title: "User App",
          subtitle: "Manage Users",
        },
        {
          icon: "mdi-shield-account-outline",
          title: "Role Management",
          subtitle: "Permission",
        },
        {
          icon: "mdi-view-dashboard-outline",
          title: "Dashboard",
          subtitle: "Analytics",
        },
        {
          icon: "mdi-cog-outline",
          title: "Settings",
          subtitle: "Configuration",
        },
        {
          icon: "mdi-help-circle-outline",
          title: "FAQs",
          subtitle: "FAQs & Articles",
        },
        {
          icon: "mdi-cellphone-dock",
          title: "Modals",
          subtitle: "Useful Popups",
        },
      ],
    };
  },
};
</script>
<style>
.options-card {
  max-width: 90vw;   
  width: 380px;
  max-height: 450px;
  display: flex;
  flex-direction: column;
}


/* HEADER (FIXED) */
.options-header {
  padding: 12px 16px;
  flex-shrink: 0;
}


/* MOBILE */
@media (max-width: 450px) {
  .options-card {
    max-width: 280px;
  }
}

/* SCROLLABLE BODY */
.optionsbody {
  flex: 1;
  overflow-y: auto;
  scrollbar-width: thin;
}

/* GRID CELL */
.shortcut-cell {
  border-right: 1px solid #eee;
  border-bottom: 1px solid #eee;
}

/* Remove right border on even columns */
.shortcut-cell:nth-child(2n) {
  border-right: none;
}

/* TILE */
.shortcut-item {
  height: 130px;
  padding: 16px;
  cursor: pointer;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  transition: background 0.2s ease;
}

.shortcut-item:hover {
  background: #f5f5f9;
}

/* ICON */
.shortcut-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f1f1f4;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 8px;
}

/* TEXT */
.shortcut-title {
  font-weight: 500;
  font-size: 14px;
}

.shortcut-subtitle {
  font-size: 12px;
  color: #8a8d93;
}
</style>
