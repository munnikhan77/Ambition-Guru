<template>
  <div>
    <ContactHero />
    <div
      class="web-container px-4 lg:px-8 py-8"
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
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 items-center py-10 px-4 sm:px-8 lg:px-16 gap-6 lg:gap-8 relative">
        <!-- Email Contact -->
        <NuxtLink to="mailto:info@sociair.com">
          <Grid
            :imageSrc="posts[0]?.imageSrc"
            :title="posts[0]?.title"
            :description="posts[0]?.description"
            :description2="posts[0]?.description2"
            :iconshadowClass="posts[0]?.iconshadowClass"
            type="icon"
            iconClass="w-full max-w-sm mx-auto h-[162px] rounded-[16px] flex flex-col p-4 font-medium relative hover:bg-[#F0F8FE] cursor-pointer"
            titleClass="text-[#154687] P6 !font-semibold"
            descriptionClass="text-[#454F5D] flex-grow P3 py-2"
            picClass="w-[32px] h-[32px] object-cover rounded-[8px] ml-auto"
            borderColor="#DEEAFB"
          />
        </NuxtLink>
        
        <!-- Phone Contact -->
        <NuxtLink to="tel:+9779832727271">
          <Grid
            :imageSrc="posts[1]?.imageSrc"
            :title="posts[1]?.title"
            :description="posts[1]?.description"
            :description2="posts[1]?.description2"
            :iconshadowClass="posts[1]?.iconshadowClass"
            type="icon"
            iconClass="w-full max-w-sm mx-auto h-[162px] rounded-[16px] flex flex-col p-4 font-medium relative hover:bg-[#F0F8FE] cursor-pointer"
            titleClass="text-[#154687] P6 !font-semibold"
            descriptionClass="text-[#454F5D] flex-grow P3 py-2"
            picClass="w-[32px] h-[32px] object-cover rounded-[8px] ml-auto"
            borderColor="#DEEAFB"
          />
        </NuxtLink>
        
        <!-- Location Contact -->
        <NuxtLink to="https://maps.app.goo.gl/6nQkaUbVtr6WXSfK7" target="_blank">
          <Grid
            :imageSrc="posts[2]?.imageSrc"
            :title="posts[2]?.title"
            :description="posts[2]?.description"
            :description2="posts[2]?.description2"
            :iconshadowClass="posts[2]?.iconshadowClass"
            type="icon"
            iconClass="w-full max-w-sm mx-auto h-[162px] rounded-[16px] flex flex-col p-4 font-medium relative hover:bg-[#F0F8FE] cursor-pointer"
            titleClass="text-[#154687] P6 !font-semibold"
            descriptionClass="text-[#454F5D] flex-grow P3 py-2"
            picClass="w-[32px] h-[32px] object-cover rounded-[8px] ml-auto"
            borderColor="#DEEAFB"
          />
        </NuxtLink>
      </div>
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

interface ContactPost {
  imageSrc: string;
  title: string;
  description: string;
  description2: string;
  iconshadowClass: string;
}

const posts: ContactPost[] = [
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
    description2: "+977-01-5970467",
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
