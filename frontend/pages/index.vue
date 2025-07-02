<template>
  <div>
    <div class="bg-[#FBFCFE] py-10 px-20 rounded-[80px]">
      <div class="flex flex-col items-center gap-6">
        <h3 class="D3">
          <GradientTextWrapper text="Super App" />
          <span class="text-[#444444]"> For Your Businesses </span>
        </h3>

        <p class="P3 text-[#73849B] max-w-xl text-center">
          Sociair gives you all the tools — CRM, communication, support, sales,
          and e-commerce — fully integrated in a single, modular platform.
        </p>

        <UButton
          to="/"
          label="Start a Free Trial"
          class="bg-[#2374E1] px-[32px] py-[12px] text-[#F0F8FE] rounded-[100px]"
        />
      </div>

      <img
        src="/assets/img//sociair-call-module-page.png"
        alt="Sociair Call Page Module"
        class="w-full pt-10"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import GradientTextWrapper from "~/components/GradientTextWrapper.vue";
</script>

<style lang="scss" scoped></style>
