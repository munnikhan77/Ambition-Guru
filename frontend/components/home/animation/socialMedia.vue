<template>
  <div
    class="gap-0 relative"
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
    <ImageWithContent
      title="Post To All Your "
      highlight="Social Media"
      titleSuffix="In One Go"
      description="Connect all your social media accounts and manage posts, and sell from one clean interface."
      Class="grid grid-cols-1 lg:grid-cols-2 items-center pt-20 pb-15 px-30 !font-bold gap-20"
      size="m"
      type="image"
      titleClass="w-[570px]"
      imageClass=" mx-auto"
      :imageSrc="socialMedia"
      imageAlt="Sociair Call Page Module"
      buttonLabel="Get Started Now"
      buttonTo="/"
    />
    <ImageWithContent
      title="All Your"
      highlight="Customer"
      titleSuffix="Messages In One Place"
      description="Handle all your Facebook, Instagram, WhatsApp, and TikTok customers from one place without missing a single message."
      Class="grid grid-cols-1 lg:grid-cols-2 items-center pt-20 pb-15 px-30 !font-bold gap-20"
      size="m"
      type="image"
      titleClass="w-[570px]"
      imageClass=" mx-auto"
      :imageSrc="customer"
      imageAlt="Sociair Call Page Module"
      buttonLabel="Get Started Now"
      buttonTo="/"
    />
    <ImageWithContent
      title="Still Tracking"
      highlight="Payments"
      titleSuffix="And"
      highlightSuffix="Deliveries"
      titleSuffix2="Manually?"
      description="Track your delivery and payment status from Sociair with a single click, no need for third party apps for delivery and payment."
      Class="grid grid-cols-1 lg:grid-cols-2 items-center pt-20 pb-15 px-30 !font-bold gap-20 "
      size="m"
      type="image"
      titleClass="w-[570px]"
      imageClass=" mx-auto"
      :imageSrc="payment"
      imageAlt="Sociair Call Page Module"
      buttonLabel="Get Started Now"
      buttonTo="/"
    />
    <ImageWithContent
      title="Build Your"
      highlight="Dream Website"
      titleSuffix="In Minutes"
      description="The website builder lets you easily create and customize professional websites to showcase your brand and capture leads, all in one place."
      Class="grid grid-cols-1 lg:grid-cols-2 items-center pt-20 pb-15 px-30 !font-bold gap-20 "
      size="m"
      type="image"
      titleClass="w-[570px]"
      imageClass=" mx-auto"
      :imageSrc="dreamWebsite"
      imageAlt="Sociair Call Page Module"
      buttonLabel="Get Started Now"
      buttonTo="/"
    />
  </div>
</template>
<script setup lang="ts">
import socialMedia from "assets/svgs/socialMedia.svg";
import customer from "assets/svgs/customer.svg";
import payment from "assets/svgs/payment.svg";
import dreamWebsite from "assets/svgs/dreamWebsite.svg";
</script>
