<template>
  <div class="py-20 px-30 relative">
    <div class="grid grid-cols-2 lg:grid-cols-2 items-center">
      <div class="">
        <div class="w-[589px] h-[535px] p-6">
          <div class="divide-y divide-[#DEEAFB]">
            <div
              v-for="(item, index) in faqItems"
              :key="index"
              class="min-h-[75px] flex flex-col"
            >
              <button
                @click="toggleItem(index)"
                class="flex items-center justify-between w-full px-6 py-6 rounded-6 text-left hover:bg-gray-50"
              >
                <span class="text-[#154687] font-medium">{{ item.label }}</span>
                <UIcon
                  :name="
                    openItems.includes(index)
                      ? 'i-heroicons-minus'
                      : 'i-heroicons-plus'
                  "
                  class="w-5 h-5 text-[#154687]"
                />
              </button>
              <div v-show="openItems.includes(index)" class="px-6 pb-4">
                <div class="text-[#5C6A7C] leading-relaxed text-sm">
                  {{ item.content }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="pl-[121px]">
        <div class="w-[490px] gap-[151px] py-5 absolute top-20">
          <CallToActionText
            title="Frequently Asked"
            highlight="Questions"
            class="w-[323px]"
            wrapper-class=" pb-[80px]"
          />
          <img
            src="/assets/svgs/faq.svg"
            alt="Corner Decoration"
            class="w-[459px] h-[250px] object-cover"
          />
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
