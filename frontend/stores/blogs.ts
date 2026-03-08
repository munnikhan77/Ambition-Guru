import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

interface Blog {
  id: number;
  title: string;
  short_description: string;
  description: string;
  image: string;
  created_at_parsed: string;
  slug: string;
  read_time: string | null;
  tags: string[];
  link: string | null;
  published_date: string | null;
  published_time: string | null;
}

interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const useBlogsStore = defineStore("blogs", () => {
  const loading = ref(false);
  const blogs = ref<Blog[]>([]);
  const pagination = ref<PaginationMeta>({
    current_page: 1,
    last_page: 1,
    per_page: 9,
    total: 0,
  });

  const getBlogs = async (page: number = 1, perPage: number = 9) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/website/blogs", {
        params: {
          page,
          rowsPerPage: perPage,
        },
      });
      console.log('API Response:', {
        dataLength: response.data.data?.length,
        meta: response.data.meta,
        requestedPage: page,
        requestedPerPage: perPage
      });
      blogs.value = response.data.data || [];
      
      // Update pagination metadata if available
      if (response.data.meta) {
        pagination.value = {
          current_page: response.data.meta.current_page || page,
          last_page: response.data.meta.last_page || 1,
          per_page: response.data.meta.per_page || perPage,
          total: response.data.meta.total || blogs.value.length,
        };
      }
      
      return blogs.value;
    } catch (err) {
      console.error("Error fetching blogs:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getBlogById = (id: number) => blogs.value.find((b: Blog) => b.id === id);

  return {
    loading,
    blogs,
    pagination,
    getBlogById,
    getBlogs,
  };
});
