<template>
  <div class="bg-[#FBFCFE] overflow-hidden">
    <ImageWithContent
      title="Finance, Finally"
      highlight="Simplified"
      description="Handle invoices, track expenses, generate financial reports, and stay tax-ready — all within one intelligent workspace. Sociair Accounting keeps your books smart and simple."
      size="lg"
      type="image"
      :imageSrc="accountingHero"
      imageAlt="Sociair Call Page Module"
      imageClass="w-full h-full scale-115 -mr-5 lg:-mr-25 xl:-mr-45 sm:py-18"
      buttonLabel="Book a free trial"
      buttonTo="/"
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
        title="All Your Customers In"
        highlight="One"
        titleSuffix="Place"
        layout="center"
        type="image"
        :imageSrc="accountingOne"
      />
    </div>

    <div class="py-20 web-container">
      <CallToActionText
        title="Smart Tools For Simple"
        highlight="Accounting"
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
          title="Effortless Invoicing Made"
          highlight="Simple"
          description="Create and send professional invoices in seconds, track payments with ease, and get paid faster — all from one place."
          size="m"
          type="image"
          :imageSrc="accountingSimple"
          imageAlt="Sociair Call Page Module"
          imageClass="-ml-20 lg:-ml-60 xl:-ml-60 object-cover scale-130 sm:py-20"
          buttonLabel="Try It Now"
          buttonTo="/"
        />
      </div>
    </section>

    <VideoWithTitle
      title="Complete"
      highlight="Accounting"
      titleSuffix="Features For Every"
      highlightSuffix="Business"
      layout="center"
      type="image"
      :imageSrc="accountingBusiness"
    />

    <div>
      <GetStartedSection />
    </div>
  </div>
</template>

<script setup lang="ts">
import CallToActionText from "~/components/CallToActionText.vue";

import accountingHero from "/assets/img/accountingHero.png";
import accountingOne from "/assets/img/accountingOne.png";
import accountingSimple from "/assets/img/accountingSimple.png";
import accountingBusiness from "/assets/img/accountingBusiness.png";

import ImageWithContent from "~/components/ImageWithContent.vue";
import VideoWithTitle from "~/components/VideoWithTitle.vue";
import videoSrc from "@/assets/videos/testvideo.mp4";
import play_video from "@/assets/svgs/play_video.svg";
import Grid from "~/components/Grid.vue";

import sales from "/assets/svgs/modulesIcon/sales.svg";
import supplier from "/assets/svgs/modulesIcon/supplier.svg";
import customer from "/assets/svgs/modulesIcon/customer.svg";
import tools from "/assets/svgs/modulesIcon/tools.svg";
import report from "/assets/svgs/modulesIcon/report.svg";
import tax from "/assets/svgs/modulesIcon/tax.svg";

import GetStartedSection from "~/components/GetStartedSection.vue";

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
</script>
