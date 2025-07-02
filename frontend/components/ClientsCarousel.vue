<template>
  <Carousel v-bind="carouselConfig" :autoplay="1500">
    <Slide v-for="client in clients" :key="slide">
      <img :src="client.logo" :alt="client.name" class="h-[48px]" />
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
  itemsToShow: 5.9,
  wrapAround: true,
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
