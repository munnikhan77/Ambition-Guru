<template>
  <div id="faq" class="web-container py-12 lg:py-20">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-40">
      <!-- FAQ Content -->
      <div class="order-2 lg:order-1">
        <div class="w-full max-w-full lg:max-w-[589px] p-4 lg:p-6">
          <div class="divide-y divide-[#DEEAFB]">
            <div
              v-for="(item, index) in faqItems"
              :key="index"
              class="min-h-[75px] flex flex-col"
            >
              <button
                class="flex items-center justify-between w-full px-4 lg:px-6 py-4 lg:py-6 rounded-lg text-left hover:bg-gray-50 transition-colors"
                @click="toggleItem(index)"
              >
                <span
                  class="text-[#154687] font-medium text-sm lg:text-base cursor-pointer"
                  >{{ item.label }}</span
                >
                <UIcon
                  :name="
                    openItems.includes(index)
                      ? 'i-heroicons-minus'
                      : 'i-heroicons-plus'
                  "
                  class="w-5 h-5 text-[#154687] flex-shrink-0 ml-4 cursor-pointer"
                />
              </button>
              <div
                v-show="openItems.includes(index)"
                class="px-4 lg:px-6 pb-4 lg:pb-6"
              >
                <div class="text-[#5C6A7C] leading-relaxed text-sm">
                  {{ item.content }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- FAQ Header and Image -->
      <div class="order-1 lg:order-2 flex flex-col items-center lg:items-start">
        <div
          class="w-full max-w-[490px] mx-auto lg:mx-0 text-center lg:text-left"
        >
          <CallToActionText
            title="Frequently Asked"
            highlight="Questions"
            class="w-full lg:w-[323px] mb-8 lg:mb-12"
            wrapper-class="pb-8 lg:pb-12"
          />
          <div class="flex justify-center lg:justify-start">
            <img
              src="/assets/svgs/faq.svg"
              alt="FAQ Illustration"
              class="w-full max-w-[320px] lg:max-w-[459px] h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface FAQItem {
  label: string;
  content: string;
}

const openItems = ref<number[]>([]);

const faqItems: FAQItem[] = [
  {
    label: "What is Sociair?",
    content:
      "Sociair is more than just a CRM – it's a complete business operating system. From customer engagement and communication to e-commerce and analytics, we bring everything together in one intelligent, intuitive platform.",
  },
  {
    label: "Is there a trial version available?",
    content:
      "Yes, we offer a free trial period so you can explore all of Sociair's features before committing to a subscription. Sign up today to get started with your trial.",
  },
  {
    label: "What can Sociair do?",
    content:
      "Sociair provides comprehensive business management tools including CRM, customer engagement, e-commerce integration, analytics and reporting, communication tools, and workflow automation – all in one unified platform.",
  },
  {
    label: "How can I register for Sociair?",
    content:
      "Registration is simple! Visit our signup page, provide your basic information, choose your plan, and you'll be up and running in minutes. Our onboarding process will guide you through the setup.",
  },
  {
    label: "How can I reset my password?",
    content:
      'To reset your password, go to the login page and click "Forgot Password". Enter your email address and we\'ll send you a secure link to create a new password. The link will expire in 24 hours for security.',
  },
];

const toggleItem = (index: number): void => {
  if (openItems.value.includes(index)) {
    openItems.value = [];
  } else {
    openItems.value = [index];
  }
};
</script>
