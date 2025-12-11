<template>
  <section>
    <div class="relative web-container">
      <ImageWithContent
        title="Manage All Your"
        highlight="Socials"
        Class="!m-0 !p-0 grid grid-col-1 lg:grid-cols-2 items-center justify-center relative"
        titleSuffix=" in One Place"
        description="Sociair lets you connect multiple social media profiles like Facebook,
        Instagram, LinkedIn, and more — so you can publish content, schedule
        posts, track analytics, and engage with your audience without
        switching between platforms."
        type="image"
        :imageSrc="socialMedia"
        imageAlt="Sociair Call Page Module"
        buttonLabel="Connect Profiles"
        buttonTo="/modules/socialmedia"
      />

      <div class="web-container">
        <img
          src="assets/svgs/m-baner.svg"
          alt="quickBannar"
          class="absolute hidden lg:block w-auto h-[120px] z-10 top-28 left-110"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ImageWithContent from "../ImageWithContent.vue";
import socialMedia from "/assets/svgs/manage-social-medias.svg";
</script>
