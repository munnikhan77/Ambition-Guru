<template>
  <div v-if="posts.length" class="py-12 sm:py-16 lg:py-20 px-4 web-container">
    <div
      class="flex flex-col md:flex-row md:items-center md:justify-between p-8"
    >
      <CallToActionText title="Sociair" highlight="Says" layout="left" />

      <!-- Desktop ViewAll -->
      <div class="hidden md:flex items-center space-x-2 justify-end">
        <UButton
          to="/blogs"
          label="View All"
          class="inline-flex whitespace-nowrap text-[#2374E1] text-[16px] bg-transparent hover:bg-transparent"
        />
        <NuxtLink to="/blogs" class="flex items-center space-x-2">
          <img src="/assets/svgs/arrowSide.svg" class="w-5 h-5" />
        </NuxtLink>
      </div>
    </div>

    <!-- Responsive Grid -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center gap-6 lg:gap-8"
    >
      <NuxtLink v-for="post in posts" :key="post.id" :to="`/blogs/${post.id}`">
        <Grid
          titleClass="line-clamp-2 !font-semibold"
          :imageSrc="post.imageSrc"
          :title="post.heading"
          :description="post.shortDescription"
          shadow="yes"
          class="w-[384px] h-[406px] gap-4 hover:bg-[#F0F8FE]"
          type="image"
          button="yes"
          buttonLabel="Read More"
          :buttonTo="`/blogs/${post.id}`"
        />
      </NuxtLink>
      <!-- If you need dynamic routes, uncomment below -->
      <!-- :buttonTo="`/blogs/detail/${post.id}`" -->
    </div>

    <!-- Mobile ViewAll -->
    <div class="flex md:hidden items-center justify-center mt-6 space-x-2">
      <UButton
        to="/blogs"
        label="View All"
        class="inline-flex whitespace-nowrap text-[#2374E1] text-[16px] bg-transparent hover:bg-transparent"
      />
      <NuxtLink to="/blogs" class="flex items-center">
        <img src="/assets/svgs/arrowSide.svg" class="w-5 h-5" />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { UButton } from "#components";
import Grid from "~/components/Grid.vue";
import { useBlogsStore } from "@/stores/blogs";

const store = useBlogsStore();
const posts = ref([]);

async function loadBlogs() {
  try {
    const data = await store.getBlogs();
    posts.value = data.slice(0, 3).map((item) => ({
      id: item.id,
      imageSrc: item.image || "/assets/img/default-blog.png",
      heading: item.title || "",
      shortDescription: item.short_description || "",
      date: item.created_at_parsed || "",
      detail: item.description || "",
      slug: item.slug || "",
    }));
  } catch (error) {
    console.error("Failed to load blogs:", error);
  }
}

onMounted(() => {
  loadBlogs();
});
</script>
