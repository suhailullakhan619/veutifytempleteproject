<template>
<v-menu
  location="bottom end"
  offset="8"
  contained
  eager
>
  <!-- ACTIVATOR -->
  <template #activator="{ props }">
    
  <v-btn icon color="transparent" elevation="0" v-bind="props"><v-icon
      size="22"
      class="cursor-pointer"
      color="black"
    >{{ btnIcon }}</v-icon>
  </v-btn>
  </template>

  <!-- MENU CONTENT -->
  <v-list
    density="compact"
    min-width="250px"
    elevation="1"
  >
      <v-list-item
      v-for="(item, index) in themesitems" :key="index"
        link
        :active="selectedtheme===item.theme"
        color="#666cff"
        @click="onSelect(item)"
        :prepend-icon="item.prependIcon"
      >
        <v-list-item-title>{{ item.theme }}</v-list-item-title>
      </v-list-item>
  </v-list>
</v-menu>
</template>
<script>
export default {
  data(){
    return{
      btnIcon:'mdi-white-balance-sunny',
   themesitems:[
    {theme:'Light',prependIcon:'mdi-white-balance-sunny'},
  {theme:'Dark',prependIcon:'mdi-weather-night'},
{theme:'System',prependIcon:'mdi-monitor'}],
   selectedtheme:'Light'
    }
  },
  methods:{
   onSelect (theme){
      this.selectedtheme=theme.theme;
      this.btnIcon=theme.prependIcon;
    }
  }, 
}
</script>
<style >
  
</style>