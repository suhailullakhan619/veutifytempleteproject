<template>
  <v-menu location="bottom end" offset="8">
    <!-- ACTIVATOR -->
    <template #activator="{ props }">
      <div class="d-flex">
        <v-btn
          elevation="0"
          style="
            color: #666cff;
            border: 1px solid #666cff;
            border-right: none;
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
          "
        >
          {{ selectedMonth }}
        </v-btn>
        <div
          v-bind="props"
          elevation="0"
          class="d-flex align-center justify-center px-0 py-0"
          style="
            color: #666cff;
            width: 36px;
            height: 36px;
            border: 1px solid #666cff;
            border-radius: 4px;
            border-left: none;
            border-top-left-radius: 0;
            border-bottom-left-radius: 0;
          "
        >
          <v-icon>mdi-chevron-down</v-icon>
        </div>
      </div>
    </template>

    <!-- MENU CONTENT -->
      <v-list
    density="compact"
    min-width="160px"
    elevation="1"
  >
      <v-list-item
      v-for="(item, index) in themesitems" :key="index"
        link
        :active="selectedMonth===item.content"
        color="#666cff"
        @click="onSelect(item)"
      >
        <v-list-item-title style="color:#262b43 ;">{{ item.content }}</v-list-item-title>
      </v-list-item>
  </v-list>
  </v-menu>
</template>
<script>
export default {
  data() {
    return {
      themesitems: [
        { content: "January" },
        { content: "February" },
        { content: "March" },
        { content: "April" },
        { content: "May" },
        { content: "June" },
        { content: "July" },
        { content: "August" },
        { content: "September" },
        { content: "October" },
        { content: "November" },
        { content: "December" }
      ],
      selectedMonth:'January'
    };
  },
  methods:{
   onSelect (theme){
      this.selectedMonth=theme.content;
    }
  }
};
</script>
<style></style>
