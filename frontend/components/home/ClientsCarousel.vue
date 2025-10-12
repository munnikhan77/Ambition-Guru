<template>
  <Carousel
    v-if="clients.length > 0"
    v-bind="carouselConfig"
    :autoplay="1500"
    :infinite="true"
    style="background: linear-gradient(3.27deg, #FBFCFE -105.87%, #FBFCFE -105.87%, rgba(253, 242, 251, 1) 224%);"
  >
    <Slide v-for="client in clients" :key="client.id">
      <img :src="client.logo" :alt="client.name" class="h-[40px]" />
    </Slide>
  </Carousel>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { Carousel, Slide } from "vue3-carousel";
import "vue3-carousel/carousel.css";
import { useClientStore } from "~/stores/clients";

import esewa from "~/assets/svgs/clients/esewa.svg";
import annapurna_media from "~/assets/svgs/clients/annapurna-media.svg";
import brij_cement from "~/assets/svgs/clients/brij-cement.svg";
import cg_learning from "~/assets/svgs/clients/cg-learning.svg";
import news_karkhana from "~/assets/svgs/clients/news-karkhana.svg";

const carouselConfig = {
  itemsToShow: 3, // Show 1 item on mobile
  wrapAround: true,
  breakpoints: {
    640: {
      itemsToShow: 3, // Show 2 items on small screens
    },
    768: {
      itemsToShow: 3, // Show 3 items on medium screens
    },
    1024: {
      itemsToShow: 7, // Show 5 items on large screens
    },
  },
};

const clientStore = useClientStore();

// Fallback clients
const fallbackClients = [
  { id: 1, name: "eSewa", logo: esewa },
  { id: 2, name: "Annapurna Media", logo: annapurna_media },
  { id: 3, name: "Brij Cement", logo: brij_cement },
  { id: 4, name: "CG Learning", logo: cg_learning },
  { id: 5, name: "News Karkhana", logo: news_karkhana },
];

// Mapping clients from API
const clients = computed(() => {
  const apiClients = clientStore.clients as any[];
  
  if (!apiClients || apiClients.length === 0) {
    return fallbackClients;
  }

  return apiClients.map((client: any) => ({
    id: client.id,
    name: client.name || "Client",
    logo: client.upload?.path || "",
  }));
});

onMounted(async () => {
  await clientStore.getClients();
});
</script>
