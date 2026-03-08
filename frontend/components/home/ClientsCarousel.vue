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
import { computed, onMounted } from "vue";
import { Carousel, Slide } from "vue3-carousel";
import "vue3-carousel/carousel.css";
import { useClientStore } from "~/stores/clients";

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

// Mapping clients from API
const clients = computed(() => {
  const apiClients = clientStore.clients as any[];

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
