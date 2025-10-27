<template>
  <div
    class="lg:px-40"
    style="
      background: linear-gradient(
        1.7deg,
        rgba(254, 248, 243, 0.2) 44.34%,
        rgba(254, 248, 243, 0.9) 119.44%
      );
    "
  >
    <div class="web-container overflow-clip">
      <CallToActionText
        title="What They Say, Says"
        highlight="Everything"
      />

      <div class="relative flex items-center">
        <!-- Prev Button (outside left) -->
        <button
          ref="prevButton"
          class="hidden sm:flex absolute -left-24 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 cursor-pointer rounded-full"
        >
          <img
            :src="arrowLeft"
            alt="Previous"
            class="w-10 h-10 sm:w-12 sm:h-12"
          />
        </button>

        <!-- Swiper Container -->
        <swiper
          :modules="modules"
          :slides-per-view="1"
          :space-between="0"
          :loop="true"
          :autoplay="{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }"
          :navigation="{
            prevEl: prevButton,
            nextEl: nextButton,
          }"
          :speed="700"
          class="w-full"
        >
          <swiper-slide
            v-for="(post, i) in posts"
            :key="i"
          >
            <div
              class="flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-[56px] pt-6 sm:pt-8 md:pt-10"
            >
              <img
                :src="post.imageSrc"
                alt="post image"
                class="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[300px] lg:h-[300px] xl:w-[350px] xl:h-[350px] mx-auto md:mx-0"
              />

              <div
                class="md:pt-8 lg:pt-16 xl:pt-20 relative text-center md:text-left"
              >
                <p
                  class="text-[#73849B] text-sm sm:text-base lg:P3 pb-4 sm:pb-5 md:pb-6"
                >
                  {{ post.description }}
                </p>
                <img
                  :src="post.logo"
                  alt="logo"
                  class="mx-auto md:mx-0 w-10 h-10"
                />

                <div
                  class="flex flex-col sm:flex-row justify-center md:justify-start pt-2 gap-1 sm:gap-0"
                >
                  <div class="text-[#E77619] text-sm sm:text-base lg:P5">
                    {{ post.title }}
                  </div>
                  <div class="text-[#5C6A7C] text-xs sm:text-sm lg:P4 sm:pt-1">
                    {{ post.titleSuffix }}
                  </div>
                </div>
              </div>
            </div>
          </swiper-slide>
        </swiper>

        <!-- Next Button (outside right) -->
        <button
          ref="nextButton"
          class="hidden sm:flex absolute -right-24 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center hover:bg-gray-100 transition-all duration-300 cursor-pointer rounded-full"
        >
          <img :src="arrowRight" alt="Next" class="w-10 h-10 sm:w-12 sm:h-12" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Autoplay } from "swiper/modules";
import { useTestimonialStore } from "~/stores/testimonials";
import arrowLeft from "/assets/svgs/arrowLeft.svg";
import arrowRight from "/assets/svgs/arrowRight.svg";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

const testimonialStore = useTestimonialStore();

// Mapping testimonials data
const posts = computed(() => {
  return testimonialStore.testimonials.map((item: any) => ({
    imageSrc: item.upload?.path || item.image || "/assets/img/default-user.png",
    description: item.content || item.description || "",
    title: item.name || item.title || "",
    titleSuffix: item.subtitle ? `, ${item.subtitle}` : "",
    logo: item.created_by?.photo || item.company_logo || "",
    // logo: item.logo || item.company_logo || "",
  }));
});

// Swiper modules
const modules = [Navigation, Autoplay];

// Navigation button refs
const prevButton = ref(null);
const nextButton = ref(null);

onMounted(async () => {
  await testimonialStore.getTestimonials();
});
</script>
