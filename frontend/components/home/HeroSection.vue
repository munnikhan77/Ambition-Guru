<template>
  <section>
    <div
      class="bg-[#FBFCFE] overflow-hidden"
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
      <div class="gap-0">
        <ImageWithContent
          highlight="Super App"
          titleSuffix="For Your Businesses"
          description="Easily manage orders, track deliveries, handle payments, connect with delivery partners and grow your business all in one place."
          highlightColor="Gradient"
          highlightClass="font-900"
          Class="grid grid-col-1 lg:grid-cols-2 items-center justify-center xl:h-[60vh] lg:gap-40"
          imageClass="w-full h-full scale-110"
          size="lg-b"
          type="image"
          :imageSrc="homeHero"
          imageAlt="Sociair Call Page Module"
          buttonLabel="Book a free trial"
          titleClass="leading-[1.3] !font-bold"
          buttonTo=""
          @button-click="openRegisterModal"
          tag="h2"
        />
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
        @show-success="handleRegisterSuccess"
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

      <div
        class="web-container lg:h-[50vh] grid grid-cols-1 grid-rows-1 sm:grid-cols-2 lg:grid-cols-3 items-center sm:gap-8 relative object-cover"
      >
        <div
          v-for="(post, i) in posts"
          :key="i"
          class="flex justify-center items-center"
          :class="[
            post.class,
            'sm:border-l border-[#DEEAFB] pl-4',
            'sm:border-l-0',
            'md:border-l md:pl-6',
            'lg:border-l lg:pl-6',
            i === 0 ? 'md:border-l-0 md:pl-0 lg:border-l-0 lg:pl-0' : '',
          ]"
        >
          <img
            :src="post.imageSrc"
            alt="post image"
            class="w-[55px] h-[49.82px] rounded-[10.35px]"
          />
          <div>
            <div class="text-[#5C6A7C] P5">{{ post.title }}</div>
            <p class="text-[#154687] H3">
              {{ post.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import homeHero from "/assets/img/homeHero.png";

import salesGrowth from "/assets/svgs/salesGrowth.svg";
import activeUsers from "/assets/svgs/activeUsers.svg";
import happyClient from "/assets/svgs/happyClients.svg";

import TenantListModal from "~/components/modals/TenantListModal.vue";
import LoginModal from "~/components/modals/LoginModal.vue";
import RegisterModal from "~/components/modals/RegisterModal.vue";
import SuccessfulModal from "~/components/modals/SuccessfulModal.vue";
import type { LoginDataItem } from "@/interfaces/loginInterface";

const showLoginModal = ref(false);
const showRegisterModal = ref(false);
const showSuccessModal = ref(false);
const tenantList = ref<LoginDataItem[]>([]);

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

const posts = [
  {
    imageSrc: salesGrowth,
    title: "Sales Growth",
    description: "99%",
    class: "flex gap-4 items-center px-8 py-6 gap-6",
  },
  {
    imageSrc: activeUsers,
    title: "Active Users",
    description: "1000+",
    class:
      "flex gap-4 items-center sm:border-l border-[#DEEAFB] h-[115px] px-8 py-6 gap-6",
  },
  {
    imageSrc: happyClient,
    title: "Happy Clients",
    description: "2000+",
    class:
      "flex gap-4 items-center sm:border-l border-[#DEEAFB] h-[115px] px-8 py-6 gap-6",
  },
];
</script>
