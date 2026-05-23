<template>
  <NuxtLink 
    :to="'/blogs/' + blog.id" 
    class="flex flex-col group cursor-pointer h-full bg-white transition-all duration-300 hover:translate-y-[-4px]"
  >
    <!-- Image Container with precise aspect ratio and Zoom Hover -->
    <div class="w-full aspect-[4/3] rounded-[24px] overflow-hidden mb-5 bg-[#F5F7FA] border border-gray-100/50 shadow-sm relative">
      <img 
        :src="blog.imageSrc || '/assets/img/default-blog.png'" 
        :alt="blog.heading" 
        class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        loading="lazy"
        @error="handleImageError"
      />
      <!-- Dynamic Tag Badge if present -->
      <span 
        v-if="blog.tags && blog.tags.length" 
        class="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#1a202c] text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full shadow-sm border border-white/50"
      >
        {{ blog.tags[0] }}
      </span>
    </div>

    <!-- Content Wrapper -->
    <div class="flex flex-col flex-grow">
      <!-- Blog Title -->
      <h3 class="text-[20px] lg:text-[22px] font-bold text-[#1c2230] leading-snug mb-3 group-hover:text-[#0088ff] transition-colors duration-300">
        {{ blog.heading }}
      </h3>
      
      <!-- Meta Information Row -->
      <div class="flex justify-between items-center text-[13px] text-[#5C6A7C] font-medium mb-3">
        <!-- Date -->
        <div class="flex items-center gap-2">
          <svg class="text-[#8A9EB5]" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <span class="P4 font-medium text-[#5C6A7C]">{{ blog.date }}</span>
        </div>
        <!-- Read Time or Shares -->
        <div class="flex items-center gap-1.5">
          <svg class="text-[#8A9EB5]" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
          </svg>
          <span class="P4 font-medium text-[#5C6A7C]">
            {{ blog.readTime ? `${blog.readTime} read` : '1K shares' }}
          </span>
        </div>
      </div>

      <!-- Short Excerpt / Description -->
      <p class="text-[#5C6A7C] text-[14px] leading-relaxed line-clamp-3 P4">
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
