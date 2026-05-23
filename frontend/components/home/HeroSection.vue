<template>
  <section
    class="relative w-full h-screen h-dvh flex flex-col overflow-hidden"
  >
    <div class="absolute inset-0 z-0">
      <video
        ref="videoRef"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        class="w-full h-full object-cover object-center"
      >
        <source :src="videoSrc" type="video/mp4" />
      </video>

      <div
        class="absolute inset-0
        bg-[linear-gradient(to_right,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.1)_45%,transparent_70%),linear-gradient(to_bottom,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.25)_50%,rgba(0,0,0,0.65)_100%)]"
      />
    </div>

    <div
      class="relative z-10 flex-1 flex flex-col items-center justify-center
      pt-[80px] px-6 pb-6 text-center gap-8"
    >
      <!-- Text Block -->
      <div
        class="flex flex-col items-center gap-[14px] max-w-[700px] w-full"
      >
        <h1
          class="text-white font-normal leading-[1.18]
          tracking-[-0.3px]
          text-[clamp(22px,3.2vw,44px)]
          whitespace-nowrap
          max-[600px]:whitespace-normal
          max-[600px]:text-[clamp(22px,6vw,34px)]"
        >
          Empowering our Students to
          <strong class="font-bold">Learn &amp; Earn</strong>
        </h1>

        <p
          class="text-[clamp(13px,1.6vw,15px)]
          leading-[1.7]
          text-white/80
          max-w-[520px]"
        >
          Ambition Guru College fosters innovation, collaboration, and growth,
          empowering students with knowledge and opportunities.
        </p>

        <NuxtLink
          to="/about"
          class="inline-flex items-center justify-center
          mt-1.5 px-7 py-2.5
          border border-white/65
          rounded-[5px]
          text-sm font-medium text-white
          no-underline bg-transparent
          tracking-[0.15px]
          transition-all duration-200
          hover:bg-white/15 hover:border-white"
        >
          Explore More
        </NuxtLink>
      </div>

    <div
  aria-hidden="true"
  class="absolute bottom-[180px] left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce z-10"
>
  <img
    src="/assets/img/Red down arrows 2.png"
    class=""
    alt="scroll down"
  />
</div>
    </div>

    <div
      class="relative z-10 grid grid-cols-2 max-[540px]:grid-cols-1 shrink-0 border"
    >
      <NuxtLink
        v-for="program in programs"
        :key="program.title"
        :to="program.to"
        :class="[
          'flex items-center justify-between gap-4 px-8 py-[22px] no-underline transition duration-200 hover:brightness-105',
          program.dark
            ? 'bg-[#292B3A] text-white'
            : 'bg-[#DBEAFE] text-[#292B3A]'
        ]"
      >
        <div class="flex flex-col gap-[5px]">
          <h2
            class="m-0 leading-[1.2] font-semibold
            text-[clamp(18px,2.5vw,24px)]"
          >
            {{ program.title }}
          </h2>

          <p class="m-0 text-[13px] opacity-70">
            {{ program.sub }}
          </p>
        </div>

        <span class="shrink-0 flex items-center opacity-75">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </NuxtLink>
    </div>

    <div
      class="relative z-10 bg-[#181e2e] py-[13px] px-6 text-center shrink-0"
    >
      <p
        class="m-0 text-[13.5px] font-medium text-white tracking-[0.2px]"
      >
        Affiliated to Rajarshi Janak University
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const videoSrc = "/AGVideo.mp4";
const videoRef = ref<HTMLVideoElement | null>(null);

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.play().catch(() => {});
  }
});

const programs = [
  {
    title: "BSc.CSIT | BCA",
    sub: "Information Technology",
    to: "/programs/it",
    dark: false,
  },
  {
    title: "Management",
    sub: "BBAI | MBA",
    to: "/programs/management",
    dark: true,
  },
];
</script>