<template>
  <div>
    <nav
      class="fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center px-5 sm:px-8 lg:px-12 transition-colors duration-300"
      :class="isDark ? 'bg-white shadow-[0_2px_20px_rgba(0,0,0,0.06)]' : 'bg-transparent'"
    >
      <NuxtLink to="/" class="flex items-center gap-2.5 flex-shrink-0">
        <img
          src="/assets/svgs/ambitionGuru.svg"
          alt="Ambition Guru College"
          class="h-8 w-auto object-contain transition-all duration-300"
          :class="isDark ? 'brightness-0' : 'brightness-0 invert'"
          loading="lazy"
        />
        <span
          class="text-[13px] font-semibold tracking-wide uppercase leading-tight transition-colors duration-300"
          :class="isDark ? 'text-[#1a202c]' : 'text-white'"
        >Ambition Guru College</span>
      </NuxtLink>

      <ul class="hidden lg:flex items-center gap-8 ml-auto mr-6">
        <li v-for="item in navItems" :key="item.to">
          <NuxtLink
            :to="item.to"
            class="flex items-center gap-0.5 text-[13.5px] font-medium transition-colors whitespace-nowrap"
            :class="[
              isDark
                ? route.path === item.to ? 'text-[#1a202c] font-semibold' : 'text-[#4b5563] hover:text-[#1a202c]'
                : route.path === item.to ? '!text-white font-semibold' : 'text-white/80 hover:text-white'
            ]"
          >
            {{ item.label }}
            <!-- dropdown chevron -->
            <svg
              v-if="item.hasDropdown"
              xmlns="http://www.w3.org/2000/svg"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="mt-0.5 opacity-70"
            >
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </NuxtLink>
        </li>
      </ul>

      <NuxtLink
        to="/contact"
        class="hidden lg:flex items-center gap-1.5 text-[13px] font-semibold px-5 py-2 rounded-md transition-colors whitespace-nowrap"
        :class="isDark
          ? 'bg-[#1a202c] text-white hover:bg-[#2d3748]'
          : 'bg-white text-[#1a202c] hover:bg-white/90'"
      >
        Send Inquiry
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </NuxtLink>

      <button
        class="lg:hidden ml-auto p-2 transition-colors"
        :class="isDark ? 'text-[#1a202c]' : 'text-white'"
        :aria-expanded="showMobileMenu"
        @click.stop="showMobileMenu = !showMobileMenu"
      >
        <span class="sr-only">Toggle menu</span>
        <svg v-if="!showMobileMenu" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </nav>

    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="showMobileMenu"
        class="lg:hidden fixed top-[60px] left-0 right-0 z-40 bg-[#111827] border-t border-white/10"
      >
        <ul class="flex flex-col px-5 py-4 gap-1">
          <li v-for="item in navItems" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="block px-3 py-2.5 text-[14px] font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              :class="route.path === item.to ? '!text-white bg-white/10' : ''"
              @click="showMobileMenu = false"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
          <li class="pt-2 border-t border-white/10 mt-1">
            <NuxtLink
              to="/contact"
              class="flex items-center justify-center gap-1.5 w-full border border-white/60 text-white text-[13px] font-medium px-4 py-2.5 rounded-full hover:bg-white/10 transition-colors"
              @click="showMobileMenu = false"
            >
              Send Inquiry
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "#imports";

const route = useRoute();
const showMobileMenu = ref(false);

const isDark = computed(() => route.path.startsWith('/about') || route.path.startsWith('/blogs') || route.path.startsWith('/programs') || route.path.startsWith('/contact'));

const navItems = [
  { label: "Home",        to: "/" },
  { label: "Our College", to: "/about" },
  { label: "Courses",     to: "/programs", hasDropdown: true },
  { label: "Blog",        to: "/blogs" },
];

const handleOutsideClick = () => {
  if (showMobileMenu.value) showMobileMenu.value = false;
};

onMounted(() => document.addEventListener("click", handleOutsideClick));
onBeforeUnmount(() => document.removeEventListener("click", handleOutsideClick));
</script>
