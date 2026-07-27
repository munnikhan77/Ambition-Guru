<template>
  <section class=" bg-white">
    <div class="web-container">
      <h2 class="text-center text-[28px] md:text-[36px] font-[42px]  mb-10 md:mb-12 text-[#292B3A]">
        {{ title }}
      </h2>

      <!-- Loading -->
      <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="n in 6"
          :key="n"
          class="w-full aspect-[9/16] rounded-2xl bg-gray-100 animate-pulse"
        />
      </div>

      <!-- Empty -->
      <div v-else-if="!stories.length" class="py-[40px] text-center text-[15px] text-gray-500">
        No stories available yet.
      </div>

      <!-- Grid -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="story in stories"
          :key="story.id"
          class="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-black"
        >
          <!-- Playing: embed for hosted platforms (YouTube/Vimeo), native player for direct files -->
          <template v-if="playingId === story.id && story.videoUrl">
            <iframe
              v-if="isEmbedUrl(story.videoUrl)"
              :src="toEmbedUrl(story.videoUrl)"
              class="h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowfullscreen
              frameborder="0"
            />
            <video
              v-else
              :src="story.videoUrl"
              class="h-full w-full object-cover"
              controls
              autoplay
              playsinline
            />
          </template>

          <!-- Idle: video preview frame -->
          <button
            v-else
            type="button"
            class="absolute inset-0 h-full w-full cursor-pointer text-left"
            :disabled="!story.videoUrl"
            @click="playingId = story.id"
          >
            <video
              v-if="story.videoUrl && !isEmbedUrl(story.videoUrl)"
              :src="story.videoUrl"
              class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              preload="metadata"
              muted
              playsinline
            />
            <div v-else class="h-full w-full bg-gray-800" />
            
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            
            <div class="absolute bottom-5 left-5 right-5 flex flex-col gap-2.5">
              <div class="flex items-center gap-2 text-gray-200">
                <svg class="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span class="text-[14px] font-medium">{{ story.date }}</span>
              </div>
              <p class="text-[20px] font-bold text-white leading-snug line-clamp-3">
                {{ story.name }}
              </p>
            </div>
          </button>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="lastPage > 1" class="mt-12 flex flex-wrap items-center justify-center gap-2">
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
          :class="currentPage === lastPage ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-50'"
          :disabled="currentPage === lastPage"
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
import { useNuxtApp } from "#app";

withDefaults(
  defineProps<{
    title?: string;
  }>(),
  {
    title: "Enrollment to Employment Stories",
  }
);

interface StudentSpeak {
  id: number;
  student_name: string;
  program: string | null;
  description: string | null;
  video_url: string | null;
  created_at: string | null;
}

interface Story {
  id: number;
  videoUrl: string | null;
  name: string;
  date: string;
}

const { $api } = useNuxtApp();

const stories = ref<Story[]>([]);
const loading = ref(true);
const currentPage = ref(1);
const lastPage = ref(1);
const playingId = ref<number | null>(null);

const isEmbedUrl = (url: string) => /youtube\.com|youtu\.be|vimeo\.com/.test(url);

const toEmbedUrl = (url: string) => {
  const youtubeMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtube\.com\/shorts\/|youtu\.be\/)([\w-]+)/
  );
  if (youtubeMatch) return `https://www.youtube.com/embed/${youtubeMatch[1]}`;

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;

  return url;
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

const formatDate = (value: string | null) => {
  if (!value) return "";
  return dateFormatter.format(new Date(value));
};

const pageItems = computed(() => {
  const last = lastPage.value;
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

const fetchStories = async (page: number) => {
  loading.value = true;
  playingId.value = null;
  try {
    const response = await $api.get("/site/student-speaks", { params: { page, rowsPerPage: 8 } });
    const data: StudentSpeak[] = response.data.data ?? [];
    stories.value = data.map((item) => ({
      id: item.id,
      videoUrl: item.video_url,
      name: item.student_name,
      date: formatDate(item.created_at),
    }));
    currentPage.value = response.data.meta?.current_page ?? page;
    lastPage.value = response.data.meta?.last_page ?? 1;
  } catch (error) {
    console.error("Error fetching student speaks:", error);
    stories.value = [];
  } finally {
    loading.value = false;
  }
};

const goToPage = (page: number) => {
  if (page < 1 || page > lastPage.value || page === currentPage.value) return;
  fetchStories(page);
};

onMounted(() => {
  fetchStories(1);
});
</script>
