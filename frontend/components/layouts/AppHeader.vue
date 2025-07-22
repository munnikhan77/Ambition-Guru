<template>
  <UContainer class="px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto z-50">
    <div>
      <nav
        class="flex items-center justify-between flex-wrap fixed top-0 left-0 right-0 h-[80px] z-50 px-30 backdrop-blur-[60px] bg-[#FFFFFF1A]"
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
            <li v-for="item in navItems" :key="item.to">
              <div
                v-if="item.label === 'Modules'"
                @click="showDropdown = !showDropdown"
                class="flex items-center cursor-pointer hover:text-[#2374E1]"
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

              <NuxtLink
                v-else
                :to="item.to"
                class="hover:text-[#2374E1] .P3-M"
                :class="route.path === item.to ? 'text-[#2374E1] ' : ''"
              >
                {{ item.label }}
              </NuxtLink>

              <div v-if="item.label === 'Modules' && showDropdown">
                <DropdownModules />
              </div>
            </li>
          </ul>
        </div>

        <div class="flex gap-4 py-4">
          <UButton
            to="/login"
            label="Login"
            class="bg-[#F0F8FE] px-[32px] py-[12px] text-[#2374E1] rounded-[100px]"
          />
          <UButton
            to="/signup"
            label="Signup"
            class="bg-[#2374E1] px-[32px] py-[12px] text-[#F0F8FE] rounded-[100px]"
          />
        </div>
      </nav>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import { ref } from "vue";

import arrowDownIcon from "assets/svgs/arrow-down.svg";
import DropdownModules from "../home/DropdownModules.vue";

const route = useRoute();
const showDropdown = ref(false);

const navItems = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "Modules",
    to: "/modules",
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
</script>
