<template>
  <div class="flex items-center justify-center gap-2 sm:gap-3 my-8 flex-wrap">
    <!-- Previous Button -->
    <button
      class="px-4 sm:px-6 py-2.5 rounded-full border border-[#DEEAFB] text-[#2374E1] font-semibold hover:bg-[#F0F8FE] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 text-sm sm:text-base cursor-pointer"
      :disabled="currentPage === 1"
      @click="previousPage"
    >
      Previous
    </button>

    <!-- Page Numbers -->
    <div class="flex items-center gap-1.5 sm:gap-2">
      <button
        v-for="page in visiblePages"
        :key="page"
        :class="[
          'min-w-[40px] sm:min-w-[44px] h-[40px] sm:h-[44px] rounded-full font-semibold transition-all duration-200 text-sm sm:text-base cursor-pointer',
          currentPage === page
            ? 'bg-[#2374E1] text-[#F0F8FE] shadow-md'
            : 'border border-[#DEEAFB] text-[#2374E1] hover:bg-[#F0F8FE] hover:border-[#2374E1]',
        ]"
        @click="goToPage(page)"
      >
        {{ page }}
      </button>

      <!-- Ellipsis -->
      <span v-if="hasRightEllipsis" class="px-2 text-[#73849B] font-medium">...</span>
    </div>

    <!-- Next Button -->
    <button
      :disabled="currentPage === totalPages"
      class="px-4 sm:px-6 py-2.5 rounded-full border border-[#DEEAFB] text-[#2374E1] font-semibold hover:bg-[#F0F8FE] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 text-sm sm:text-base cursor-pointer"
      @click="nextPage"
    >
      Next
    </button>

    <!-- Info -->
    <div class="ml-2 sm:ml-4 text-sm sm:text-base text-[#73849B] font-medium">
      Page {{ currentPage }} of {{ totalPages }}
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  totalItems: {
    type: Number,
    required: true,
  },
  itemsPerPage: {
    type: Number,
    default: 10,
  },
  modelValue: {
    type: Number,
    default: 1,
  },
});

const emit = defineEmits(["update:modelValue"]);

const currentPage = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const totalPages = computed(() =>
  Math.ceil(props.totalItems / props.itemsPerPage)
);

const visiblePages = computed(() => {
  const pages = [];
  const maxVisible = 5;
  const halfWindow = Math.floor(maxVisible / 2);

  let start = Math.max(1, currentPage.value - halfWindow);
  let end = Math.min(totalPages.value, currentPage.value + halfWindow);

  if (end - start < maxVisible - 1) {
    if (start === 1) {
      end = Math.min(totalPages.value, start + maxVisible - 1);
    } else {
      start = Math.max(1, end - maxVisible + 1);
    }
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return pages;
});

const hasRightEllipsis = computed(() => {
  return visiblePages.value[visiblePages.value.length - 1] < totalPages.value;
});

const previousPage = () => {
  if (currentPage.value > 1) {
    emit("update:modelValue", currentPage.value - 1);
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    emit("update:modelValue", currentPage.value + 1);
  }
};

const goToPage = (page) => {
  emit("update:modelValue", page);
};
</script>
