<template>
  <section class="bg-white py-16 md:py-20">
    <div class="web-container">
      <div class="columns-1 sm:columns-2 lg:columns-3 gap-6 [&>*]:mb-6">
        <NuxtLink
          v-for="album in albums"
          :key="album.id"
          :to="`/gallery/${album.slug}`"
          class="group relative block w-full overflow-hidden rounded-2xl break-inside-avoid bg-gray-100 cursor-pointer"
          :class="album.aspect"
        >
          <img
            :src="album.images[0]"
            :alt="album.caption"
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span
            v-if="album.images.length > 1"
            class="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur-sm"
          >
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 6h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" />
            </svg>
            {{ album.images.length }}
          </span>
          <p class="absolute bottom-4 left-4 right-4 text-[15px] font-bold text-white leading-snug">
            {{ album.caption }}
          </p>
        </NuxtLink>
      </div>

      <!-- Pagination -->
      <div class="mt-12 flex flex-wrap items-center justify-center gap-2">
        <button
          class="flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-[14px] font-medium transition-colors"
          :class="currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-50'"
          :disabled="currentPage === 1"
          @click="goToPage(currentPage - 1)"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Previous
        </button>

        <template v-for="(p, idx) in pageItems" :key="idx">
          <span v-if="p === '...'" class="w-8 text-center text-[14px] text-gray-400">...</span>
          <button
            v-else
            class="h-9 w-9 rounded-full text-[14px] font-medium transition-colors"
            :class="p === currentPage ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'"
            @click="goToPage(p)"
          >
            {{ p }}
          </button>
        </template>

        <button
          class="flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-[14px] font-medium transition-colors"
          :class="currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-50'"
          :disabled="currentPage === totalPages"
          @click="goToPage(currentPage + 1)"
        >
          Next
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    totalPages?: number;
  }>(),
  {
    totalPages: 12,
  }
);

const { albums } = useGalleryAlbums();

const currentPage = ref(1);

const pageItems = computed(() => {
  const last = props.totalPages;
  const current = currentPage.value;

  if (last <= 5) {
    return Array.from({ length: last }, (_, i) => i + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, "...", last];
  }
  if (current >= last - 2) {
    return [1, "...", last - 2, last - 1, last];
  }
  return [1, "...", current - 1, current, current + 1, "...", last];
});

const goToPage = (page: number) => {
  if (page < 1 || page > props.totalPages || page === currentPage.value) return;
  currentPage.value = page;
};
</script>
