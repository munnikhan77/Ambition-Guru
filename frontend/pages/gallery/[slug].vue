<template>
  <div class="bg-white min-h-screen pt-32 pb-20 md:pt-40">
    <div class="web-container" v-if="galleryStore.detailLoading">
      <div class="h-8 w-1/3 bg-slate-100/80 relative overflow-hidden rounded-lg mb-10">
        <div class="shimmer-sweep"></div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="n in 6"
          :key="n"
          class="aspect-[448/280] rounded-xl bg-slate-100/80 relative overflow-hidden"
        >
          <div class="shimmer-sweep"></div>
        </div>
      </div>
    </div>

    <div class="web-container" v-else-if="album">
      <!-- Breadcrumb -->
      <nav class="mb-6 flex items-center gap-2 text-[13px] text-gray-400">
        <NuxtLink to="/" class="hover:text-gray-600 transition-colors">Home</NuxtLink>
        <span>/</span>
        <NuxtLink to="/gallery" class="hover:text-gray-600 transition-colors">Gallery</NuxtLink>
        <span>/</span>
        <span class="text-primary-500">{{ album.title }}</span>
      </nav>

      <!-- Heading -->
      <h1 class="text-[28px] md:text-[36px] font-bold text-gray-900 leading-tight">
        {{ album.title }}
      </h1>

      <!-- Photo grid -->
<div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  <button
    v-for="(image, index) in album.images"
    :key="image.id"
    type="button"
    :ref="(el) => registerImage(el, image.id)"
    class="group relative w-full aspect-[448/280] min-w-0 overflow-hidden rounded-xl bg-gray-100 cursor-pointer"
    @click="openLightbox(index)"
  >
    <div
      v-if="inViewImages.has(image.id) && !loadedImages.has(image.id)"
      class="absolute inset-0 bg-slate-100/80 overflow-hidden z-10"
    >
      <div class="shimmer-sweep"></div>
    </div>
    <img
      :src="image.path"
      :alt="`${album.title} photo ${index + 1}`"
      class="absolute inset-0 h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
      :class="loadedImages.has(image.id) ? 'opacity-100' : 'opacity-0'"
      loading="lazy"
      @load="onImageLoad(image.id)"
    />
  </button>
</div>
    </div>

    <!-- Not found -->
    <div v-else class="web-container text-center py-20">
      <p class="text-[16px] text-gray-500">This gallery album could not be found.</p>
      <NuxtLink to="/gallery" class="mt-4 inline-block text-primary-500 font-medium hover:underline">
        Back to Gallery
      </NuxtLink>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition name="lightbox-fade">
        <div
          v-if="album && lightboxIndex !== null"
          class="lightbox-backdrop"
          @click.self="closeLightbox"
          role="dialog"
          aria-modal="true"
        >
          <button class="lightbox-close" @click="closeLightbox" aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <div class="lightbox-container">
            <button
              v-if="album.images.length > 1"
              class="lightbox-nav lightbox-nav--prev"
              @click="prevImage"
              aria-label="Previous photo"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div class="lightbox-image-wrap">
              <Transition name="lightbox-slide" mode="out-in">
                <img
                  :key="lightboxIndex"
                  :src="album.images[lightboxIndex].path"
                  :alt="album.title"
                  class="lightbox-image"
                />
              </Transition>
              <p v-if="album.images.length > 1" class="lightbox-caption-count">
                {{ lightboxIndex + 1 }} / {{ album.images.length }}
              </p>
            </div>

            <button
              v-if="album.images.length > 1"
              class="lightbox-nav lightbox-nav--next"
              @click="nextImage"
              aria-label="Next photo"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { useGalleryStore } from "~/stores/gallery";

const route = useRoute();
const galleryStore = useGalleryStore();

const slug = computed(() => route.params.slug as string);
const album = computed(() => galleryStore.currentGallery);

const lightboxIndex = ref<number | null>(null);
const loadedImages = reactive(new Set<number | string>());
const inViewImages = reactive(new Set<number | string>());
const registeredIds = new Set<number | string>();
const elToId = new WeakMap<Element, number | string>();

let imageObserver: IntersectionObserver | null = null;

function registerImage(el: Element | null, id: number | string) {
  if (el && !registeredIds.has(id)) {
    registeredIds.add(id);
    elToId.set(el, id);
    imageObserver?.observe(el);
  }
}

function onImageLoad(id: number | string) {
  loadedImages.add(id);
  inViewImages.add(id);
}

function openLightbox(index: number) {
  lightboxIndex.value = index;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightboxIndex.value = null;
  document.body.style.overflow = "";
}

function prevImage() {
  if (!album.value || lightboxIndex.value === null) return;
  lightboxIndex.value = (lightboxIndex.value - 1 + album.value.images.length) % album.value.images.length;
}

function nextImage() {
  if (!album.value || lightboxIndex.value === null) return;
  lightboxIndex.value = (lightboxIndex.value + 1) % album.value.images.length;
}

function onKeydown(e: KeyboardEvent) {
  if (lightboxIndex.value === null) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") prevImage();
  if (e.key === "ArrowRight") nextImage();
}

onMounted(() => {
  galleryStore.getGalleryBySlug(slug.value);
  window.addEventListener("keydown", onKeydown);

  imageObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = elToId.get(entry.target);
          if (id !== undefined) {
            inViewImages.add(id);
            imageObserver?.unobserve(entry.target);
          }
        }
      });
    },
    { rootMargin: "100px" }
  );
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
  imageObserver?.disconnect();
});

useHead(() => ({
  title: album.value ? `${album.value.title} | Ambition Guru College` : "Gallery | Ambition Guru College",
  meta: [
    {
      name: "description",
      content: album.value
        ? `Photos from ${album.value.title} at Ambition Guru College.`
        : "Browse photos from Ambition Guru College events, labs, classrooms, and student life.",
    },
  ],
}));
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
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 20, 40, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  z-index: 9999;
  padding: 24px;
}

.lightbox-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  width: 100%;
  max-width: 960px;
}

.lightbox-nav {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  border: 1.5px solid rgba(255, 255, 255, 0.22);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.25s, transform 0.2s;
  backdrop-filter: blur(4px);
}

.lightbox-nav:hover {
  background: rgba(0, 170, 255, 0.3);
  border-color: rgba(0, 170, 255, 0.6);
  transform: scale(1.08);
}

.lightbox-image-wrap {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-height: 82vh;
}

.lightbox-image {
  max-width: 100%;
  max-height: 72vh;
  width: auto;
  height: auto;
  border-radius: 16px;
  object-fit: contain;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.35);
}

.lightbox-caption-count {
  margin-top: 16px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
}

.lightbox-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  border: 1.5px solid rgba(255, 255, 255, 0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
  z-index: 10;
}

.lightbox-close:hover {
  background: rgba(239, 68, 68, 0.3);
  border-color: rgba(239, 68, 68, 0.6);
  transform: rotate(90deg);
}

.lightbox-fade-enter-active,
.lightbox-fade-leave-active {
  transition: opacity 0.3s ease;
}
.lightbox-fade-enter-from,
.lightbox-fade-leave-to {
  opacity: 0;
}

.lightbox-slide-enter-active,
.lightbox-slide-leave-active {
  transition: opacity 0.2s ease;
}
.lightbox-slide-enter-from,
.lightbox-slide-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .lightbox-nav {
    width: 40px;
    height: 40px;
  }
  .lightbox-container {
    gap: 10px;
  }
}
</style>
