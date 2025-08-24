<template>
  <div>
    <ContactHero />
    <div
      class="container mx-auto px-4 py-8"
      style="
        background: linear-gradient(
          1.7deg,
          rgba(253, 242, 251, 0.1) 44.34%,
          rgba(253, 242, 251, 0.05) 119.44%
        );
      "
    >
      <CallToActionText
        title="Contact Our"
        highlight="Friendly"
        titleSuffix="Team"
        size="m"
        layout="center"
      />
      <NuxtLink
        to="/"
        class="grid grid-cols-1 grid-rows-1 sm:grid-cols-2 lg:grid-cols-3 items-center py-10 px-30 gap-8 relative"
      >
        <Grid
          v-for="(post, i) in posts"
          :key="i"
          :imageSrc="post.imageSrc"
          :title="post.title"
          :description="post.description"
          :description2="post.description2"
          :iconshadowClass="post.iconshadowClass"
          type="icon"
          iconClass="w-[384px] h-[162px] rounded-[16px] flex flex-col p-4 font-medium relative hover:bg-[#F0F8FE]"
          titleClass="text-[#154687] P6 !font-semibold"
          descriptionClass="text-[#454F5D] flex-grow P3 py-2 "
          picClass="w-[32px] h-[32px] object-cover rounded-[8px] ml-80"
          borderColor="#DEEAFB"
        />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import ContactHero from "../../components/contact/contactHero.vue";
import CallToActionText from "../../components/CallToActionText.vue";
import Grid from "../../components/Grid.vue";

import message from "/assets/svgs/contactUs/message.svg";
import call from "/assets/svgs/contactUs/call.svg";
import location from "/assets/svgs/contactUs/location.svg";
const posts = [
  {
    imageSrc: message,
    title: "Chat with Us",
    description: "Speak to our friendly team.",
    description2: "info@sociair.com",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: call,
    title: "Call Us",
    description: "Speak to our friendly team.",
    description2: "9832727271",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: location,
    title: "Visit Us",
    description: "Speak to our friendly team.",
    description2: "View On Google Maps",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
];
</script>
