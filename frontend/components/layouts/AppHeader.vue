<template>
  <UContainer class="px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto z-50">
    <div>
      <nav
        class="flex items-center justify-between flex-wrap fixed top-0 left-0 right-0 h-[80px] z-50 px-30 backdrop-blur-[60px] [background:linear-gradient(163.93deg,_rgba(255,_255,_255,_0.6)_11.65%,_rgba(255,_255,_255,_0.1)_89.32%)]"
      >
        <div>
          <NuxtLink to="/" class="flex items-center space-x-2">
            <img
              src="/assets/svgs/sociair-logo.svg"
              alt="Sociair Logo"
              class="h-[32px]"
            />
          </NuxtLink>
        </div>

        <div
          class="w-full lg:flex lg:items-center lg:w-auto font-semibold text-[#154687]"
        >
          <ul class="lg:flex items-center gap-6 mt-4 lg:mt-0 relative gap-10">
            <li v-for="item in navItems" :key="item.to || item.label">
              <div
                v-if="item.label === 'Modules'"
                class="relative"
                @mouseenter="showDropdown = true"
                @mouseleave="handleMouseLeave"
              >
                <!-- Modules Nav Button -->
                <div
                  class="flex items-center cursor-pointer hover:text-[#2374E1] P3-M !font-semibold py-2"
                  :class="route.path === item.to ? 'text-[#2374E1]' : ''"
                >
                  {{ item.label }}
                  <img
                    :src="arrowDownIcon"
                    alt="Dropdown Icon"
                    class="w-8 h-6 transition-transform"
                    :class="{ 'rotate-180': showDropdown }"
                  />
                </div>
              </div>

              <NuxtLink
                v-else
                :to="item.to"
                class="hover:text-[#2374E1] P3-M !font-semibold"
                :class="route.path === item.to ? 'text-[#2374E1]' : ''"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="flex gap-4 py-4">
          <UButton
            to="/login"
            label="Login"
            class="bg-[#F0F8FE] px-[32px] py-[12px] text-[#2374E1] rounded-[100px] hover:bg-[#E1F4FD] transition-colors"
          />
          <UButton
            to="/signup"
            label="Signup"
            class="bg-[#2374E1] px-[32px] py-[12px] text-[#F0F8FE] rounded-[100px] hover:bg-[#1E63C7] transition-colors"
          />
        </div>
      </nav>

      <div
        v-if="showDropdown"
        class="absolute left-1/2 transform -translate-x-1/2 w-[1120px] h-[590px] rounded-b-[24px] mt-16 z-40 overflow-hidden fixed"
        @mouseenter="cancelMouseLeave"
        @mouseleave="handleMouseLeave"
      >
        <div
          class="absolute inset-0 backdrop-blur-[60px] bg-[#FFFFFF99] border border-t-0 border-white rounded-b-[24px]"
        ></div>

        <!-- Content layer -->
        <div class="relative z-10 p-8 h-full">
          <h3 class="text-[28px] font-semibold text-[#154687] mb-6">Modules</h3>
          <div class="grid grid-cols-3 gap-6">
            <NuxtLink
              v-for="mod in modules"
              :key="mod.label"
              :to="mod.to"
              @click="hideDropdown"
              class="group flex flex-col gap-1 p-4 w-[336px] h-[138px] bg-[#FFFFFF99] border border-[#DEEAFB] rounded-xl hover:border-[#2374E1] hover:bg-[#F0F8FE] transition-colors duration-300"
            >
              <div class="flex gap-2 max-w-[304px] mb-2">
                <img
                  :src="mod.icon"
                  :alt="mod.label"
                  class="h-[24px] w-[24px]"
                />
                <span
                  class="w-max h-[27px] text-[18px] font-medium text-[#154687] group-hover:text-[#2374E1]"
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
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import { ref } from "vue";
import arrowDownIcon from "assets/svgs/arrow-down.svg";

import callIcon from "assets/svgs/icons/callIcon.svg";
import chatIcon from "assets/svgs/icons/chatIcon.svg";
import accountingIcon from "assets/svgs/icons/accountingIcon.svg";
import socialMediaIcon from "assets/svgs/icons/socialMediaIcon.svg";
import ecommerceIcon from "assets/svgs/icons/ecommerceIcon.svg";
import ticketIcon from "assets/svgs/icons/ticketIcon.svg";
import hrsIcon from "assets/svgs/icons/hrsIcon.svg";

const route = useRoute();
const showDropdown = ref(false);

const navItems = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "Modules",
  },
  {
    label: "About Us",
    to: "/about",
  },
  {
    label: "Blogs",
    to: "/blogs",
  },
  {
    label: "Contact Us",
    to: "/contact",
  },
];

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

let mouseLeaveTimeout: NodeJS.Timeout;

const handleMouseLeave = () => {
  mouseLeaveTimeout = setTimeout(() => {
    showDropdown.value = false;
  }, 200);
};

const cancelMouseLeave = () => {
  if (mouseLeaveTimeout) {
    clearTimeout(mouseLeaveTimeout);
  }
};

const hideDropdown = () => {
  showDropdown.value = false;
};

onBeforeUnmount(() => {
  if (mouseLeaveTimeout) {
    clearTimeout(mouseLeaveTimeout);
  }
});
</script>
