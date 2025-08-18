<template>
  <div>
    <CallToActionText
      title="Get In"
      highlight="Touch"
      size="m"
      layout="left"
      class="z-10"
    />

    <form class="flex flex-col gap-4">
      <div class="text-[16px] text-[#5C6A7C] bg-transparent">
        <label for="name">Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2 bg-transparent"
        />
      </div>
      <div label="Phone Number" class="text-[16px] text-[#5C6A7C]">
        <label for="phone">Phone Number</label>
        <input
          type="tel"
          placeholder="Enter your phone number"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>
      <div label="Email Address" class="text-[16px] text-[#5C6A7C]">
        <label for="email">Email Address</label>
          <input
          type="email"
          placeholder="Enter your email address"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>
      <!-- <div label="How can we help?" class="text-[16px] text-[#5C6A7C]">
        <textarea
          placeholder="How can we help?"
          class="w-full h-[129px] rounded-[20px] border border-[#DEEAFB] px-5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div> -->
      <div label="How can we help?" class="text-[16px] text-[#5C6A7C]">
      <label for="message">How can we help?</label>
      <textarea
        placeholder="How can we help?"
        class="text-[16px] text-[#5C6A7C] w-full h-[129px] rounded-[20px] border border-[#DEEAFB] px-5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
      ></textarea>
      </div>
    </form>
    <UiButton
      to="/"
      label="Submit"
      class="bg-[#2374E1] text-white rounded-full w-full mx-auto items-center justify-center"
    />
  </div>
</template>
<script lang="ts" setup>
//import { textarea } from "#build/ui";
//import { UButton, UFormField, UInput, UTextarea } from "#components";
import CallToActionText from "~/components/CallToActionText.vue";
</script>
