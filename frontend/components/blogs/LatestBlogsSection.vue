<template>
  <div class="bg-white pb-20">
    <!-- Reusable LatestNews component configured for Blog Archive -->
    <LatestNews 
      titlePrefix="Our Latest" 
      titleHighlight="Stories" 
      :newsItems="mappedBlogs" 
    />

    <!-- Pagination Controls (only visible if there are multiple pages) -->
    <div v-if="pagination && pagination.total > pagination.per_page" class="flex justify-center mt-8">
      <UiPagination
        v-model="currentPage"
        :total-items="pagination.total"
        :items-per-page="pagination.per_page"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useBlogsStore } from "@/stores/blogs";
import LatestNews from "~/components/home/LatestNews.vue";
import UiPagination from "~/components/common/UiPagination.vue";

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

const store = useBlogsStore();
const { pagination } = storeToRefs(store);
const allPosts = ref<Post[]>([]);
const posts = ref<Post[]>([]);
const currentPage = ref(1);
const itemsPerPage = 9;

// Map posts to match newsItems schema expected by LatestNews.vue
const mappedBlogs = computed(() => {
  return posts.value.map((post) => ({
    title: post.heading,
    date: post.date,
    shares: post.readTime ? `${post.readTime} read` : "1K shares",
    excerpt: post.shortDescription,
    image: post.imageSrc
  }));
});

async function loadBlogs() {
  try {
    const data = await store.getBlogs(1, 1000);
    
    allPosts.value = data.map((item) => ({
      id: item.id,
      imageSrc: item.image || "/assets/img/default-blog.png",
      heading: item.title || "",
      shortDescription: item.short_description || "",
      date: item.created_at_parsed || "",
      detail: item.description || "",
      slug: item.slug || "",
      readTime: item.read_time || null,
      tags: item.tags || [],
    }));
    
    pagination.value = {
      current_page: currentPage.value,
      last_page: Math.ceil(allPosts.value.length / itemsPerPage),
      per_page: itemsPerPage,
      total: allPosts.value.length,
    };
    
    updateDisplayedPosts();
  } catch (error) {
    console.error("Failed to load blogs:", error);
  }
}

function updateDisplayedPosts() {
  const startIndex = (currentPage.value - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  posts.value = allPosts.value.slice(startIndex, endIndex);
}

watch(currentPage, (newPage) => {
  if (pagination.value) {
    pagination.value.current_page = newPage;
  }
  updateDisplayedPosts();
  
  // Smooth scroll back to list top upon page changes
  const element = document.getElementById("featured-posts");
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 400, behavior: "smooth" });
  }
});

onMounted(() => {
  loadBlogs();
});
</script>
