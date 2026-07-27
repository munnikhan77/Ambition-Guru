<template>
  <section class="bg-white py-16 md:py-0">
    <div class="web-container">
      <!-- Loading State -->
      <div v-if="galleryStore.loading" class="w-full">
        <!-- Desktop Loader -->
        <div class="hidden lg:grid grid-cols-3 gap-4">
          <div v-for="col in 3" :key="'ld-col-'+col" class="flex flex-col gap-4">
            <div
              v-for="row in 2"
              :key="'ld-row-'+row"
              class="w-full rounded-2xl bg-slate-100/80 animate-pulse relative overflow-hidden"
              :class="((col - 1) + (row - 1)) % 2 === 0 ? 'aspect-[1.4]' : 'aspect-[0.85]'"
            >
              <div class="shimmer-sweep"></div>
            </div>
          </div>
        </div>
        <!-- Tablet Loader -->
        <div class="hidden sm:grid lg:hidden grid-cols-2 gap-4">
          <div v-for="col in 2" :key="'lt-col-'+col" class="flex flex-col gap-4">
            <div
              v-for="row in 3"
              :key="'lt-row-'+row"
              class="w-full rounded-2xl bg-slate-100/80 animate-pulse relative overflow-hidden"
              :class="((col - 1) + (row - 1)) % 2 === 0 ? 'aspect-[1.4]' : 'aspect-[0.85]'"
            >
              <div class="shimmer-sweep"></div>
            </div>
          </div>
        </div>
        <!-- Mobile Loader -->
        <div class="grid sm:hidden grid-cols-1 gap-4">
          <div
            v-for="row in 4"
            :key="'lm-row-'+row"
            class="w-full rounded-2xl bg-slate-100/80 animate-pulse relative overflow-hidden"
            :class="(row - 1) % 2 === 0 ? 'aspect-[1.4]' : 'aspect-[0.85]'"
          >
            <div class="shimmer-sweep"></div>
          </div>
        </div>
      </div>

      <!-- Active State: Grid -->
      <div v-else-if="albums.length" class="w-full">
        <!-- Mobile: 1 column -->
        <div class="flex sm:hidden flex-col gap-4">
          <NuxtLink
            v-for="(album, itemIndex) in albums"
            :key="album.id"
            :to="`/gallery/${album.slug}`"
            class="group relative block w-full overflow-hidden rounded-2xl bg-gray-100 cursor-pointer"
            :class="(0 + itemIndex) % 2 === 0 ? 'aspect-[1.4]' : 'aspect-[0.85]'"
          >
            <img
              :src="album.image || '/assets/img/default-blog.png'"
              :alt="album.title"
              class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <p class="absolute bottom-5 left-5 right-5 text-[16px] font-bold text-white leading-snug">
              {{ album.title }}
            </p>
          </NuxtLink>
        </div>

        <!-- Tablet: 2 columns -->
        <div class="hidden sm:grid lg:hidden grid-cols-2 gap-4">
          <div v-for="(col, colIndex) in cols2" :key="'col2-'+colIndex" class="flex flex-col gap-4">
            <NuxtLink
              v-for="(item, itemIndex) in col"
              :key="item.album.id"
              :to="`/gallery/${item.album.slug}`"
              class="group relative block w-full overflow-hidden rounded-2xl bg-gray-100 cursor-pointer"
              :class="(colIndex + itemIndex) % 2 === 0 ? 'aspect-[1.4]' : 'aspect-[0.85]'"
            >
              <img
                :src="item.album.image || '/assets/img/default-blog.png'"
                :alt="item.album.title"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <p class="absolute bottom-5 left-5 right-5 text-[16px] font-bold text-white leading-snug">
                {{ item.album.title }}
              </p>
            </NuxtLink>
          </div>
        </div>

        <!-- Desktop: 3 columns -->
        <div class="hidden lg:grid grid-cols-3 gap-4">
          <div v-for="(col, colIndex) in cols3" :key="'col3-'+colIndex" class="flex flex-col gap-4">
            <NuxtLink
              v-for="(item, itemIndex) in col"
              :key="item.album.id"
              :to="`/gallery/${item.album.slug}`"
              class="group relative block w-full overflow-hidden rounded-[16px] bg-gray-100 cursor-pointer"
              :class="(colIndex + itemIndex) % 2 === 0 ? 'aspect-[1.5]' : 'aspect-[1.1]'"
            >
              <img
                :src="item.album.image || '/assets/img/default-blog.png'"
                :alt="item.album.title"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <p class="absolute bottom-5 left-5 right-5 text-[16px] font-bold text-white leading-snug">
                {{ item.album.title }}
              </p>
            </NuxtLink>
          </div>
        </div>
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

// Split albums for 3 columns layout (Desktop)
const cols3 = computed(() => {
  const cols = [[], [], []] as { album: any; originalIndex: number }[][];
  albums.value.forEach((album: any, i: number) => {
    cols[i % 3].push({ album, originalIndex: i });
  });
  return cols;
});

// Split albums for 2 columns layout (Tablet)
const cols2 = computed(() => {
  const cols = [[], []] as { album: any; originalIndex: number }[][];
  albums.value.forEach((album: any, i: number) => {
    cols[i % 2].push({ album, originalIndex: i });
  });
  return cols;
});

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
