<template>
  <NuxtLink 
    :to="'/blogs/' + blog.id" 
    class="flex flex-col group cursor-pointer h-full bg-white"
  >
    <!-- Image -->
    <div class="w-full aspect-[4/3] lg:aspect-[3/2] overflow-hidden mb-6 bg-[#F5F7FA] relative">
      <img 
        :src="blog.imageSrc || '/assets/img/default-blog.png'" 
        :alt="blog.heading" 
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
        @error="handleImageError"
      />
    </div>

    <!-- Content -->
    <div class="flex flex-col flex-grow">
      <h3 class="text-[20px] lg:text-[22px] font-bold text-[#1a202c] leading-snug mb-4 group-hover:text-[#00aaff] transition-colors">
        {{ blog.heading }}
      </h3>
      
      <div class="flex justify-between items-center text-[13px] text-[#6b7280] mb-4">
        <div class="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <span>{{ blog.date }}</span>
        </div>
        <div class="flex items-center gap-1.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
          </svg>
          <span>
            {{ blog.readTime ? `${blog.readTime} read` : '1K shares' }}
          </span>
        </div>
      </div>

      <p class="text-[#6b7280] text-[14px] leading-relaxed line-clamp-3">
        {{ blog.shortDescription }}
      </p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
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
  blog: Post;
}>();

const handleImageError = (e: Event) => {
  const target = e.target as HTMLImageElement;
  target.src = '/assets/img/default-blog.png';
};
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>
