<template>
  <div>
    <nav
      class="fixed top-0 left-0 right-0 z-50 flex items-center px-4 sm:px-8 lg:px-12 transition-all duration-300"
      :class="isDark ? 'bg-white shadow-[0_2px_20px_rgba(0,0,0,0.06)] h-[60px] lg:h-[70px]' : 'bg-transparent h-[70px] lg:h-[80px]'"
    >
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2.5 flex-shrink-0">
        <img
          src="/assets/svgs/AG College Logo.png"
          alt="Ambition Guru College"
          class="h-[32px] sm:h-[34px] lg:h-[38px] w-auto max-w-[200px] sm:max-w-[220px] lg:max-w-[260px] object-contain transition-all duration-300"
          :class="isDark ? 'brightness-0' : 'brightness-0 invert'"
          loading="lazy"
        />
        <!-- <span
          class="text-[14px] font-semibold tracking-wide uppercase leading-tight transition-colors duration-300"
          :class="isDark ? 'text-[#292B3A]' : 'text-white'"
        >
          Ambition Guru College
        </span> -->
      </NuxtLink>

      <!-- Desktop Nav -->
      <ul class="hidden lg:flex items-center gap-8 ml-auto mr-6">
        <li
          v-for="item in navItems"
          :key="item.to"
          class="relative py-2"
          @mouseenter="item.hasDropdown ? showCoursesDropdown = true : null"
          @mouseleave="item.hasDropdown ? showCoursesDropdown = false : null"
        >
          <NuxtLink
            :to="item.hasDropdown ? '#' : item.to"
            class="group relative flex items-center gap-0.5 text-[14px] font-semibold whitespace-nowrap transition-all duration-300 hover:-translate-y-[1px]"
            :class="[
              isDark
                ? (route.path === item.to || (item.hasDropdown && route.path.startsWith('/programs')))
                  ? 'text-[#1a202c] font-semibold'
                  : 'text-[#646884] hover:text-[#1a202c]'
                : (route.path === item.to || (item.hasDropdown && route.path.startsWith('/programs')))
                  ? '!text-white font-semibold'
                  : 'text-white/60 hover:text-white'
            ]"
          >
            {{ item.label }}

            <!-- dropdown chevron -->
            <svg
              v-if="item.hasDropdown"
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="mt-0.5 opacity-70 transition-transform duration-300"
              :class="showCoursesDropdown ? 'rotate-180' : ''"
            >
              <polyline points="6 9 12 15 18 9"/>
            </svg>

            <!-- underline effect -->
            <!-- <span
              class="absolute left-0 -bottom-1 h-[2px] rounded-full bg-current
              transition-all duration-300"
              :class="(route.path === item.to || (item.hasDropdown && route.path.startsWith('/programs'))) ? 'w-full' : 'w-0 group-hover:w-full'"
            /> -->
          </NuxtLink>

          <!-- Dropdown Container Card -->
          <transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 translate-y-1 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-1 scale-95"
          >
            <div
              v-if="item.hasDropdown && showCoursesDropdown"
              class="absolute top-[32px] left-1/2 -translate-x-1/2 bg-white border border-gray-100 rounded-[16px] shadow-[0_15px_40px_rgba(0,0,0,0.08)] py-2 w-[160px] z-50 text-left"
            >
              <NuxtLink
                v-for="sub in coursesDropdownItems"
                :key="sub.to"
                :to="sub.to"
                class="block px-5 py-2.5 text-[14.5px] font-bold text-[#1c2230] hover:text-[#0088ff] hover:bg-gray-50 transition-colors duration-200"
                @click="showCoursesDropdown = false"
              >
                {{ sub.label }}
              </NuxtLink>
            </div>
          </transition>
        </li>
      </ul>

      <!-- CTA Button -->
      <NuxtLink
        to="/contact"
        class="hidden lg:flex items-center gap-1.5 text-[13px] font-normal px-5 py-2 rounded-md transition-colors whitespace-nowrap"
        :class="isDark
          ? 'bg-[#1a202c] text-white hover:bg-[#2d3748]'
          : 'bg-white text-[#1a202c] hover:bg-white/90'"
      >
        Send Inquiry
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </NuxtLink>

      <!-- Mobile Button -->
      <button
        class="lg:hidden ml-auto p-2 transition-colors"
        :class="isDark ? 'text-[#1a202c]' : 'text-white'"
        @click.stop="showMobileMenu = !showMobileMenu"
      >
        <svg v-if="!showMobileMenu" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>

        <svg v-else class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </nav>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="showMobileMenu"
        class="lg:hidden fixed left-0 right-0 z-40 bg-[#111827] border-t border-white/10 shadow-2xl transition-all duration-300"
        :style="{ top: isDark ? '60px' : '70px' }"
      >
        <ul class="flex flex-col px-5 py-4 gap-1">
          <li v-for="item in navItems" :key="item.to">
            <template v-if="!item.hasDropdown">
              <NuxtLink
                :to="item.to"
                class="block px-3 py-2.5 text-[14px] font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                :class="route.path === item.to ? '!text-white bg-white/10' : ''"
                @click="showMobileMenu = false"
              >
                {{ item.label }}
              </NuxtLink>
            </template>
            <template v-else>
              <!-- Collapsible courses item for mobile -->
              <div class="px-3 py-0.5">
                <button
                  class="flex items-center justify-between w-full text-left px-3 py-2.5 text-[14px] font-medium rounded-lg transition-colors"
                  :class="expandedMobileDropdown === item.label ? 'text-white bg-white/10' : 'text-white/80 hover:text-white hover:bg-white/10'"
                  @click="expandedMobileDropdown = expandedMobileDropdown === item.label ? null : item.label"
                >
                  {{ item.label }}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="transition-transform duration-300"
                    :class="expandedMobileDropdown === item.label ? 'rotate-180 text-white' : 'text-white/50'"
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                <div
                  class="grid transition-all duration-300 ease-in-out"
                  :class="expandedMobileDropdown === item.label ? 'grid-rows-[1fr] opacity-100 mt-1' : 'grid-rows-[0fr] opacity-0'"
                >
                  <div class="overflow-hidden">
                    <div class="flex flex-col gap-1 pl-4 ml-4 mb-2 border-l border-white/10">
                      <NuxtLink
                        v-for="sub in coursesDropdownItems"
                        :key="sub.to"
                        :to="sub.to"
                        class="block py-2 text-[14px] font-normal text-white/60 hover:text-white transition-colors"
                        @click="showMobileMenu = false"
                      >
                        {{ sub.label }}
                      </NuxtLink>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </li>

          <li class="pt-2 border-t border-white/10 mt-1">
            <NuxtLink
              to="/contact"
              class="flex items-center justify-center gap-1.5 w-full border border-white/60 text-white text-[13px] font-medium px-4 py-2.5 rounded-full hover:bg-white/10 transition-colors"
              @click="showMobileMenu = false"
            >
              Send Inquiry
            </NuxtLink>
          </li>
        </ul>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { useRoute } from "#imports";
import { useNuxtApp } from "#app";

const route = useRoute();

const showMobileMenu = ref(false);
const scrolled = ref(false);
const showCoursesDropdown = ref(false);
const {$api} = useNuxtApp()
const expandedMobileDropdown = ref<string | null>(null);

// scroll handler
const handleScroll = () => {
  scrolled.value = window.scrollY > 50;
};

const isHome = computed(() => route.path === "/");

// setup behavior per route
const setupNavbar = () => {
  window.removeEventListener("scroll", handleScroll);

  if (isHome.value) {
    window.addEventListener("scroll", handleScroll);
    handleScroll();
  } else {
    // OTHER PAGES → always "scrolled state ON"
    scrolled.value = true;
  }
};

onMounted(() => {
  setupNavbar();
});

watch(
  () => route.path,
  () => {
    showMobileMenu.value = false;
    showCoursesDropdown.value = false;
    expandedMobileDropdown.value = null;
    setupNavbar();
  }
);

// FINAL LOGIC
const isDark = computed(() => {
  if (isHome.value) {
    return scrolled.value; // home changes on scroll
  }

  return true; // other pages = always black text + white bg on scroll state
});

// nav items
const navItems = [
  { label: "Home", to: "/" },
  { label: "Our College", to: "/about" },
  { label: "Courses", to: "/programs", hasDropdown: true },
  { label: "Blog", to: "/blogs" },
];

const coursesDropdownItems = ref([]);

// const coursesDropdownItems = ref([
//   { label: "B.Sc.CSIT", to: "/programs/bsc-csit" },
//   { label: "BCA", to: "/programs/bca" },
//   { label: "BBA", to: "/programs/bba" },
//   { label: "MBA", to: "/programs/mba" }
// ];

const fetchCoursesDropdown = async() =>{
  try{
    const res = await $api.get('site/courses')
    console.log('res',res)
    coursesDropdownItems.value = res.data.data.map(course => ({
      label: course.abbreviation,
      to: `/programs/${course.slug}`
    }))
    console.log('console',coursesDropdownItems)
  }
  catch(err){
    console.error("Fetch ")

  }
}
onMounted(async() =>{
await fetchCoursesDropdown()

})
</script>