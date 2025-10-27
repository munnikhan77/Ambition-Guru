<template>
  <div class="py-[16px] px-[20px] sm:py-20 sm:px-10">
    <div v-if="blog" class="max-w-[788px] mx-auto">
      <CallToActionText
        :title="blog.title"
        :highlight="blog.highlight"
        :titleSuffix="blog.titleSuffix"
        :highlightSuffix="blog.highlightSuffix"
        :titleSuffix2="blog.titleSuffix2"
        :description="blog.shortDescription"
        layout="center"
        wrapper-class="H2 w-full text-center flex flex-col gap-6 break-words"
      />

      <div class="flex justify-center items-center gap-3 text-sm text-[#5C6A7C]">
        <span>{{ blog.date }}</span>
        <div class="w-2 h-2 rounded-full bg-[#DEEAFB]"></div>
        <span>{{ blog.time }}</span>
      </div>

      <div class="mt-6 mb-10">
        <img
          :src="blog.imageSrc"
          :alt="blog.title"
          class="w-full h-[300px] rounded-[32px] object-cover"
        />
      </div>

      <div
        class="text-[#5C6A7C] leading-7 flex flex-col gap-4 justify-evenly"
        v-html="blog.detail"
      ></div>
    </div>

    <div v-else class="text-center py-20">
      <p class="text-[#5C6A7C]">Blog not found.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useBlogsStore } from "@/stores/blogs";
import CallToActionText from "~/components/CallToActionText.vue";

const route = useRoute();
const store = useBlogsStore();

const blogId = Number(route.params.id);
const blog = ref<any>(null);

// const formatDateTime = (isoString: string) => {
//   const date = new Date(isoString);
//   const optionsDate = { year: "numeric", month: "long", day: "2-digit" } as any;
//   const formattedDate = date.toLocaleDateString("en-US", optionsDate);
//   const optionsTime = { hour: "2-digit", minute: "2-digit", hour12: true } as any;
//   const formattedTime = date.toLocaleTimeString("en-US", optionsTime);
//   return {
//     date: formattedDate,
//     time: formattedTime,
//   };
// };

onMounted(async () => {
  // Check if blog is already in store
  let foundBlog: any = store.getBlogById(blogId);
  
  if (!foundBlog) {
    // Fetch blogs if not loaded
    await store.getBlogs();
    foundBlog = store.getBlogById(blogId);
  }
  
  if (foundBlog) {
    blog.value = {
      id: foundBlog.id,
      imageSrc: foundBlog.image || "/assets/img/default-blog.png",
      title: foundBlog.title || "",
      heading: foundBlog.title || "",
      highlight: "",
      titleSuffix: "",
      highlightSuffix: "",
      titleSuffix2: "",
      shortDescription: foundBlog.short_description || "",
      detail: foundBlog.description || "",
      date: foundBlog.created_at_parsed || "",
      time: foundBlog.published_time || "",
      slug: foundBlog.slug || "",
      readTime: foundBlog.read_time || null,
      tags: foundBlog.tags || [],
    };
  }
});
</script>
