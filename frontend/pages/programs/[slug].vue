<template>

  <div class="bg-white min-h-screen overflow-hidden animate-fade-in" v-if="courseData">
    <!-- Section 1: Compact Navy Hero -->
    <CourseHero 
    :titlePrefix="courseData.hero.titlePrefix"
    :titleHighlight="courseData.hero.titleHighlight"
    :titleSuffix="courseData.hero.titleSuffix"
    :description="courseData.hero.description"
    :imageSrc="courseData.hero.imageSrc"
    />

    <!-- Content sections: even index = image left, odd index = image right -->
    <CourseContentSections :sections="courseData.sections" />

    <CourseSpecsSection :program-slug="slug" />
  </div>

</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from "vue";
import { useRoute } from "#imports";
import CourseHero from "~/components/programs/CourseHero.vue";
import CourseContentSections from "~/components/programs/CourseContentSections.vue";
import CourseSpecsSection from "~/components/programs/CourseSpecsSection.vue";
import lifeImageOne from "~/assets/img/AG.png";
import lifeImageTwo from "~/assets/img/AGimage.png";
import { useCourseStore } from "~/stores/course";

const route = useRoute();
const courseStore = useCourseStore();

const slug = computed(() => route.params.slug as string);

// Fallback images per index for when a content item has no image
const fallbackImages = [lifeImageOne, lifeImageTwo, lifeImageOne, lifeImageTwo];

const courseData = computed(() => {
  const c = courseStore.raw;
  if (!c) return null;

  const contents: any[] = Array.isArray(c.contents) ? c.contents : [];

  return {
    raw: c,
    hero: {
      titlePrefix: c.title ?? "",
      titleHighlight: "",
      titleSuffix: "",
      description: [
        c.degree_level ? (Number(c.degree_level) > 3 ? "Masters" : "Bachelors") : null,
        c.duration_year ? `${c.duration_year} Years` : null,
        c.university ?? null,
      ].filter(Boolean).join(" · "),
      imageSrc: c.image ?? "/BSc Computer Science & Information Technology - Girl Image.png",
    },
    // Build sections array from c.contents — each item becomes one alternating section
    sections: contents.map((item: any, i: number) => ({
      title: typeof item === "string" ? "" : (item.title ?? ""),
      paragraphs: [typeof item === "string" ? item : (item.description ?? "")].filter(Boolean),
      image: (typeof item === "object" && item.image) ? item.image : fallbackImages[i % fallbackImages.length],
    })),
  };
});

onMounted(() => {
  courseStore.fetchCourse(slug.value);
});

onUnmounted(() => {
  courseStore.clear();
});
</script>
