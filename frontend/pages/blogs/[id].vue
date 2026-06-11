<template>
  <div class="bg-[#FBFCFE] min-h-screen">
    <!-- Shimmer Skeleton Loading for Detail Page -->
    <div v-if="loading" class="max-w-[1376px] web-container mx-auto py-12">
      <!-- Back Button Skeleton -->
      <div class="h-10 bg-slate-100/80 rounded-full w-40 animate-pulse mb-10 relative overflow-hidden">
        <div class="shimmer-sweep"></div>
      </div>
      <!-- Title Skeleton -->
      <div class="space-y-3 mb-8">
        <div class="h-12 bg-slate-100/80 rounded-2xl w-full animate-pulse relative overflow-hidden">
          <div class="shimmer-sweep"></div>
        </div>
        <div class="h-12 bg-slate-100/80 rounded-2xl w-3/4 animate-pulse relative overflow-hidden">
          <div class="shimmer-sweep"></div>
        </div>
      </div>
      <!-- Meta Row Skeleton -->
      <div class="h-14 bg-slate-100/80 rounded-xl w-full animate-pulse mb-12 relative overflow-hidden">
        <div class="shimmer-sweep"></div>
      </div>
      <!-- Featured Image Skeleton -->
      <div class="w-full h-[400px] md:h-[500px] bg-slate-100/80 rounded-[36px] animate-pulse mb-16 relative overflow-hidden">
        <div class="shimmer-sweep"></div>
      </div>
    </div>

    <!-- Loaded State: Custom High-Fidelity Blog Detail -->
    <div v-else-if="blog" class="animate-fade-in">
      <BlogDetail 
        :blog="blog" 
        :related-blogs="relatedBlogs" 
      />
    </div>

    <!-- Error State -->
    <div v-else class="text-center py-24 flex flex-col items-center justify-center">
      <div class="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-[#1c2230] mb-2 H2">Article Not Found</h2>
      <p class="text-[#5C6A7C] max-w-[360px] mb-8 P3">
        We could not retrieve the article you're trying to view. It might have been moved or deleted.
      </p>
      <NuxtLink 
        to="/blogs" 
        class="px-8 py-3 rounded-full bg-[#1c2230] text-white font-bold hover:bg-[#0088ff] transition-all duration-300 shadow-md"
      >
        Return to Blogs
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import { storeToRefs } from "pinia";
import { useBlogsStore } from "@/stores/blogs";
import BlogDetail from "~/components/blogs/BlogDetail.vue";
import { staticBlogs } from "~/data/staticBlogs";

interface Post {
  id: number;
  imageSrc: string;
  title: string;
  excerpt: string;
  detail: string;
  date: string;
  shares: string;
  slug: string;
  tags: string[];
}

const route = useRoute();
const store = useBlogsStore();
const { loading } = storeToRefs(store);

const blogId = Number(route.params.id);
const blog = ref<Post | null>(null);

const staticBlog = computed(() => {
  return staticBlogs.find((item) => item.id === blogId) || null;
});

// Get related blogs: if viewing a static blog, show other static blogs. Otherwise, fallback to API.
const relatedBlogs = computed(() => {
  if (staticBlog.value) {
    return staticBlogs.filter((item) => item.id !== blogId).slice(0, 3);
  }

  if (store.blogs && store.blogs.length) {
    return store.blogs
      .filter((b) => b.id !== blogId)
      .slice(0, 3)
      .map((b) => ({
        id: b.id,
        imageSrc: b.image || "/assets/img/default-blog.png",
        title: b.title || "",
        excerpt: b.short_description || "",
        date: b.created_at_parsed || "",
        shares: b.read_time ? `${b.read_time} read` : "1K shares",
        detail: b.description || "",
        slug: b.slug || "",
        tags: b.tags || [],
      }));
  }

  return staticBlogs.filter((item) => item.id !== blogId).slice(0, 3);
});

// Setup Dynamic SEO head configuration
const updateSeoHead = (newBlog: Post) => {
  useHead({
    title: `${newBlog.title} | Ambition Guru College`,
    meta: [
      {
        name: "description",
        content: newBlog.excerpt || "Read the latest update from Ambition Guru College."
      },
      {
        property: "og:title",
        content: `${newBlog.title} | Ambition Guru College`
      },
      {
        property: "og:description",
        content: newBlog.excerpt || ""
      },
      {
        property: "og:image",
        content: newBlog.imageSrc
      }
    ]
  });
};

onMounted(async () => {
  try {
    // If blogs list is empty in store, pre-load first
    if (!store.blogs || !store.blogs.length) {
      await store.getBlogs(1, 100);
    }
    
    const foundBlog = store.getBlogById(blogId);
    if (foundBlog) {
      blog.value = {
        id: foundBlog.id,
        imageSrc: foundBlog.image || "/assets/img/default-blog.png",
        title: foundBlog.title || "",
        excerpt: foundBlog.short_description || "",
        detail: foundBlog.description || "",
        date: foundBlog.created_at_parsed || "",
        shares: foundBlog.read_time ? `${foundBlog.read_time} read` : "1K shares",
        slug: foundBlog.slug || "",
        tags: foundBlog.tags || [],
      };
      updateSeoHead(blog.value);
      return;
    }

    if (staticBlog.value) {
      blog.value = staticBlog.value;
      updateSeoHead(blog.value);
    }
  } catch (error) {
    console.error("Failed loading blog detail:", error);

    if (staticBlog.value) {
      blog.value = staticBlog.value;
      updateSeoHead(blog.value);
    }
  }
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

.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
