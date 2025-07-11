<template>
  <ImageWithContent
    title="Smarter Works, One"
    highlight="Insight"
    titleSuffix="At A Time"
    size="lg"
    description="Sociair brings every interaction, insight, and automation into one
        powerful platform — built to scale with your business, driven by
        simplicity and intelligence."
    type="image"
    imageClass="w-[651px] h-[514px] object-cover"
    :imageSrc="aboutUs"
    imageAlt="about us image"
    buttonLabel="Start Your Journey"
    buttonTo="/"
  />

  <!-- WHAT WE ARE -->
  <ImageWithContent
    layout="reverse"
    title=""
    highlight="What"
    titleSuffix="We Are"
    description="Sociair is more than just a CRM — it’s a complete business operating
        system. From customer engagement and communication to e-commerce and
        analytics, we bring everything together in one intelligent, intuitive
        platform."
    description2="Our mission is simple: to empower growing businesses with the tools they
        need to work smarter, move faster, and scale seamlessly."
    type="image"
    imageClass="w-[600px] h-[394px] rounded-[20px] object-cover"
    :imageSrc="whatWeAre"
    imageAlt="what we are image"
    buttonLabel="Explore Our Platform"
    buttonTo="/"
  />

  <!-- OUR VALUES -->
  <div class="items-center py-10 px-20 gap-20">
    <CallToActionText title="Our" highlight="Values" layout="center" />
    <div class="grid grid-cols-[40%_60%] lg:grid-cols-2 items-center gap-20">
      <div class="w-[544px] h-[360px] flex flex-col gap-4">
        <div class="flex gap-4">
          <div
            class="w-[260px] h-[192px] rounded-[32px] border border-[#DEEAFB] px-5 py-5"
          >
            <div class="flex gap-2 mb-4">
              <img
                src="/assets/svgs/blocked-stroke-rounded 1.svg"
                alt="blocked image"
                class="w-[32px] h-[32px] object-cover"
              />
              <h3 class="text-gray-900 font-semibold mb-2 text-[20px]">
                Trust
              </h3>
            </div>
            <div class="text-[#73849B] flex-grow text-[16px]">
              At Sociair, we treat customer data with care, ensure transparency
              in every touchpoint.
            </div>
          </div>
          <div
            class="w-[260px] h-[192px] rounded-[32px] border border-[#DEEAFB] px-5 py-5"
          >
            <div class="flex gap-2 mb-4">
              <img
                src="/assets/svgs/sparkles-stroke-rounded 1.png"
                alt="sparkles image"
                class="w-[32px] h-[32px] object-cover"
              />
              <h3 class="text-gray-900 font-semibold mb-2 text-[20px]">
                Value
              </h3>
            </div>
            <div class="text-[#73849B] flex-grow text-[16px]">
              We design products that solve real problems, save time, and create
              measurable impact.
            </div>
          </div>
        </div>
        <div
          class="w-full h-[144px] rounded-[32px] border border-[#DEEAFB] px-5 py-5"
        >
          <div class="flex gap-2 mb-4">
            <img
              src="/assets/svgs/customer-support-stroke-rounded 1.png"
              alt="customer support image"
              class="w-[32px] h-[32px] object-cover"
            />
            <h3 class="text-gray-900 font-semibold mb-2 text-[20px]">
              Support
            </h3>
          </div>
          <div class="text-[#73849B] flex-grow text-[16px]">
            Support at Sociair goes beyond ticket resolution — it’s about
            listening actively, responding with empathy.
          </div>
        </div>
      </div>
      <img
        src="/assets/img/OurValues.png"
        alt="our values image"
        class="w-[580px] object-cover"
      />
    </div>
  </div>

  <!-- WATCH A DEMO -->
  <VideoWithTitle
    title="How It"
    highlight="Works"
    titleSuffix=", Watch A"
    highlightSuffix="Demo"
    layout="center"
    :videoSrc="videoSrc"
    :playIcon="play_video"
  />

  <!-- SYSTEM BEHIND SUCCESS -->
  <ImageWithContent
    title="The System Behind Your"
    highlight="Success"
    description="All your business essentials — from customer chats to reports — come together in one connected platform. Sociair makes every tool work smarter, together."
    type="image"
    imageClass="w-[500px] h-[468px] object-cover"
    :imageSrc="SystemBehindSuccess"
    imageAlt="what we are image"
    buttonLabel="Discover the Platform"
    buttonTo="/"
  />

  <!-- GET STARTED -->
  <GetStartedSection />
</template>

<script setup lang="ts">
import CallToActionText from "~/components/home/CallToActionText.vue";
import GetStartedSection from "~/components/home/GetStartedSection.vue";
import VideoWithTitle from "~/components/home/VideoWithTitle.vue";
import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "@/assets/svgs/play_video.svg";
import ImageWithContent from "~/components/home/ImageWithContent.vue";
import aboutUs from "/assets/img/aboutUs.png";
import whatWeAre from "/assets/img/aboutUs2.png";
import SystemBehindSuccess from "/assets/img/Group.png";
</script>
