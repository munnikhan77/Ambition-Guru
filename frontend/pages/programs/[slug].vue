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
    
    <!-- Section 2: Overview (Image Left, Copywriting Right) -->
    <CourseWhySectionLeft 
    :title="courseData.overview.title"
    :paragraphs="courseData.overview.paragraphs"
      :image="courseData.overview.image"
    />
    
    <!-- Section 3: Why Course In Nepal (Copywriting Left, Image Right) -->
    <CourseWhySectionRight 
    :title="courseData.why.title"
    :paragraphs="courseData.why.paragraphs"
    :image="courseData.why.image"
    />
    <CourseSpecsSection :program-slug="slug" />
  </div>

</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from "vue";
import { useRoute } from "#imports";
import CourseHero from "~/components/programs/CourseHero.vue";
import CourseWhySectionLeft from "~/components/programs/CourseWhySectionLeft.vue";
import CourseWhySectionRight from "~/components/programs/CourseWhySectionRight.vue";
import CourseSpecsSection from "~/components/programs/CourseSpecsSection.vue";
import lifeImageOne from "~/assets/img/AG.png";
import lifeImageTwo from "~/assets/img/AGimage.png";
import { useCourseStore } from "~/stores/course";

const route = useRoute();
const courseStore = useCourseStore();

const slug = computed(() => route.params.slug as string);

const courseData = computed(() => {
  const c = courseStore.raw;
  if (!c) return null;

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
    overview: {
      title: `Why ${c.abbreviation ?? c.title} Course in Nepal?`,
      paragraphs: c.contents?.[0]
        ? [typeof c.contents[0] === "string" ? c.contents[0] : c.contents[0].description]
        : [],
      image: c.overview_image ?? lifeImageOne,
    },
    why: {
      title: `Why Choose ${c.abbreviation ?? c.title} in Nepal?`,
      paragraphs: c.contents?.[1]
        ? [typeof c.contents[1] === "string" ? c.contents[1] : c.contents[1].description]
        : [],
      image: c.why_image ?? lifeImageTwo,
    },
  };
});

onMounted(() => {
  courseStore.fetchCourse(slug.value);
});

onUnmounted(() => {
  courseStore.clear();
});
</script>
