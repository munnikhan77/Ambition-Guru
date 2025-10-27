<template>
  <header>
<AppHeader />
  </header>
  <section>
    <div
      class="bg-[#FBFCFE] min-h-screen flex items-center justify-center px-5 py-10"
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
      <div class="flex flex-col items-center gap-6 max-w-4xl text-center">
        <!-- Illustration -->
        <div class="flex justify-center items-center w-[500px] h-[320px]">
          <img
            src="/assets/svgs/error.svg"
            alt="illustration element"
            class="w-full h-full"
            loading="lazy"
          />
        </div>

        <!-- Text (title + description in one line) -->
        <div class="flex flex-col gap-2 justify-center items-center gap-3 text-center">
          <h1 class="text-[#154687] font-bold text-2xl md:text-3xl">
            Something Exciting is on the Way!
          </h1>
          <p class="text-[#73849B] text-base md:text-lg">
            We’re building this page for you. Keep in touch — it’s coming soon!
          </p>
        </div>

        <!-- Button -->
        <a
          href="/"
          class="bg-[#2374E1] text-[#F0F8FE] px-6 py-3 rounded-full font-medium text-base md:text-lg hover:shadow-md  transition transform"
        >
          Go back to Homepage
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import AppHeader from './components/layouts/AppHeader.vue';

// no script needed for static layout
</script>
