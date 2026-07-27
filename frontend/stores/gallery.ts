import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

interface GalleryImage {
  id: number;
  path: string;
  filename: string;
}

interface GalleryListItem {
  id: number;
  title: string;
  slug: string;
  image: string | null;
  images_count: number;
}

interface GalleryDetail {
  id: number;
  title: string;
  slug: string;
  image: string | null;
  images: GalleryImage[];
}

interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const useGalleryStore = defineStore("gallery", () => {
  const loading = ref(false);
  const galleries = ref<GalleryListItem[]>([]);
  const pagination = ref<PaginationMeta>({
    current_page: 1,
    last_page: 1,
    per_page: 9,
    total: 0,
  });

  const detailLoading = ref(false);
  const currentGallery = ref<GalleryDetail | null>(null);

  const getGalleries = async (page: number = 1, perPage: number = 9) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("site/galleries", {
        params: {
          page,
          rowsPerPage: perPage,
        },
      });
      galleries.value = response.data.data || [];

      if (response.data.meta) {
        pagination.value = {
          current_page: response.data.meta.current_page || page,
          last_page: response.data.meta.last_page || 1,
          per_page: response.data.meta.per_page || perPage,
          total: response.data.meta.total || galleries.value.length,
        };
      }

      return galleries.value;
    } catch (err) {
      console.error("Error fetching galleries:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getGalleryBySlug = async (slug: string) => {
    const { $api } = useNuxtApp();
    detailLoading.value = true;
    try {
      const response = await $api.get(`site/gallery/${slug}`);
      currentGallery.value = response.data.data || null;
      return currentGallery.value;
    } catch (err) {
      console.error("Error fetching gallery:", err);
      currentGallery.value = null;
      throw err;
    } finally {
      detailLoading.value = false;
    }
  };

  return {
    loading,
    galleries,
    pagination,
    detailLoading,
    currentGallery,
    getGalleries,
    getGalleryBySlug,
  };
});
