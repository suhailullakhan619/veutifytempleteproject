<template>
  <v-menu location="bottom end" offset="8" contained
  eager>
    <!-- ACTIVATOR -->
    <template #activator="{ props }">
      <v-btn icon color="transparent" elevation="0" v-bind="props">
        <v-badge
          dot
          color="red"
          offset-x="2"
          offset-y="2"
          class="notificationdot"
        >
          <v-icon size="22" color="black">mdi-bell-outline</v-icon>
        </v-badge>
      </v-btn>
    </template>

    <!-- MENU CARD -->
    <v-card class="notification-card" elevation="1">
      <!-- 🔒 HEADER (FIXED) -->
      <div class="notification-header">
        <div class="d-flex justify-space-between align-center">
          <span class="font-weight-medium">Notifications</span>

          <div class="d-flex ga-2 align-center">
            <v-chip color="#666cff" size="small">8 New</v-chip>
            <v-tooltip location="top" text="Mark all as read">
              <template #activator="{props}">
              <v-icon v-bind="props" size="20">mdi-email-open-outline</v-icon>
              </template>
            </v-tooltip>
            
          </div>
        </div>
      </div>

      <v-divider />

      <!-- 🔄 SCROLLABLE BODY -->
      <div class="notification-body">
        <v-list density="compact">
          <template v-for="(item, index) in NotificationItmes" :key="index">
            <v-list-item align-start lines="three " link>
              <!-- AVATAR -->
              <template #prepend>
                <v-avatar size="40" color="#e8fadd">
                  <v-icon v-if="item.vIcon" color="#72e128">
                    {{ item.vIcon }}
                  </v-icon>
                  <v-img v-else :src="item.profileImg" cover />
                </v-avatar>
              </template>

              <!-- TEXT -->
              <v-layout row class="notificationgrid">
                <v-layout class="d-flex flex-column">
                  <p class="fontsize mb-1" style="color: black">
                    {{ item.messageTitle }}
                  </p>

                  <p class="fontsize mb-1" style="color: #676a7b">
                    {{ item.messagedes }}
                  </p>

                  <p class="fontsize" style="color: #a8aab4">
                    {{ item.timing }}
                  </p>
                </v-layout>
                <v-layout class="align-start justify-center">
                  <div class="append-top-center">
                    <v-badge v-if="item.badge" dot color="#666cff" />
                  </div>
                </v-layout>
              </v-layout>
            </v-list-item>

            <v-divider />
          </template>
        </v-list>
      </div>

      <v-divider />

      <!-- 🔒 FOOTER (FIXED) -->
      <div class="notification-footer">
        <v-btn block color="#666cff" variant="flat" class="text-none">
          View All Notifications
        </v-btn>
      </div>
    </v-card>
  </v-menu>
</template>
<script>
import profile1 from "@/assets/1.png";
import profile2 from "@/assets/2.png";
import profile3 from "@/assets/5.png";
import profile4 from "@/assets/6.png";
export default {
  data() {
    return {
      NotificationItmes: [
        {
          profileImg: profile1,
          messageTitle: "Congratulation Lettiw 🎉",
          messagedes: "Won the monthly best seller gold badge",
          timing: "1h ago",
          badge: true,
        },
        {
          vIcon: "mdi-cart-outline",
          messageTitle: "Whoo! You have new order 🛒",
          messagedes: "ACME Inc. made new order $1,154",
          timing: "1 days ago",
          badge: true,
        },
        {
          profileImg: profile2,
          messageTitle: "Charles Franklin",
          messagedes: "Accepted your connection",
          timing: "12h ago",
          badge: true,
        },
        {
          profileImg: profile3,
          messageTitle: "New Message ✉️",
          messagedes: "You have new message from Natalie",
          timing: "1h ago",
        },
        {
          vIcon: "mdi-chart-arc",
          messageTitle: "Monthly report is generated",
          messagedes: "July monthly financial report is generated ",
          timing: "3 days ago",
        },
        {
          profileImg: profile4,
          messageTitle: "Application has been approved 🚀",
          messagedes: "Your ABC project application has been approved.",
          timing: "2 days ago",
          badge: true,
        },
        {
          profileImg: profile2,
          messageTitle: "Send connection request",
          messagedes: "Peter sent you connection request",
          timing: "4 days ago",
          badge: true,
        },
      ],
    };
  },
  methods: {},
};
</script>
<style>
.profileimage {
  width: 40px;
  height: 40px;
  object-fit: contain;
  border: none;
}

.notification-card {
  max-width: 380px;
  width: 100%;
  max-height: 450px;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.notificationgrid {
  display: grid;
  grid-template-columns: 1fr 20px;
}
@media (max-width: 450px) {
  .notification-card {
    max-width: 280px;
     max-height: 500px;
  }
}

/* HEADER */
.notification-header {
  padding: 12px 16px;
  flex-shrink: 0;
}

/* BODY (SCROLLABLE) */
.notification-body {
  flex: 1;
  overflow-y: scroll;
  scrollbar-width: thin;
}

/* FOOTER */
.notification-footer {
  padding: 12px;
  flex-shrink: 0;
}

/* BADGE ALIGNMENT */
.append-top-center {
  display: flex;
  align-items: flex-start;
  padding-top: 6px;
}

/* FONT */
.fontsize {
  font-size: 13px;
}
.notificationdot .v-badge__badge {
  border: 1px solid white;
}
</style>
