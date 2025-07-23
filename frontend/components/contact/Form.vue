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
      <UFormField label="Full Name" class="text-[16px] text-[#5C6A7C]">
        <UInput
          type="text"
          placeholder="Enter your full name"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </UFormField>
      <UFormField label="Phone Number" class="text-[16px] text-[#5C6A7C]">
        <UInput
          type="tel"
          placeholder="Enter your phone number"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </UFormField>
      <UFormField label="Email Address" class="text-[16px] text-[#5C6A7C]">
        <UInput
          type="email"
          placeholder="Enter your email address"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </UFormField>
      <UFormField label="How can we help?" class="text-[16px] text-[#5C6A7C]">
        <UTextarea
          :rows="5"
          placeholder="How can we help?"
          class="w-full h-[129px] rounded-[20px] border border-[#DEEAFB] px-5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </UFormField>
    </form>
    <UButton
      to="/"
      label="Submit"
      type="submit"
      class="bg-[#2374E1] px-35 py-3 text-[#F0F8FE] rounded-[100px]"
    />
  </div>
</template>
<script lang="ts" setup>
import { UButton, UFormField, UInput, UTextarea } from "#components";
import CallToActionText from "~/components/home/CallToActionText.vue";
</script>
