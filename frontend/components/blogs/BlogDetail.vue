<template>
  <article class="relative w-full overflow-hidden bg-[#FBFCFE] pt-8">
    <div class="max-w-[1376px] web-container mx-auto">

      <!-- Back Navigation -->
      <div class="mb-6">
        <NuxtLink
            to="/blogs"
            class="inline-flex items-center gap-2.5 text-[#5C6A7C] hover:text-[#0088ff] font-semibold transition-all duration-300 group"
        >
          <div
              class="w-10 h-10 rounded-full border border-gray-200/80 flex items-center justify-center bg-white shadow-sm group-hover:border-blue-200 group-hover:bg-blue-50/50 transition-all duration-300">
            <svg class="group-hover:translate-x-[-2px] transition-transform duration-300" width="18" height="18"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                 stroke-linejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </div>
          <span class="P3-M">Back to Blogs</span>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

        <!-- ═══════════════════════════════════════════
             LEFT COLUMN — Scrollable main content
        ════════════════════════════════════════════ -->
        <main
            class="lg:col-span-8 flex flex-col"
            style="max-height: calc(100vh - 6rem); overflow-y: auto; padding-right: 1rem;"
        >

          <!-- Title -->
          <h1 class="text-3xl md:text-[40px] lg:text-[48px] text-[#1c2230] font-extrabold leading-[1.2] tracking-tight mb-6">
            {{ blog.title }}
          </h1>

          <!-- Author & Metadata -->
          <div class="flex flex-wrap items-center gap-6 text-[#5C6A7C] border-y border-gray-100 py-4 mb-7">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-full bg-gradient-to-tr from-[#1c2230] to-[#0088ff] p-[2px] shadow-sm">
                <div
                    class="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-xs text-[#1c2230]">
                  <img src="assets/img/AG-small-logo.png" alt="Author" class="w-9 h-9 object-contain"/>
                </div>
              </div>
              <div>
                <p class="text-sm font-bold text-[#1c2230]">Ambition Guru College</p>
                <p class="text-[12px] text-[#8A9EB5]">Academic Advisory Team</p>
              </div>
            </div>

            <div class="hidden sm:block w-px h-6 bg-gray-200"></div>

            <div class="flex items-center gap-2">
              <svg class="text-[#8A9EB5]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span class="text-sm font-medium">{{ blog.date }}</span>
            </div>

            <div class="flex items-center gap-2">
              <svg class="text-[#8A9EB5]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
              </svg>
              <span class="text-sm font-medium">{{ blog.shares }}</span>
            </div>
          </div>

          <!-- Hero Image -->
          <div class="w-full mb-7">
            <img
                :src="blog.imageSrc"
                :alt="blog.title"
                class="w-full h-[300px] lg:h-auto lg:max-h-[60vh] object-contain object-center rounded-2xl"
            />
          </div>

          <!-- Excerpt / Introduction -->
          <div class="text-[#6b7280] text-[20px] leading-relaxed mb-7">
            {{ blog.excerpt }}
          </div>

          <!-- Main Body -->
          <div
              class="blog-content-body text-[#4A5568] P3 leading-relaxed flex flex-col gap-2"
              v-html="blog.detail"
          ></div>

          <!-- Bottom Tags Row -->
          <div class="flex flex-wrap gap-2 border-t border-gray-100 mt-8 pt-5">
            <span
                v-for="tag in blog.tags"
                :key="tag"
                class="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-lg border border-gray-200/50"
            >
              #{{ tag }}
            </span>
          </div>
        </main>

        <!-- ═══════════════════════════════════════════
             RIGHT COLUMN — Sticky sidebar
        ════════════════════════════════════════════ -->
        <aside class="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24 self-start">

          <!-- Tags Panel -->
            <div class="flex flex-wrap gap-2 justify-end w-full">
              <span
                  v-for="(tag, index) in blog.tags"
                  :key="index"
                  class="bg-blue-50 text-[#0066cc] text-[11px] font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-full border border-blue-100/50 cursor-default"
              >
                {{ tag }}
              </span>
          </div>

          <!-- Share Panel -->
          <div class="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm flex flex-col">
            <h4 class="text-md font-bold text-[#1c2230] mb-4">Share This Article</h4>
            <div class="grid grid-cols-4 gap-3">

              <!-- Facebook -->
              <a
                  :href="'https://www.facebook.com/sharer/sharer.php?u=' + currentUrl"
                  target="_blank"
                  class="h-12 rounded-xl bg-gray-50 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center text-gray-500 border border-gray-100 transition-colors duration-300"
                  title="Share on Facebook"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h2V2h-3a4 4 0 0 0-4 4v2z"/>
                </svg>
              </a>

              <!-- Twitter -->
              <a
                  :href="'https://twitter.com/intent/tweet?url=' + currentUrl + '&text=' + encodeURIComponent(blog.title)"
                  target="_blank"
                  class="h-12 rounded-xl bg-gray-50 hover:bg-sky-50 hover:text-sky-500 flex items-center justify-center text-gray-500 border border-gray-100 transition-colors duration-300"
                  title="Share on Twitter"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path
                      d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 24 4.59z"/>
                </svg>
              </a>

              <!-- LinkedIn -->
              <a
                  :href="'https://www.linkedin.com/sharing/share-offsite/?url=' + currentUrl"
                  target="_blank"
                  class="h-12 rounded-xl bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-center text-gray-500 border border-gray-100 transition-colors duration-300"
                  title="Share on LinkedIn"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path
                      d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              <!-- Copy Link -->
              <button
                  @click="copyBlogLink"
                  class="h-12 rounded-xl flex items-center justify-center border transition-all duration-300 relative group"
                  :class="copied ? 'bg-green-50 border-green-200 text-green-600' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100 hover:text-[#1c2230]'"
                  title="Copy Link to Clipboard"
              >
                <svg v-if="!copied" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                </svg>
                <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span
                    v-if="copied"
                    class="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[11px] px-2.5 py-1 rounded shadow-md pointer-events-none font-bold animate-bounce-subtle"
                >
                  Copied!
                </span>
              </button>
            </div>
          </div>

        </aside>
      </div>

      <!-- Related Posts -->
      <section class="mt-9 border-t border-gray-100" v-if="relatedBlogs && relatedBlogs.length">
        <div class="flex justify-between items-end mb-8">
          <div>
            <span class="text-[12px] font-bold text-[#0088ff] uppercase tracking-widest">Recommended reading</span>
            <h3 class="text-2xl md:text-3xl font-extrabold text-[#1c2230] mt-1.5">Read Next</h3>
          </div>
          <NuxtLink
              to="/blogs"
              class="text-[#0088ff] hover:text-[#0066cc] font-bold text-sm flex items-center gap-1.5 transition-colors group"
          >
            <span>View all articles</span>
            <svg class="group-hover:translate-x-1 transition-transform duration-300" width="16" height="16"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                 stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <NuxtLink
              v-for="item in relatedBlogs"
              :key="item.id"
              :to="'/blogs/' + item.id"
              class="flex flex-col group cursor-pointer"
          >
            <div class="w-full aspect-[4/3] lg:aspect-[3/2] overflow-hidden mb-6 bg-gray-50">
              <img
                  :src="item.imageSrc || '/assets/img/default-blog.png'"
                  :alt="item.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h4 class="text-[20px] lg:text-[22px] font-bold text-[#1a202c] leading-snug group-hover:text-[#00aaff] transition-colors line-clamp-2 mb-4">
              {{ item.title }}
            </h4>
            <div class="flex justify-between items-center text-[13px] text-[#6b7280] mb-4">
              <div class="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
                     stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span>{{ item.date }}</span>
              </div>
              <div class="flex items-center gap-1.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
                     stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="18" cy="5" r="3"></circle>
                  <circle cx="6" cy="12" r="3"></circle>
                  <circle cx="18" cy="19" r="3"></circle>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                </svg>
                <span>{{ item.shares }}</span>
              </div>
            </div>
            <p class="text-[#6b7280] text-[14px] leading-relaxed line-clamp-3">
              {{ item.excerpt }}
            </p>
          </NuxtLink>
        </div>
      </section>

    </div>
  </article>
</template>

<script setup lang="ts">
import {ref, onMounted} from 'vue';
import {useNuxtApp} from '#app';

interface Post {
  id: number;
  imageSrc: string;
  title: string;
  excerpt: string;
  date: string;
  shares: string;
  detail: string;
  slug: string;
  tags: string[];
}

const _props = defineProps<{
  blog: Post;
  relatedBlogs?: Post[];
}>();

const currentUrl = ref('');
const copied = ref(false);

onMounted(() => {
  currentUrl.value = window.location.href;
});

const copyBlogLink = async () => {
  try {
    await navigator.clipboard.writeText(currentUrl.value);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2500);
  } catch (err) {
    console.error('Failed to copy text: ', err);
  }
};

const _handleSubscribe = () => {
  type NuxtWithToaster = { $toaster?: { success: (msg: string) => void } };
  const {$toaster} = useNuxtApp() as NuxtWithToaster;
  if ($toaster) {
    $toaster.success('Thank you for subscribing to our newsletter!');
  } else {
    alert('Thank you for subscribing to our newsletter!');
  }
};
</script>

<style>
.blog-content-body {
  font-family: "IBM Plex Sans", sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #4a5568;
}

.blog-content-body p {
  margin-bottom: 1.25rem;
}

.blog-content-body h2 {
  font-size: 24px;
  font-weight: 700;
  color: #1c2230;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.blog-content-body h3 {
  font-size: 20px;
  font-weight: 700;
  color: #1c2230;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.blog-content-body strong {
  color: #1c2230;
  font-weight: 600;
}

.blog-content-body blockquote {
  font-style: italic;
  border-left: 4px solid #0088ff;
  padding-left: 1.25rem;
  margin: 1.5rem 0;
  color: #5c6a7c;
  background-color: #f7fafc;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  border-radius: 0 8px 8px 0;
}

.blog-content-body ul {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin-bottom: 1.25rem;
}

.blog-content-body ol {
  list-style-type: decimal;
  padding-left: 1.5rem;
  margin-bottom: 1.25rem;
}

.blog-content-body li {
  margin-bottom: 0.5rem;
}

.blog-content-body img {
  border-radius: 16px;
  max-width: 100%;
  height: auto;
  margin: 2rem auto;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
}

.blog-content-body a {
  color: #0088ff;
  font-weight: 600;
  text-decoration: underline;
  transition: color 0.2s;
}

.blog-content-body a:hover {
  color: #0066cc;
}

@keyframes bounceSubtle {
  0%, 100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, -4px);
  }
}

.animate-bounce-subtle {
  animation: bounceSubtle 1.5s ease-in-out infinite;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Custom scrollbar for the left column */
main::-webkit-scrollbar {
  width: 5px;
}

main::-webkit-scrollbar-track {
  background: transparent;
}

main::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 999px;
}

main::-webkit-scrollbar-thumb:hover {
  background: #cbd5e0;
}
</style>
