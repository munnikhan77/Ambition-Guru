<template>
  <Carousel
    v-bind="carouselConfig"
    :autoplay="1500"
    :infinite="true"
    style="background: linear-gradient(3.27deg, #FBFCFE -105.87%, #FBFCFE -105.87%, rgba(253, 242, 251, 1) 224%);"
  >
    <Slide v-for="client in clients" :key="client.name">
      <img :src="client.logo" :alt="client.name" class="h-[40px]" />
    </Slide>
  </Carousel>
</template>

<script setup lang="ts">
import { Carousel, Slide } from "vue3-carousel";
import "vue3-carousel/carousel.css";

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

const clients = [
  {
    name: "eSewa",
    logo: esewa,
  },
  {
    name: "Annapurna Media",
    logo: annapurna_media,
  },
  {
    name: "Brij Cement",
    logo: brij_cement,
  },
  {
    name: "CG Learning",
    logo: cg_learning,
  },
  {
    name: "News Karkhana",
    logo: news_karkhana,
  },
];
</script>
