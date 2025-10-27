<template>
  <div class="bg-[#FBFCFE]">
    <ImageWithContent
      title="Smart"
      highlight="Support"
      titleSuffix=", Seamless"
      highlightSuffix="Resolution"
      description="Manage, prioritize, and resolve customer issues faster with an intelligent support ticketing system — keep every request organized in one place."
      size="lg"
      type="image"
      :imageSrc="ticketHero"
      imageAlt="Sociair Call Page Module"
      imageClass="-mr-10 lg:-mr-40 xl:-mr-40 lg:scale-110"
      buttonLabel="Book a free trial"
      buttonTo=""
      @button-click="openRegisterModal"
      style="
        background: linear-gradient(
          180.42deg,
          rgba(240, 248, 254, 0.04) -20.35%,
          rgba(240, 248, 254, 0.25) 5.55%,
          rgba(240, 248, 254, 0.35) 32.96%,
          rgba(253, 242, 251, 0.4) 70.36%,
          rgba(253, 242, 251, 0.2) 100.34%
        );
      "
    />
    <div
      style="
        background: linear-gradient(
          0.84deg,
          rgba(253, 242, 251, 0.2) 44.93%,
          rgba(253, 242, 251, 0.5) 157.34%
        );
      "
    >
      <VideoWithTitle
        title="Experience"
        highlight="Smarter"
        titleSuffix="Ticketing in"
        highlightSuffix="Action"
        layout="center"
        type="image"
        :imageSrc="ticketSmart"
      />
    </div>

    <div class="py-20 web-container">
      <CallToActionText
        highlight="Everything"
        titleSuffix="You Need For Better"
        highlightSuffix="Support"
        layout="center"
      />
      <div
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center py-10 px-4 md:px-30 gap-4 md:gap-8"
      >
        <Grid
          v-for="(post, i) in posts"
          :key="i"
          :imageSrc="post.imageSrc"
          :title="post.title"
          :borderColor="post.borderColor"
          :iconshadowClass="post.iconshadowClass"
          class="w-full max-w-[320px] mx-auto"
          type="icon"
        />
      </div>
    </div>

    <section>
      <div class="gap-0 relative">
        <ImageWithContent
          layout="reverse"
          title="From Ticket To Resolution"
          highlight="Simplified"
          description="Track the complete lifecycle of every support request — from creation to closure — with clear steps and real-time updates."
          size="m"
          type="image"
          :imageSrc="ticketSimplified"
          imageAlt="Sociair Call Page Module"
          imageClass="-ml-20 lg:-ml-60 xl:-ml-72 object-cover scale-130 my-20"
          buttonLabel="Try It Now"
          buttonTo=""
          @button-click="openRegisterModal"
        />
      </div>
    </section>

    <VideoWithTitle
      title="From"
      highlight="Start"
      titleSuffix="To"
      highlightSuffix="Finish"
      titleSuffix2=", Everything Just Flows"
      layout="center"
      type="image"
      :imageSrc="EverythingJustFlowsImage"
    />

    <div>
      <GetStartedSection />
    </div>
    <BaseAuthModal :visible="showRegisterModal" :initial-modal="'register'" @close="closeRegisterModal" />
  </div>
</template>

<script setup lang="ts">
import CallToActionText from "~/components/CallToActionText.vue";

import ticketHero from "/assets/img/ticketHero.png";
import ticketSmart from "/assets/img/ticketSmart.png";  
import EverythingJustFlowsImage from "/assets/img/EverythingJustFlowsImage.png";  

import ticketSimplified from "/assets/img/ticketSimplified.png";
// import ticketStart from "/assets/img/ticketStart.png";

import ImageWithContent from "~/components/ImageWithContent.vue";
import VideoWithTitle from "~/components/VideoWithTitle.vue";
// import videoSrc from "@/assets/videos/testvideo.mp4";
// import play_video from "@/assets/svgs/play_video.svg";
import Grid from "~/components/Grid.vue";

import sales from "/assets/svgs/modulesIcon/sales.svg";
import supplier from "/assets/svgs/modulesIcon/supplier.svg";
import customer from "/assets/svgs/modulesIcon/customer.svg";
import tools from "/assets/svgs/modulesIcon/tools.svg";
import report from "/assets/svgs/modulesIcon/report.svg";
import tax from "/assets/svgs/modulesIcon/tax.svg";

import GetStartedSection from "~/components/GetStartedSection.vue";
import BaseAuthModal from "~/components/modals/BaseAuthModal.vue";

const posts = [
  {
    imageSrc: sales,
    title: "Sales and Invoicing",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: supplier,
    title: "Purchase and Suppliers",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
  {
    imageSrc: customer,
    title: "Customer and Supplier Management",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: tools,
    title: "Core Accounting Tools",
    borderColor: "#FDE6F9",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
  },
  {
    imageSrc: report,
    title: "Financial Reports",
    borderColor: "#FBEADD",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
  },
  {
    imageSrc: tax,
    title: "Banking and Taxes",
    borderColor: "#DEEAFB",
    iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
  },
];
const showRegisterModal = ref(false);

const openRegisterModal = () => {
  showRegisterModal.value = true;
};

const closeRegisterModal = () => {
  showRegisterModal.value = false;
};
</script>
