<template>
  <section class="bg-white py-16 md:py-20">
    <div class="web-container">
      <!-- Loading State -->
      <div
        v-if="galleryStore.loading"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <div
          v-for="n in 6"
          :key="n"
          class="w-full aspect-[84/73] rounded-2xl bg-slate-100/80 animate-pulse relative overflow-hidden"
        >
          <div class="shimmer-sweep"></div>
        </div>
      </div>

      <!-- Active State: Grid -->
      <div
        v-else-if="albums.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <NuxtLink
          v-for="album in albums"
          :key="album.id"
          :to="`/gallery/${album.slug}`"
          class="group relative block w-full overflow-hidden rounded-2xl bg-gray-100 cursor-pointer aspect-[84/73]"
        >
          <img
            :src="album.image || '/assets/img/default-blog.png'"
            :alt="album.title"
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span
            v-if="album.images_count > 1"
            class="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur-sm"
          >
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 6h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" />
            </svg>
            {{ album.images_count }}
          </span>
          <p class="absolute bottom-4 left-4 right-4 text-[15px] font-bold text-white leading-snug">
            {{ album.title }}
          </p>
        </NuxtLink>
      </div>

      <!-- Empty State -->
      <div
        v-else
        class="text-center py-20 flex flex-col items-center justify-center bg-gray-50/50 rounded-[32px] border border-dashed border-gray-200/80 p-8 max-w-[600px] mx-auto"
      >
        <p class="text-[16px] text-gray-500">No gallery albums found yet. Please check back later.</p>
      </div>

      <!-- Pagination -->
      <div
        v-if="pagination.total > pagination.per_page"
        class="flex justify-center mt-12"
      >
        <UiPagination
          v-model="currentPage"
          :total-items="pagination.total"
          :items-per-page="pagination.per_page"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";

import UiPagination from "~/components/common/UiPagination.vue";
import { useGalleryStore } from "~/stores/gallery";

const galleryStore = useGalleryStore();

const currentPage = ref(1);
const itemsPerPage = 9;

const pagination = computed(() => galleryStore.pagination);
const albums = computed(() => galleryStore.galleries);

const fetchPage = (page: number) => {
  galleryStore.getGalleries(page, itemsPerPage);
};

watch(currentPage, (page) => {
  fetchPage(page);
});

onMounted(() => {
  fetchPage(currentPage.value);
});
</script>

<style scoped>
.shimmer-sweep {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.4) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: translateX(-100%);
  animation: shimmer 1.8s infinite;
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
</style>
