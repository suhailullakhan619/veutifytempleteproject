<template>
<v-menu
  location="bottom end"
  offset="8"
>
  <!-- ACTIVATOR -->
  <template #activator="{ props }">
    <v-btn icon color="transparent" elevation="0" v-bind="props" size="28" >
          <v-icon color="grey" size="20"
      class="cursor-pointer"
      >mdi-dots-vertical</v-icon>
         </v-btn>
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
        :active="selectedcontent===item.content"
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
  data(){
    return{
   themesitems:[
    {content:'Last 28 Days'},
  {content:'Last Month'},
{content:'Last year'}],
   selectedcontent:''
    }
  },
  methods:{
   onSelect (theme){
      this.selectedcontent=theme.content;
    }
  }, 
}
</script>
<style >
  
</style>