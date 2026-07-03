<template>
  <OurFeatures 
  v-if="features.length > 0"
    titlePrefix="Our" 
    titleHighlight="Features" 
    :features="features" 
  />
</template>

<script setup lang="ts">
import {ref,onMounted} from "vue";
import OurFeatures from "./OurFeatures.vue";
import youngImage from "~/assets/img/young.png";
import recordedClassImage from "~/assets/img/image2.png";
import assignmentImage from "~/assets/img/image3.png";
const { $api } = useNuxtApp();


const features = ref([]);

const fetchFeatures = async() =>{
  try{
    const response = await $api.get('/site/features');
    features.value = response.data.data
  }
  catch(error){
    console.error('Error fetching features:', error);
  }
}

onMounted(() => {
  fetchFeatures();
});
</script>
