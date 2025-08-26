<template>
  <div class="px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx z-[9999]">
    <div>
      <nav
        class="px-[20px] sm:px-[40px] lg:px-[120px] flex items-center justify-between flex-wrap fixed top-0 left-0 right-0 h-[80px] z-50 backdrop-blur-[100px] [background:linear-gradient(163.93deg,_rgba(255,_255,_255,_0.6)_11.65%,_rgba(255,_255,_255,_0.1)_89.32%)]"
      >
        <!-- Logo -->
        <div class="flex-shrink-0">
          <NuxtLink to="/" class="flex items-center space-x-2">
            <img
              src="/assets/svgs/sociair-logo.svg"
              alt="Sociair Logo"
              class="h-[28px] sm:h-[32px]"
            >
          </NuxtLink>
        </div>

        <!-- Medium screen: Auth buttons + hamburger -->
        <div class="hidden sm:flex lg:hidden items-center gap-2">
          <UButton
            label="Login"
            class="bg-[#F0F8FE] px-4 py-2 text-[#2374E1] rounded-[100px] hover:bg-[#E1F4FD] transition-colors !font-semibold"
            @click="openLoginModal"
          />

          <UButton
            label="Register"
            class="bg-[#2374E1] px-4 py-2 text-[#F0F8FE] rounded-[100px] hover:bg-[#1E63C7] transition-colors !font-semibold"
            @click="openSignupModal"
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
                  >
                </div>

                <!-- Dropdown -->
                <div
                  v-if="showDropdown && !isMobile"
                  class="absolute left-1/3 transform -translate-x-1/3 w-[1120px] h-[590px] rounded-b-[24px] mt-4 z-[60] overflow-hidden"
                  @mouseenter="cancelMouseLeave"
                  @mouseleave="handleMouseLeave"
                >
                  <div
                    class="relative z-50 p-8 h-full [background:linear-gradient(163.93deg,_rgba(255,_255,_255,_0.6)_11.85%,_rgba(255,_255,_255,_0.1)_89.32%)]"
                  >
                    <h3 class="text-[28px] font-semibold text-[#154687] mb-6">
                      Modules
                    </h3>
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
                          >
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
            @click="openSignupModal"
          />
        </div>
      </nav>

      <!-- Mobile Menu -->
      <div
        v-if="showMobileMenu"
        class="lg:hidden fixed top-[80px] left-0 right-0 z-40 backdrop-blur-[60px] bg-[#FFFFFF99] border-t border-white"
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
                >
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
                  >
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
              @click="
                () => {
                  showLoginModal = true;
                  closeMobileMenu();
                }
              "
            >
              {{ item.label }}
            </NuxtLink>
          </template>

          <!-- Mobile Auth Buttons -->
          <div class="pt-4 pb-2 space-y-2 sm:hidden">
            <UButton
              label="Login"
              class="w-full bg-[#F0F8FE] px-4 py-3 text-[#2374E1] rounded-[100px] hover:bg-[#E1F4FD] transition-colors text-center"
              @click="
                () => {
                  showLoginModal = true;
                  closeMobileMenu();
                }
              "
            />
            <UButton
              label="Book a Demo"
              class="w-full bg-[#2374E1] px-4 py-3 text-[#F0F8FE] rounded-[100px] hover:bg-[#1E63C7] transition-colors text-center"
              @click="
                () => {
                  showSignupModal = true;
                  closeMobileMenu();
                }
              "
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- login modal  -->
  <div>
    <!-- Modal Overlay with blur -->
    <div
      v-if="showLoginModal"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <!-- Modal Box -->
      <div
        class="bg-white w-[538px] max-w-md rounded-2xl shadow-lg p-6 relative flex flex-col gap-6"
      >
        <!-- Close Button -->
        <button
          class="absolute top-1 right-1 p-1 hover:opacity-70 transition-opacity cursor-pointer"
          aria-label="Close"
          @click="showLoginModal = false"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="#154687"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <!-- Header -->
        <div class="flex flex-col items-center gap-3">
          <img src="/assets/svgs/sociair-logo.svg" alt="Logo" class="w-28" >
          <p class="text-lg font-semibold text-gray-700">
            <span
              class="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent"
            >
              Super App
            </span>
            For Your Businesses
          </p>
        </div>

        <!-- Body -->
        <div class="flex flex-col gap-4 w-full">
          <h2 class="text-xl font-semibold text-blue-600">
            Login to Your Account
          </h2>
          <form class="flex flex-col gap-4" @submit.prevent="handleLogin">
            <!-- Email -->
            <div class="flex flex-col gap-2">
              <label for="email" class="text-sm font-medium text-gray-600"
                >Email Address/Username/Phone Number</label
              >
              <input
                id="username"
                v-model="username"
                type="text"
                placeholder="Enter your email address"
                class="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
            </div>

            <!-- Submit -->
            <button
              type="submit"
              class="w-full py-3 bg-blue-600 text-white text-lg rounded-full hover:bg-blue-700"
            >
              Login
            </button>
          </form>
        </div>

        <!-- Footer -->
        <div class="flex items-center gap-3 w-full">
          <div class="flex-grow h-px bg-gray-300" />
          <p class="text-sm text-gray-500">
            Don’t have an account?
            <a
              class="text-blue-600 font-medium cursor-pointer"
              @click="
                showSignupModal = true;
                showLoginModal = false;
              "
              >Register Now</a
            >
          </p>
          <div class="flex-grow h-px bg-gray-300" />
        </div>
      </div>
    </div>
  </div>

  <TenantListModal
    v-if="tenantList.length > 1"
    :tenants="tenantList"
    @close="tenantList = []"
  />

  <!-- new signup modal  -->
  <div>
    <!-- Modal Overlay with blur -->
    <div
      v-if="showSignupModal"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <!-- Modal Box -->
      <div
        class="bg-white w-[640px] max-w-lg rounded-2xl shadow-lg p-6 relative flex flex-col gap-6"
      >
        <!-- Close Button -->
        <button
          class="absolute top-1 right-1 p-1 hover:opacity-70 transition-opacity cursor-pointer"
          aria-label="Close"
          @click="showSignupModal = false"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="#154687"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <!-- Header -->
        <div class="flex flex-col items-center gap-3">
          <img src="/assets/svgs/sociair-logo.svg" alt="Logo" class="w-28" />
          <p class="text-lg font-semibold text-gray-700">
            <span
              class="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent"
            >
              Super App
            </span>
            For Your Businesses
          </p>
        </div>

        <!-- Body -->
        <div class="flex flex-col gap-4 w-full">
          <h2 class="text-xl font-semibold text-blue-600">
            Register Your Account
          </h2>
          <form class="flex flex-col gap-4" @submit.prevent="handleSignup">
            <div class="flex flex-col md:flex-row gap-4">
              <div class="flex flex-col gap-2 flex-1">
                <label
                  for="email"
                  class="text-gray-500 text-sm font-medium pl-4"
                  >Email Address</label
                >
                <div
                  class="bg-white border border-blue-100 rounded-full px-6 py-4"
                >
                  <input
                    v-model="demoForm.email"
                    type="email"
                    placeholder="Enter your email address"
                    class="w-full bg-transparent outline-none text-gray-700 text-sm"
                  >
                </div>
              </div>
              <div class="flex flex-col gap-2 flex-1">
                <label
                  for="mobile"
                  class="text-gray-500 text-sm font-medium pl-4"
                  >Mobile Number</label
                >
                <div
                  class="bg-white border border-blue-100 rounded-full px-6 py-4"
                >
                  <input
                    v-model="demoForm.phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    class="w-full bg-transparent outline-none text-gray-700 text-sm"
                  >
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-2">
              <label
                for="organization"
                class="text-gray-500 text-sm font-medium pl-4"
                >Organization Name</label
              >
              <div
                class="bg-white border border-blue-100 rounded-full px-6 py-4"
              >
                <input
                  v-model="demoForm.name"
                  type="text"
                  placeholder="Enter your organization name"
                  class="w-full bg-transparent outline-none text-gray-700 text-sm"
                >
              </div>
            </div>

            <div
              class="flex items-center justify-between bg-gray-100 border border-blue-100 rounded-xl h-14 px-4 w-[231px]"
            >
              <div class="flex items-center gap-3 text-gray-600">
                <img
                  src="/assets/svgs/checkbox.svg"
                  alt="Checkbox"
                  class="w-6 h-6"
                >
                <span>I'm not a robot</span>
              </div>
              <img
                src="/assets/svgs/recaptcha.svg"
                alt="reCAPTCHA"
                class="w-10 h-10"
              >
            </div>

            <button
              type="submit"
              class="bg-blue-600 text-white rounded-full py-3 text-lg font-medium w-full mt-2"
            >
              Register
            </button>
          </form>
        </div>

        <!-- Footer -->
        <div class="flex items-center gap-3 w-full">
          <div class="flex-grow h-px bg-gray-300" />
          <p class="text-sm text-gray-500">
            Already have an account?
            <a
              class="text-blue-600 font-medium cursor-pointer"
              @click="
                showLoginModal = true;
                showSignupModal = false;
              "
              >Login</a
            >
          </p>
          <div class="flex-grow h-px bg-gray-300" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useRoute } from "#imports";
import { useToast } from "@/composables/useToast";
import type {
  LoginDataItem,
  LoginResponse,
} from "@/interfaces/loginInterface";
import arrowDownIcon from "assets/svgs/arrow-down.svg";
import callIcon from "assets/svgs/icons/callIcon.svg";
import chatIcon from "assets/svgs/icons/chatIcon.svg";
import ecommerceIcon from "assets/svgs/icons/ecommerceIcon.svg";
import { onBeforeUnmount, onMounted, ref } from "vue";
import TenantListModal from "~/components/modals/TenantListModal.vue";

  const route = useRoute();
  const showDropdown = ref(false);
  const showMobileMenu = ref(false);
  const showMobileModules = ref(false);
  const isMobile = ref(false);
  const formStore = useFormStore();
  const demoForm = ref({ name: "", phone: "", email: "" });
  const username = ref("");

  const { Toast } = useToast();

  const tenantList = ref<LoginDataItem[]>([]);

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Modules" },
    { label: "About Us", to: "/about" },
    { label: "Blogs", to: "/blogs" },
    { label: "Contact Us", to: "/contact" },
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
    // {
    //   label: "Accounting",
    //   to: "/modules/accounting",
    //   icon: accountingIcon,
    //   description:
    //     "Keep finances organized. Create invoices, track payments, manage expenses, and integrate with your sales for full financial visibility.",
    // },
    // {
    //   label: "Social Media",
    //   to: "/modules/social-media",
    //   icon: socialMediaIcon,
    //   description:
    //     "Connect all your social accounts and monitor engagement, schedule content, and view insights — all from one unified panel.",
    // },
    {
      label: "E-Commerce",
      to: "/modules/ecommerce",
      icon: ecommerceIcon,
      description:
        "Create a sleek online store, manage orders, track inventory, and link customer activity to your CRM — all in one flow.",
    },
    // {
    //   label: "Support Ticket",
    //   to: "/modules/ticket",
    //   icon: ticketIcon,
    //   description:
    //     "Manage customer support tickets from all channels in one place. Assign, prioritize, with automated flows and helpful analytics.",
    // },
    // {
    //   label: "HRS",
    //   to: "/modules/hrs",
    //   icon: hrsIcon,
    //   description:
    //     "An intelligent system that brings contacts, conversations, and tasks together. Build stronger relationships with customers.",
    // },
  ];

  const handleSignup = async () => {
    try {
      await formStore.submitRequestDemo(demoForm.value);
      Toast.success("Registration successful");
      demoForm.value = { name: "", phone: "", email: "" };
      closeSignupModal();
    } catch (err) {
      console.error(err);
      Toast.error("Registration Failed");
    }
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

  onMounted(() => {
    checkMobile();
    window.addEventListener("resize", handleResize);
  });
  onBeforeUnmount(() => {
    window.removeEventListener("resize", handleResize);
    if (mouseLeaveTimeout) clearTimeout(mouseLeaveTimeout);
  });

  const showLoginModal = ref(false);

  const openLoginModal = () => {
    showLoginModal.value = true;
  };

  const closeLoginModal = () => {
    showLoginModal.value = false;
  };

  const showSignupModal = ref(false);

  const openSignupModal = () => {
    showSignupModal.value = true;
  };

  const closeSignupModal = () => {
    showSignupModal.value = false;
  };

  // const email = ref("");
  // const password = ref('')
  // const name = ref('')

  // form models
  // const loginForm = ref({ email: "", password: "" });
  const handleLogin = async () => {
    try {
      const response: LoginResponse | null = await formStore.login({
        username: username.value,
      });

      if (!response || !response.data || response.data.length === 0) {
        Toast.error("User not found");
        return;
      }

      if (response.data.length === 1) {
        const domain = response.data[0]?.domain;
        if (domain) {
          Toast.success("Login successful");
          window.location.href = `https://${domain}`;
        } else {
          Toast.error("No domain available for this tenant");
        }
        closeLoginModal();
      } else if (response.data.length > 1) {
        tenantList.value = response.data;
        closeLoginModal();
      }
    } catch (err: any) {
      if (err.response && err.response.data) {
        const apiMessage = err.response.data.message || "Login failed";
        Toast.error(apiMessage);
      } else {
        Toast.error("Something went wrong. Please try again.");
      }
      closeLoginModal();
    }
  };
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

  /* .glass-card {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(40px);
    -webkit-backdrop-filter: blur(140000px);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow:
      0 8px 32px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.5),
      inset 0 -1px 0 rgba(255, 255, 255, 0.1),
      inset 0 0 60px 30px rgba(255, 255, 255, 3);
  } */

  .blur-card {
    background-color: rgba(
      255,
      255,
      255,
      0.6
    ); /* Semi-transparent background */
    backdrop-filter: blur(100); /* Blurs the content behind this element */
    /* border-radius: 1.8rem; */
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.25);
    /* box-shadow: 0 8px 20px rgba(0, 0, 0, 0.07); */
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
</style>
