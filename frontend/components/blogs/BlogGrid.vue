<template>
  <div class="w-full">
    <!-- Loading State: Premium Shimmer Skeleton Grid -->
    <div 
      v-if="loading" 
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
    >
      <div 
        v-for="n in 6" 
        :key="n" 
        class="flex flex-col h-full"
      >
        <!-- Skeleton Image -->
        <div class="w-full aspect-[4/3] rounded-[24px] bg-slate-100/80 animate-pulse mb-5 relative overflow-hidden">
          <div class="shimmer-sweep"></div>
        </div>
        <!-- Skeleton Content -->
        <div class="flex flex-col flex-grow">
          <!-- Skeleton Title -->
          <div class="h-6 bg-slate-100/80 animate-pulse rounded-lg w-5/6 mb-4 relative overflow-hidden">
            <div class="shimmer-sweep"></div>
          </div>
          <!-- Skeleton Meta -->
          <div class="flex justify-between items-center mb-4">
            <div class="h-4 bg-slate-100/80 animate-pulse rounded-md w-1/3 relative overflow-hidden">
              <div class="shimmer-sweep"></div>
            </div>
            <div class="h-4 bg-slate-100/80 animate-pulse rounded-md w-1/4 relative overflow-hidden">
              <div class="shimmer-sweep"></div>
            </div>
          </div>
          <!-- Skeleton Excerpt -->
          <div class="h-3.5 bg-slate-100/80 animate-pulse rounded-md w-full mb-2 relative overflow-hidden">
            <div class="shimmer-sweep"></div>
          </div>
          <div class="h-3.5 bg-slate-100/80 animate-pulse rounded-md w-full mb-2 relative overflow-hidden">
            <div class="shimmer-sweep"></div>
          </div>
          <div class="h-3.5 bg-slate-100/80 animate-pulse rounded-md w-2/3 relative overflow-hidden">
            <div class="shimmer-sweep"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Active State: Grid list -->
    <div 
      v-else-if="blogs && blogs.length" 
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 animate-fade-in"
    >
      <div 
        v-for="blog in blogs" 
        :key="blog.id"
      >
        <BlogCard :blog="blog" />
      </div>
    </div>

    <!-- Empty State: High-Quality Fallback Design -->
    <div 
      v-else 
      class="text-center py-20 flex flex-col items-center justify-center bg-gray-50/50 rounded-[32px] border border-dashed border-gray-200/80 p-8 max-w-[600px] mx-auto"
    >
      <div class="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 mb-6 shadow-inner">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="9" y1="15" x2="15" y2="15"></line>
          <line x1="9" y1="19" x2="15" y2="19"></line>
          <line x1="9" y1="11" x2="10" y2="11"></line>
        </svg>
      </div>
      <h3 class="text-xl font-bold text-[#1c2230] mb-2 H3">No articles found</h3>
      <p class="text-[#5C6A7C] text-[15px] leading-relaxed max-w-[380px] mb-6 P3">
        We couldn't find any blog posts matching your selection. Please check back later for new updates.
      </p>
      <button 
        @click="$emit('reset')" 
        class="px-6 py-2.5 rounded-full bg-[#1c2230] text-white font-semibold text-sm hover:bg-[#0088ff] transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-blue-500/10 flex items-center gap-2"
      >
        Refresh Feed
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import BlogCard from "./BlogCard.vue";

interface Post {
  id: number;
  imageSrc: string;
  heading: string;
  shortDescription: string;
  date: string;
  detail: string;
  slug: string;
  readTime: string | null;
  tags: string[];
}

defineProps<{
  blogs: Post[];
  loading?: boolean;
}>();

defineEmits(['reset']);
</script>

<style scoped>
/* High-End Shimmer Effect Animation */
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
