<template>
<v-menu
  location="bottom end"
  offset="8"
  contained
  eager
>
  <!-- ACTIVATOR -->
  <template #activator="{ props }">
    <v-icon
      v-bind="props"
      size="22"
      class="cursor-pointer"
      color="black"
    >
      mdi-translate
    </v-icon>
  </template>

  <!-- MENU CONTENT -->
  <v-list
    density="compact"
    min-width="250px"
    elevation="1"
  >
      <v-list-item
      v-for="(item, index) in languages" :key="index"
        link
        :active="selectedLanguage===item"
        color="#666cff"
        @click="onSelect(item)"
      >
        <v-list-item-title color="white">{{ item }}</v-list-item-title>
      </v-list-item>
  </v-list>
</v-menu>
</template>
<script>
export default {
  data(){
    return{
   languages:['English','French','Arabic','German'],
   selectedLanguage:'English'
    }
  },
  methods:{
   onSelect (language){
      this.selectedLanguage=language
    }
  }, 
}
</script>
<style >

  
</style>