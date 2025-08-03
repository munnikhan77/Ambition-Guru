<template>
  <section>
    <div
      class="bg-[#FBFCFE]"
      style="
        background: linear-gradient(
          8.8deg,
          #fbfcfe -5.41%,
          #fbfcfe -0.47%,
          rgba(253, 242, 251, 0.5) 52.08%,
          rgba(254, 248, 243, 0.5) 64.74%,
          rgba(222, 234, 251, 0.5) 93.93%
        );
      "
    >
      <div class="gap-0 relative">
        <ImageWithContent
          highlight="Super App"
          titleSuffix="For Your Businesses"
          description="Easily manage orders, track deliveries, handle payments, connect with delivery partners and grow your business all in one place."
          highlightColor="Gradient"
          Class="grid grid-cols-2 lg:grid-cols-2 items-center pt-20 pb-15 px-30 !font-bold"
          size="lg-b"
          type="image"
          :imageSrc="homeHero"
          imageAlt="Sociair Call Page Module"
          buttonLabel="Get Started Now"
          buttonTo="/"
        />
      </div>

      <div
        class="grid grid-cols-1 grid-rows-1 sm:grid-cols-2 lg:grid-cols-3 items-center pb-20 px-30 gap-8 relative object cover"
      >
        <div v-for="(post, i) in posts" :key="i" :class="post.class">
          <img
            :src="post.imageSrc"
            alt="post image"
            class="w-[55px] h-[49.82px] rounded-[10.35px]"
          />
          <div>
            <div class="text-[#5C6A7C] P5">{{ post.title }}</div>
            <p class="text-[#154687] H3">
              {{ post.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import homeHero from "/assets/svgs/homeHero.svg";

import salesGrowth from "/assets/svgs/salesGrowth.svg";
import activeUsers from "/assets/svgs/activeUsers.svg";
import happyClient from "/assets/svgs/happyClients.svg";

const posts = [
  {
    imageSrc: salesGrowth,
    title: "Sales Growth",
    description: "99%",
    class: "flex gap-4 items-center px-8 py-6 gap-6",
  },
  {
    imageSrc: activeUsers,
    title: "Active Users",
    description: "1000+",
    class:
      "flex gap-4 items-center border-l border-[#DEEAFB] h-[115px] px-8 py-6 gap-6",
  },
  {
    imageSrc: happyClient,
    title: "Happy Clients",
    description: "2000+",
    class:
      "flex gap-4 items-center border-l border-[#DEEAFB] h-[115px] px-8 py-6 gap-6",
  },
];
</script>
