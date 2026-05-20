<template>
  <div class="bg-[#FBFCFE] relative">
    <!-- Hero section -->
    <HeroSection />

    <ChooseTimeline />

    <OurFeaturesSection />

    <EnrollmentToEmploymentSection />

    <LatestNewsSection />
    <VerticalSection />

    <ConnectWithUsSection />

    <LifeAtCollegeSection />

    <CampusChiefMessageSection />

    <!-- SocialMedia + ClientsCarousel grouped -->
    <div class="relative">
      <SocialMedia />

      <!-- Carousel sticks only while this parent is visible -->
      <div class="sticky bottom-0 z-0">
        <ClientsCarousel class="py-6" />
      </div>
    </div>

    <!-- Other sections -->
    <ReadyToSimplify />
    <PowerOfModule />
    <ManageSocials />
    <KnowSociair />
    <Inspire />
    <BusinessFromPocket />
    <ClockComponent />
    <WhatTheySay />
    <SociairSays />
    <FAQ />
    <GetStartedSection />
  </div>
</template>


<script setup lang="ts">
  import HeroSection from "@/components/home/HeroSection.vue";
import WhyChooseTimeline from "@/components/home/WhyChooseTimeline.vue";
import OurFeaturesSection from "@/components/home/OurFeaturesSection.vue";
import EnrollmentToEmploymentSection from "@/components/home/EnrollmentToEmploymentSection.vue";
import LatestNewsSection from "@/components/home/LatestNewsSection.vue";
import ConnectWithUsSection from "@/components/home/ConnectWithUsSection.vue";
import LifeAtCollegeSection from "@/components/home/LifeAtCollegeSection.vue";
import CampusChiefMessageSection from "@/components/home/CampusChiefMessageSection.vue";

import SocialMedia from "~/components/home/animation/socialMedia.vue";
import ClientsCarousel from "~/components/home/ClientsCarousel.vue";
import ReadyToSimplify from "~/components/home/ReadyToSimplify.vue";
import PowerOfModule from "~/components/home/PowerOfModule.vue";
import ManageSocials from "~/components/home/ManageSocials.vue";
import KnowSociair from "~/components/home/KnowSociair.vue";
import Inspire from "~/components/home/Inspire.vue";
import BusinessFromPocket from "~/components/home/BusinessFromPocket.vue";
import ClockComponent from "~/components/clockAnimation/ClockComponent..vue";
import WhatTheySay from "~/components/home/WhatTheySay.vue";
import SociairSays from "~/components/home/SociairSays.vue";
import FAQ from "~/components/home/FAQ.vue";
import GetStartedSection from "~/components/GetStartedSection.vue";
import ChooseTimeline from "~/components/home/ChooseTimeline.vue";
import VerticalSection from "~/components/home/VerticalSection.vue";
// import BusinessClock from "~/components/home/BusinessClock.vue";

// import videoSrc from "@/assets/videos/testvideo.mp4";
// import play_video from "@/assets/svgs/play_video.svg";
// import run_business_section from "~/assets/img/run-business-section.png";
// import socialMedia from "/assets/svgs/manage-social-medias.svg";
// import GetToKnow from "/assets/videos/testvideo.mp4";
// import UiButton from "~/components/UiButton.vue";
</script>
