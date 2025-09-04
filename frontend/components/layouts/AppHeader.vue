<template>
  <div class="px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx z-[9999]">
    <div>
      <nav
        class="px-[20px] sm:px-[40px] lg:px-[120px] flex items-center justify-between flex-wrap fixed top-0 left-0 right-0 h-[80px] z-50 backdrop-blur-[100px] [background: linear-gradient(163.93deg, rgba(255, 255, 255, 0.4) 11.65%, rgba(255, 255, 255, 0.1) 89.32%)];"
      >
        <!-- Logo -->
        <div class="flex-shrink-0">
          <NuxtLink to="/" class="flex items-center space-x-2">
            <img
              src="/assets/svgs/sociair-logo.svg"
              alt="Sociair Logo"
              class="h-[28px] sm:h-[32px]"
              loading="lazy"
            />
          </NuxtLink>
        </div>

        <!-- Medium screen: Auth buttons + hamburger -->
        <div class="hidden sm:flex lg:hidden items-center gap-2">
          <UButton
            label="Login"
            class="bg-[#F0F8FE] px-4 py-2 text-[#2374E1] rounded-[100px] hover:bg-[#E1F4FD] transition-colors !font-semibold cursor-pointer"
            @click="openLoginModal"
          />

          <UButton
            label="Register"
            class="bg-[#2374E1] px-4 py-2 text-[#F0F8FE] rounded-[100px] hover:bg-[#1E63C7] transition-colors !font-semibold cursor-pointer"
            @click="openRegisterModal"
          />
          <button
            class="inline-flex items-center justify-center p-2 rounded-md text-[#154687] hover:text-[#2374E1] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#2374E1] ml-2"
            :aria-expanded="showMobileMenu"
            @click.stop="toggleMobileMenu"
          >
            <span class="sr-only">Open main menu</span>
            <svg
              v-if="!showMobileMenu"
              class="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              v-else
              class="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Small screen: Only hamburger -->
        <div class="sm:hidden">
          <button
            class="inline-flex items-center justify-center p-2 rounded-md text-[#154687] hover:text-[#2374E1] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#2374E1]"
            :aria-expanded="showMobileMenu"
            @click.stop="toggleMobileMenu"
          >
            <span class="sr-only">Open main menu</span>
            <svg
              v-if="!showMobileMenu"
              class="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              v-else
              class="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Desktop Navigation -->
        <div
          class="hidden lg:flex lg:items-center font-semibold text-[#154687]"
        >
          <ul class="flex items-center gap-6 xl:gap-10 relative">
            <li v-for="item in navItems" :key="item.to || item.label">
              <!-- Modules (Desktop) -->
              <div
                v-if="item.label === 'Modules'"
                class="relative"
                @mouseenter="showDropdown = true"
                @mouseleave="handleMouseLeave"
              >
                <!-- Nav Button -->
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
                    loading="lazy"
                  />
                </div>
              </div>

              <!-- Other nav items -->
              <NuxtLink
                v-else
                :to="item.to"
                class="hover:text-[#2374E1] P3-M !font-semibold whitespace-nowrap"
                :class="route.path === item.to ? 'text-[#2374E1]' : ''"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Desktop Auth Buttons -->
        <div class="hidden lg:flex gap-2 xl:gap-4 py-4">
          <UButton
            label="Login"
            class="bg-[#F0F8FE] px-4 xl:px-[32px] py-[12px] text-[#2374E1] rounded-[100px] hover:bg-[#E1F4FD] transition-colors font-semibold xl:text-base cursor-pointer"
            @click="openLoginModal"
          />
          <UButton
            label="Register"
            class="bg-[#2374E1] px-4 xl:px-[32px] py-[12px] text-[#F0F8FE] rounded-[100px] hover:bg-[#1E63C7] transition-colors font-semibold xl:text-base cursor-pointer"
            @click="openRegisterModal"
          />
        </div>
      </nav>

      <!-- Desktop Modules Dropdown -->
      <div
        v-if="showDropdown && !isMobile"
        class="fixed top-[80px] left-1/2 -translate-x-1/2 w-[1120px] h-[590px] rounded-b-[24px] z-[60] overflow-hidden"
        @mouseenter="cancelMouseLeave"
        @mouseleave="handleMouseLeave"
      >
        <div
          class="relative z-50 p-8 h-auto backdrop-blur-[100px] bg-[#FFFFFF]/60 rounded-b-3xl"
        >
          <h3 class="text-[28px] font-semibold text-[#154687] mb-6">Modules</h3>
          <div class="grid grid-cols-3 gap-6">
            <NuxtLink
              v-for="mod in modules"
              :key="mod.label"
              :to="mod.to"
              class="group flex flex-col gap-1 p-4 w-[336px] h-[138px] bg-[#FFFFFF] border border-[#DEEAFB] rounded-xl hover:border-[#2374E1] hover:bg-[#F0F8FE] transition-colors duration-300"
              @click="hideDropdown"
            >
              <div class="flex gap-2 max-w-[304px] mb-2">
                <img
                  :src="mod.icon"
                  :alt="mod.label"
                  class="h-[24px] w-[24px]"
                  loading="lazy"
                />
                <span
                  class="text-[18px] font-medium text-[#154687] group-hover:text-[#2374E1]"
                >
                  {{ mod.label }}
                </span>
              </div>
              <p class="text-[#73849B] P4">{{ mod.description }}</p>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="showMobileMenu"
        class="lg:hidden fixed top-19 left-0 right-0 z-40 backdrop-blur-[60px] [background: linear-gradient(163.93deg, rgba(255, 255, 255, 0.4) 11.65%, rgba(255, 255, 255, 0.1) 89.32%)] border-t border-white"
        data-mobile-menu
      >
        <div class="px-4 pt-2 pb-3 space-y-1">
          <template v-for="item in navItems" :key="item.to || item.label">
            <div v-if="item.label === 'Modules'">
              <button
                class="cursor-pointer flex items-center justify-between px-3 py-2 text-[#154687] hover:text-[#2374E1] font-semibold"
                @click.stop="toggleMobileModules"
              >
                {{ item.label }}
                <img
                  :src="arrowDownIcon"
                  alt="Dropdown Icon"
                  class="w-6 h-4 transition-transform"
                  :class="{ 'rotate-180': showMobileModules }"
                  loading="lazy"
                />
              </button>
              <div v-if="showMobileModules" class="pl-4 space-y-2 mt-2">
                <NuxtLink
                  v-for="mod in modules"
                  :key="mod.label"
                  :to="mod.to"
                  class="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F0F8FE] transition-colors"
                  @click="closeMobileMenu"
                >
                  <img
                    :src="mod.icon"
                    :alt="mod.label"
                    class="h-[20px] w-[20px] mt-1 flex-shrink-0"
                    loading="lazy"
                  />
                  <div>
                    <span class="block text-[#154687] font-medium text-sm">{{
                      mod.label
                    }}</span>
                    <p class="text-[#73849B] text-xs mt-1 line-clamp-2">
                      {{ mod.description }}
                    </p>
                  </div>
                </NuxtLink>
              </div>
            </div>
            <NuxtLink
              v-else
              :to="item.to"
              class="block px-3 py-2 text-[#154687] hover:text-[#2374E1] font-semibold"
              :class="route.path === item.to ? 'text-[#2374E1]' : ''"
              @click="closeMobileMenu"
            >
              {{ item.label }}
            </NuxtLink>
          </template>

          <!-- Mobile Auth Buttons -->
          <div class="pt-4 pb-2 space-y-2 sm:hidden">
            <UButton
              label="Login"
              class="font-bold flex items-center justify-center w-full bg-[#F0F8FE] px-4 py-3 text-[#2374E1] rounded-[100px] hover:bg-[#E1F4FD] transition-colors text-center cursor-pointer"
              @click="
                () => {
                  showLoginModal = true;
                  closeMobileMenu();
                }
              "
            />
            <UButton
              label="Register"
              class="font-bold flex items-center justify-center w-full bg-[#2374E1] px-4 py-3 text-[#F0F8FE] rounded-[100px] hover:bg-[#1E63C7] transition-colors text-center cursor-pointer"
              @click="
                () => {
                  showRegisterModal = true;
                  closeMobileMenu();
                }
              "
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- Login Modal -->
  <LoginModal
    v-if="showLoginModal"
    :show-login-modal="showLoginModal"
    @close="closeLoginModal"
    @show-register="showRegisterInstead"
    @show-tenant-list="handleTenantList"
  />

  <!-- Register Modal -->
  <RegisterModal
    v-if="showRegisterModal"
    :show-register-modal="showRegisterModal"
    @close="closeRegisterModal"
    @show-login="showLoginInstead"
    @show-otp="openOtpModal"
  />

  <TenantListModal
    v-if="tenantList.length > 1"
    :tenants="tenantList"
    @close="tenantList = []"
  />

  <SuccessfulModal
    v-if="showSuccessModal"
    :status-title="'Registration Successful'"
    :status-message="'Thank you for registering! Our team will reach out to you shortly. We appreciate your patience.'"
    @close="closeSuccessModal"
  />

  <!-- OTP Modal -->
  <OtpVerifyModal
    v-if="showOtpModal"
    :show-otp-modal="showOtpModal"
    :phone="otpPhone"
    :user-name="otpUserName"
    :user-email="otpUserEmail"
    @close="showOtpModal = false"
    @verified="handleOtpVerified"
  />
</template>

<script setup lang="ts">
  import { useRoute } from "#imports";
  import { onBeforeUnmount, onMounted, ref } from "vue";
  // import { useToast } from "@/composables/useToast";
  import type { LoginDataItem } from "@/interfaces/loginInterface";
  import arrowDownIcon from "assets/svgs/arrow-down.svg";
  import callIcon from "assets/svgs/icons/callIcon.svg";
  import chatIcon from "assets/svgs/icons/chatIcon.svg";
  // import accountingIcon from "assets/svgs/icons/accountingIcon.svg";
  import ecommerceIcon from "assets/svgs/icons/ecommerceIcon.svg";
  import socialMediaIcon from "assets/svgs/icons/socialMediaIcon.svg";
  import ticketIcon from "assets/svgs/icons/ticketIcon.svg";
  // import hrsIcon from "assets/svgs/icons/hrsIcon.svg";
  import LoginModal from "~/components/modals/LoginModal.vue";
  import RegisterModal from "~/components/modals/RegisterModal.vue";
  import SuccessfulModal from "~/components/modals/SuccessfulModal.vue";
  import TenantListModal from "~/components/modals/TenantListModal.vue";
  import OtpVerifyModal from "../modals/OtpVerifyModal.vue";

  const route = useRoute();
  const showDropdown = ref(false);
  const showMobileMenu = ref(false);
  const showMobileModules = ref(false);
  const isMobile = ref(false);
  const showLoginModal = ref(false);
  const showRegisterModal = ref(false);
  const showSuccessModal = ref(false);
  const showOtpModal = ref(false);
  const otpPhone = ref("");
  const otpUserName = ref("");
  const otpUserEmail = ref("");

  const tenantList = ref<LoginDataItem[]>([]);
  // const { Toast } = useToast();

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Modules" },
    { label: "About Us", to: "/about" },
    { label: "Blogs", to: "/blogs" },
    { label: "Contact Us", to: "/contact" },
  ];

  const modules = [
    {
      label: "Social Media",
      to: "/modules/socialmedia",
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
      label: "Ticket",
      to: "/modules/ticket",
      icon: ticketIcon,
      description:
        "Manage customer support tickets from all channels in one place. Assign, prioritize, with automated flows and helpful analytics.",
    },
    // {
    //   label: "Accounting",
    //   to: "/modules/accounting",
    //   icon: accountingIcon,
    //   description:
    //     "Keep finances organized. Create invoices, track payments, manage expenses, and integrate with your sales for full financial visibility.",
    // },
    // {
    //   label: "HRS",
    //   to: "/modules/hrs",
    //   icon: hrsIcon,
    //   description:
    //     "An intelligent system that brings contacts, conversations, and tasks together. Build stronger relationships with customers.",
    // },
  ];

  const openLoginModal = () => {
    showLoginModal.value = true;
  };

  const closeLoginModal = () => {
    showLoginModal.value = false;
  };

  const openRegisterModal = () => {
    showRegisterModal.value = true;
  };

  const closeRegisterModal = () => {
    showRegisterModal.value = false;
  };

  const showLoginInstead = () => {
    showRegisterModal.value = false;
    showLoginModal.value = true;
  };

  const showRegisterInstead = () => {
    showLoginModal.value = false;
    showRegisterModal.value = true;
  };

  const handleTenantList = (tenants: LoginDataItem[]) => {
    tenantList.value = tenants;
    closeLoginModal();
  };

  const handleRegisterSuccess = () => {
    showRegisterModal.value = false;
    showSuccessModal.value = true;
  };

  const closeSuccessModal = () => {
    showSuccessModal.value = false;
  };

  const toggleMobileMenu = () => {
    showMobileMenu.value = !showMobileMenu.value;
    if (showMobileMenu.value) showMobileModules.value = false;
  };

  const toggleMobileModules = () =>
    (showMobileModules.value = !showMobileModules.value);

  const closeMobileMenu = () => {
    showMobileMenu.value = false;
    showMobileModules.value = false;
  };

  const checkMobile = () => {
    isMobile.value = window.innerWidth < 1024;
  };

  const handleResize = () => {
    checkMobile();
    if (window.innerWidth >= 1024) {
      showMobileMenu.value = false;
      showMobileModules.value = false;
    } else {
      showDropdown.value = false;
    }
  };

  // Hover delay logic
  let mouseLeaveTimeout: NodeJS.Timeout;
  const handleMouseLeave = () => {
    mouseLeaveTimeout = setTimeout(() => {
      showDropdown.value = false;
    }, 200);
  };

  const cancelMouseLeave = () => {
    if (mouseLeaveTimeout) clearTimeout(mouseLeaveTimeout);
  };

  const hideDropdown = () => {
    showDropdown.value = false;
  };

  const openOtpModal = (phone: string, name: string, email: string) => {
    showRegisterModal.value = false;
    otpPhone.value = phone;
    otpUserName.value = name || "";
    otpUserEmail.value = email || "";
    showOtpModal.value = true;
  };

  const handleOtpVerified = () => {
    showOtpModal.value = false;
    // further actions
  };

  onMounted(() => {
    checkMobile();
    window.addEventListener("resize", handleResize);
  });

  onBeforeUnmount(() => {
    window.removeEventListener("resize", handleResize);
    if (mouseLeaveTimeout) clearTimeout(mouseLeaveTimeout);
  });
</script>

<style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.25s ease;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }

  .blur-card {
    background-color: rgba(255, 255, 255, 0.6);
    backdrop-filter: blur(100);
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.25);
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
</style>
