<template>
  <div v-if="faqItems.length" id="faq" class="web-container py-12 lg:py-20">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-40">
      <!-- FAQ Content -->
      <div class="order-2 lg:order-1">
        <div class="w-full max-w-full lg:max-w-[589px]">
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
import { ref, onMounted } from "vue";
import { useFaqStore } from "~/stores/faqs";

interface FAQItem {
  label: string;
  content: string;
}

const openItems = ref<number[]>([]);
const faqItems = ref<FAQItem[]>([]);
const faqStore = useFaqStore();

onMounted(async () => {
  try {
    const data = await faqStore.getFaqs();
    faqItems.value = data.map((item: any) => ({
      label: item.question || "",
      content: item.answer || item.content || "",
    }));
  } catch (error) {
    console.error("Failed to load FAQs:", error);
  }
});

// const faqItems: FAQItem[] = [
//   {
//     label: "What is Sociair?",
//     content:
//       "Sociair is a social media management tool. With Sociair, you are able to access, monitor, and manage all of your popular social media profiles through a single platform. Sociair integrates well with Facebook, Twitter, Instagram, Linkedin, Youtube, Viber, and Firebase. You can even connect your official email accounts to Sociair and manage them alongside other social media pages. To learn more, you can always visit our official website at: www.sociair.com.",
//   },
//   {
//     label: "Is there a trial version available?",
//     content:
//       "Yes, our 30 days trial version gives you time to adjust to our platform. You can cancel your plan anytime before or after your trial period ends.",
//   },
//   {
//     label: "What can Sociair do?",
//     content:
//       "Sociair is your one-stop-solution to managing social media profiles. Sociair helps you manage your social media content, get customized reports on your brand’s social media performance, and engage with your customers. To learn more about Sociair, visit: www.sociair.com.",
//   },
//   {
//     label: "How can I register for Sociair?",
//     content:
//       "Visit: https://sociair.com/user/register and fill all the necessary details. It is necessary to have a valid email address for registration. After you have filled out the information, submit the form by clicking on the Register button.",
//   },
//   {
//     label: "How can I reset my password?",
//     content:
//       "You can recover your lost password through the forgot password section of the login page i.e. https://sociair.com/user/forgot-password . An OTP (One Time Password) will be sent to the email you registered with and once you enter the OTP, you’ll be allowed to set a new password.",
//   },
// ];

const toggleItem = (index: number) => {
  const currentIndex = openItems.value.indexOf(index);
  if (currentIndex === -1) {
    openItems.value.push(index);
  } else {
    openItems.value.splice(currentIndex, 1);
  }
};
</script>
