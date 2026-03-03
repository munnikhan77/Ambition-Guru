<template>
  <div class="min-h-screen flex flex-col font-sans text-gray-700 bg-white">
    <StepperHeader />

    <div class="flex-grow flex flex-col justify-center px-4">
      <div class="w-full max-w-4xl mx-auto">
        <div class="mb-10">
          <h1
            class="text-3xl font-bold flex items-center justify-start gap-2 mb-2"
          >
            What brings you to
            <img
              src="/assets/svgs/sociair-new-logo.svg"
              alt="SOCIAIR"
              class="h-8"
            />
            ?
          </h1>
          <p class="text-gray-600 text-sm">
            Your answer will help us to give you the best start.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <div
            v-for="(option, index) in options"
            :key="index"
            :class="[
              'flex items-center gap-4 p-4 rounded-full border transition-all cursor-pointer shadow-xs font-semibold',
              option.selected
                ? 'border-blue-500 bg-blue-50 text-blue-800 shadow-sm'
                : 'border-gray-100 bg-white hover:border-blue-200 text-gray-800',
            ]"
            @click="selectOption(index)"
          >
            <div
              :class="[
                'p-2 rounded-full',
                option.selected ? 'bg-white' : 'bg-gray-50',
              ]"
            >
              <HugeiconsIcon
                :icon="option.icon"
                :size="20"
                class="shrink-0"
                :stroke-width="1.5"
              />
            </div>
            <span class="font-medium text-sm">{{ option.title }}</span>
          </div>
          <div v-if="othersSelected" class="grid col-span-full">
            <p class="text-gray-600 font-semibold mb-2">
              Can you specify what feature you are looking for?
            </p>
            <input
              v-model="otherInput"
              type="text"
              placeholder="eg. Ecommerce"
              class="w-full border border-[#E2E8F0] rounded-full px-5 py-5 text-sm outline-none focus:border-blue-400 placeholder:text-gray-300 transition-colors"
            />
          </div>
        </div>
      </div>
    </div>

    <StepperFooter :can-proceed="isOptionSelected" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { HugeiconsIcon } from "@hugeicons/vue";
import { useRegistrationStore } from "@/stores/registration";
import {
  CallIcon,
  BubbleChatIcon,
  ZoomInAreaIcon,
  Ticket02Icon,
  ShoppingCart02Icon,
  InternetIcon,
  UserSearch01Icon,
  Search01Icon,
  MenuCircleIcon,
} from "@hugeicons-pro/core-stroke-rounded";

import StepperHeader from "./StepperHeader.vue";
import StepperFooter from "./StepperFooter.vue";

const registrationStore = useRegistrationStore();

const options = ref([
  {
    id: "manage-calls",
    title: "Manage Calls",
    icon: CallIcon,
    selected: false,
  },
  {
    id: "handle-chats",
    title: "Handle Chats",
    icon: BubbleChatIcon,
    selected: false,
  },
  {
    id: "track-leads",
    title: "Track Leads",
    icon: ZoomInAreaIcon,
    selected: false,
  },
  {
    id: "support-tickets",
    title: "Support Tickets",
    icon: Ticket02Icon,
    selected: false,
  },
  {
    id: "ecommerce",
    title: "Ecommerce",
    icon: ShoppingCart02Icon,
    selected: false,
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    icon: InternetIcon,
    selected: false,
  },
  {
    id: "just-exploring",
    title: "Just Exploring",
    icon: UserSearch01Icon,
    selected: false,
  },
  {
    id: "find-clients",
    title: "Find Clients",
    icon: Search01Icon,
    selected: false,
  },
  {
    id: "others",
    title: "Others",
    icon: MenuCircleIcon,
    selected: false,
  },
]);

const otherInput = ref("");
const isRestoring = ref(false);

const othersSelected = computed(
  () => options.value.find((o) => o.id === "others")?.selected,
);

const selectOption = (index: number) => {
  const option = options.value[index];

  if (!option) return;

  if (option.id === "others") {
    options.value.forEach((o, i) => (o.selected = i === index));
    otherInput.value = "";
  } else {
    option.selected = !option.selected;
    const others = options.value.find((o) => o.id === "others");
    if (others) others.selected = false;
    otherInput.value = "";
  }
};

const selectedOptions = computed(() => {
  return options.value
    .filter((o) => o.selected && o.id !== "others")
    .map((o) => o.title);
});

const isOptionSelected = computed(() => {
  const anySelected = options.value.some(o => o.selected && o.id !== 'others');

  const others = options.value.find(o => o.id === 'others')?.selected;
  const othersFilled = others && otherInput.value.trim().length > 0;

  return anySelected || othersFilled || false;
});

watch(
  [selectedOptions, otherInput],
  ([opts, others]) => {
    if (isRestoring.value) return;

    registrationStore.registrationForm.extra.step1 = {
      options: opts,
      others: others || "",
    };

    registrationStore.saveToLocal();
  },
  { deep: true }
);

onMounted(() => {
  isRestoring.value = true;

  registrationStore.restoreFromLocal();

  const step1 = registrationStore.registrationForm.extra?.step1;

  if (step1) {
    options.value.forEach((o) => {
      o.selected = step1.options?.includes(o.title) || false;
    });

    if (step1.others) {
      const othersOption = options.value.find((o) => o.id === "others");
      if (othersOption) {
        othersOption.selected = true;
        otherInput.value = step1.others;
      }
    }
  }

  isRestoring.value = false;
});
</script>
