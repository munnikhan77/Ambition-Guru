<template>
  <section
    class="web-container relative w-full overflow-hidden"
    style="
      background: linear-gradient(
        110.87deg,
        rgba(240, 248, 254, 0.02) 23.78%,
        rgba(240, 248, 254, 0.2) 29.51%,
        rgba(240, 248, 254, 0.3) 33.56%
      );
    "
  >
    <div>
      <div>
        <img
          src="assets/svgs/pocketBanner.svg"
          alt="quickBannar"
          class="hidden sm:block absolute top-42 left-90 w-auto h-[120px] object-cover"
        />
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 items-center relative z-20">
        <div
          class="w-full max-w-full text-center lg:text-left flex flex-col gap-6"
        >
          <CallToActionText
            title="Run Your"
            highlight="Business"
            title-suffix="From Your Pocket"
            title-class="w-full"
            description="Manage chats, track leads, close deals, and monitor performance – all from the mobile app. Whether you're at your desk or on the move, Sociair keeps you connected and in control."
          />
          <div class="flex flex-wrap justify-center lg:justify-start gap-3">
            <NuxtLink
              to="https://play.google.com/store/apps/details?id=com.onewinme.sociair&pcampaignid=web_share"
              class="flex-shrink-0"
            >
              <img
                src="/assets/svgs/google-play.svg"
                alt="Get it on Google Play"
                class="h-12 w-auto"
              />
            </NuxtLink>
            <NuxtLink to="https://apps.apple.com/us/app/sociair/id1637406080" class="flex-shrink-0">
              <img
                src="/assets/svgs/app-store.svg"
                alt="Download on the App Store"
                class="h-12 w-auto"
              />
            </NuxtLink>
          </div>
        </div>
        <div class="mt-12 lg:mt-0 w-full">
          <img
            :src="run_business_section"
            alt="Run Business"
            class="w-full max-w-full lg:max-w-lg xl:max-w-xl -mr-4 lg:-mr-24 xl:-mr-30 h-auto mb-0 object-cover mx-auto"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import run_business_section from "~/assets/img/run-business-section.png";
</script>
