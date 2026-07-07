<template>
  <div class="bg-[#FBFCFE] relative">
    <!-- Dynamic Admission Poster Overlay on Mount -->
    <AdmissionModal />

    <HeroSection />

    <ChooseTimeline />

    <OurFeaturesSection />

    <LifeAtCollegeSection />

    <VerticalSection />
    

    <EnrollmentToEmploymentSection />

    <LatestNewsSection />
    
    <CampusChiefMessageSection />


    <ConnectWithUsSection />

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
import ChooseTimeline from "~/components/home/ChooseTimeline.vue";
import VerticalSection from "~/components/home/VerticalSection.vue";
import AdmissionModal from "~/components/home/AdmissionModal.vue";
</script>
