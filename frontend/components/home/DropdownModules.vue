<template>
  <div
    class="absolute left-1/2 transform -translate-x-1/2 w-[1120px] h-[590px] flex-wrap rounded-b-[24px] mt-7 p-8 z-40 backdrop-blur-[60px] bg-[#FFFFFF66] bg-gradient-to-br from-white/40 to-white/10 border border-white border-t-0"
  >
    <div class="relative z-10">
      <h3 class="text-[28px] font-semibold text-[#154687] mb-6">Modules</h3>
      <div class="grid grid-cols-3 gap-6">
        <NuxtLink
          v-for="mod in modules"
          :key="mod.label"
          :to="mod.to"
          class="flex flex-col gap-1 p-4 w-[336px] h-[138px] hover:bg-[#F0F8FE] rounded-xl bg-[#FFFFFF] border border-[#DEEAFB]"
        >
          <div class="flex gap-2 max-w-[304px] mb-2">
            <img :src="mod.icon" :alt="mod.label" class="h-[24px] w-[24px]" />

            <span
              class="w-max h-[27px] text-[18px] font-medium text-[#154687] hover:text-[#2374E1]"
            >
              {{ mod.label }}
            </span>
          </div>
          <p class="text-[#73849B] P4">
            {{ mod.description }}
          </p>
        </NuxtLink>
      </div>
    </div>
  </div>
  <!-- <UNavigationMenu
        :items="navItems"
        class="w-full lg:flex lg:items-center lg:w-auto P3-M text-[#154687] gap-6 mt-4 lg:mt-0 relative"
      ></UNavigationMenu> -->
</template>

<script setup lang="ts">
import { ref } from "vue";

import callIcon from "assets/svgs/icons/callIcon.svg";
import chatIcon from "assets/svgs/icons/chatIcon.svg";
import accountingIcon from "assets/svgs/icons/accountingIcon.svg";
import socialMediaIcon from "assets/svgs/icons/socialMediaIcon.svg";
import ecommerceIcon from "assets/svgs/icons/ecommerceIcon.svg";
import ticketIcon from "assets/svgs/icons/ticketIcon.svg";
import hrsIcon from "assets/svgs/icons/hrsIcon.svg";

const modules = [
  {
    label: "Calls",
    to: "/modules/call",
    icon: callIcon,
    description:
      "Make, receive, and log calls seamlessly. Track interactions, add notes, link to contacts or tickets insight.",
  },
  {
    label: "Chats",
    to: "/modules/chat",
    icon: chatIcon,
    description:
      "Centralize customer and team conversations. Chat across channels,and never miss a message with real-time alerts and conversation history.",
  },
  {
    label: "Accounting",
    to: "/modules/accounting",
    icon: accountingIcon,
    description:
      "Keep finances organized. Create invoices, track payments, manage expenses, and integrate with your sales for full financial visibility.",
  },
  {
    label: "Social Media",
    to: "/modules/social-media",
    icon: socialMediaIcon,
    description:
      "Connect all your social accounts and monitor engagement, schedule content, and view insights — all from one unified panel.",
  },
  {
    label: "E-Commerce",
    to: "/modules/ecommerce",
    icon: ecommerceIcon,
    description:
      "Create a sleek online store, manage orders, track inventory, and link customer activity to your CRM — all in one flow.",
  },
  {
    label: "Support Ticket",
    to: "/modules/ticket",
    icon: ticketIcon,
    description:
      "Manage customer support tickets from all channels in one place. Assign, prioritize, with automated flows and helpful analytics.",
  },
  {
    label: "HRS",
    to: "/modules/hrs",
    icon: hrsIcon,
    description:
      "An intelligent system that brings contacts, conversations, and tasks together. Build stronger relationships with customers.",
  },
];

// const navItems = ref<NavigationMenuItem[]>([
//   {
//     label: "Home",
//     to: "/",
//   },
//   {
//     label: "About Us",
//     to: "/about",
//   },
//   {
//     label: "Modules",
//     // icon: arrowDownIcon,

//     children: [
//       {
//         label: "Calls",
//         to: "/modules/call",
//         icon: callIcon,
//         description:
//           "Make, receive, and log calls seamlessly. Track interactions, add notes, link to contacts or tickets insight.",
//       },
//       {
//         label: "Chats",
//         to: "/modules/chat",
//         icon: chatIcon,
//         description:
//           "Centralize customer and team conversations. Chat across channels,and never miss a message with real-time alerts and conversation history.",
//       },
//       {
//         label: "Accounting",
//         to: "/modules/accounting",
//         icon: accountingIcon,
//         description:
//           "Keep finances organized. Create invoices, track payments, manage expenses, and integrate with your sales for full financial visibility.",
//       },
//       {
//         label: "Social Media",
//         to: "/modules/social-media",
//         icon: socialMediaIcon,
//         description:
//           "Connect all your social accounts and monitor engagement, schedule content, and view insights — all from one unified panel.",
//       },
//       {
//         label: "E-Commerce",
//         to: "/modules/ecommerce",
//         icon: ecommerceIcon,
//         description:
//           "Create a sleek online store, manage orders, track inventory, and link customer activity to your CRM — all in one flow.",
//       },
//       {
//         label: "Support Ticket",
//         to: "/modules/ticket",
//         icon: ticketIcon,
//         description:
//           "Manage customer support tickets from all channels in one place. Assign, prioritize, with automated flows and helpful analytics.",
//       },
//       {
//         label: "HRS",
//         to: "/modules/hrs",
//         icon: hrsIcon,
//         description:
//           "An intelligent system that brings contacts, conversations, and tasks together. Build stronger relationships with customers.",
//       },
//     ],
//   },
//   {
//     label: "Blogs",
//     to: "/blogs",
//   },
//   {
//     label: "Contact Us",
//     to: "/contact",
//   },
// ]);
</script>
