<template>
  <div class="grid grid-cols-1 flex items-center py-5">
    <div class="max-w-[788px] mx-auto w-full flex flex-col gap-6 rounded-md">
      <h2 class="text-center text-2xl md:text-3xl font-semibold font-ibm">
        Say Goodbye to
        <span class="text-[#E77619]">Multiple</span> Tools- <br />
        Sociair Brings It
        <span class="text-[#E77619]">All</span>
      </h2>
      <p class="text-[#73849B] text-center text-base leading-relaxed">
        {{ detail[0].description }}
      </p>
      <div class="flex justify-center gap-4 text-sm text-gray-500">
        <span>{{ detail[0].date }}</span>
        <span>•</span>
        <span>{{ detail[0].time }}</span>
      </div>
    </div>
    <div class="max-w-[1200px] mx-auto overflow-hidden mt-6">
      <img
        :src="detail[0].image"
        alt="Blog visual"
        class="w-[1200px] h-[528px] rounded-[32px] object-cover"
      />
    </div>
  </div>
  <div class="max-w-[1200px] mx-auto text-[#5C6A7C] text-base leading-relaxed">
    {{ detail[0].detail }}
  </div>
  <div class="max-w-[1200px] mx-auto px-4 py-12">
    <img
      src="/assets/img/blogReady.png"
      alt="Sociair Illustration"
      class="w-[1200px] h-[203px] object-cover"
    />
  </div>
</template>

<script setup lang="ts">
import blog3 from "@/assets/img/blog3.png";
const detail = [
  {
    title: "Say Goodbye to Multiple Tools",
    date: "24 January 2024",
    time: "09:45 AM",
    description:
      "Switching between CRMs, marketing tools, and helpdesks? See how Sociair replaces them all with a seamless, all-in-one experience.",
    image: blog3,
    detail:
      "Businesses today rely on a complex ecosystem of tools—CRM platforms, marketing software, support systems, and analytics dashboards. While each serves a purpose, juggling between them becomes chaotic. That's where Sociair steps in. In today’s fast-paced digital world, businesses are becoming increasingly reliant on a variety of tools to manage their operations. From CRMs and helpdesk platforms to social media schedulers and marketing automation systems, the average company now juggles between 5 to 10 different SaaS products every single day. While these tools are each powerful in their own right, managing them all simultaneously can quickly become overwhelming. Multiple logins, data silos, high subscription costs, and disconnected workflows contribute to a chaotic work environment. Team members lose time switching between tabs, manually syncing data, and trying to stay updated with fragmented notifications. The result? Reduced productivity, poor collaboration, and often—missed opportunities. That’s exactly the pain point Sociair is designed to eliminate. Sociair is more than just another software product—it is an integrated platform that brings together everything a business needs into one beautifully unified interface. Whether it’s managing customer relationships, publishing content across social media, handling incoming support tickets, or tracking deals in the pipeline, Sociair centralizes all these activities in a single, clean dashboard. No more hopping between tabs. No more paying for five tools when one can do the job better. By breaking down traditional silos between departments and tools, Sociair empowers teams to work faster, smarter, and more collaboratively. At its core, Sociair was built with one key philosophy: simplicity that powers complexity. The platform includes essential modules such as CRM for tracking leads and customer profiles, a powerful ticketing system for support teams, marketing campaign planners, real-time chat and calling features for internal or external communication, and an analytics dashboard that offers comprehensive reports across all active modules. Every screen, interaction, and animation within Sociair has been designed to reduce clutter, save time, and keep your entire team aligned toward common goals. This integrated approach not only improves operational efficiency but also enhances the end-user experience, both for employees and customers alike.",
  },
];
</script>
