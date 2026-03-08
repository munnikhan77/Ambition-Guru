<template>
  <section v-if="stories.length" class="py-20 bg-[#FBFCFE] overflow-x-hidden">
    <CallToActionText
      title="We Have Stories To"
      highlight="Inspire"
      titleSuffix=" You"
      layout="center"
    />

    <div class="relative w-full max-w-screen-2xl mx-auto mt-10 h-auto">
      <!-- Custom Prev Button -->
      <button
        class="hidden swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:flex items-center justify-center transition-all duration-300 cursor-pointer rounded-full"
      >
        <img :src="arrowLeft" alt="Previous" class="w-10 h-10" />
      </button>

      <!-- Custom Next Button -->
      <button
        class="hidden swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 sm:flex items-center justify-center transition-all duration-300 cursor-pointer rounded-full"
      >
        <img :src="arrowRight" alt="Next" class="w-10 h-10" />
      </button>

      <!-- Swiper -->
      <swiper
        v-if="stories.length > 0"
        :loop="stories.length > 3"
        :centeredSlides="true"
        :watchSlidesProgress="true"
        :navigation="{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }"
        :speed="600"
        :autoplay="{
          delay: 5000,
          disableOnInteraction: false,
        }"
        :modules="[Navigation, Autoplay]"
        @progress="onProgress"
        @setTransition="onSetTransition"
        class="testimonial-swiper"
        :breakpoints="{
          320: { slidesPerView: 1, spaceBetween: -20 },
          640: { slidesPerView: 1.2, spaceBetween: -100 },
          768: { slidesPerView: 1.5, spaceBetween: -100 },
          1024: { slidesPerView: 2, spaceBetween: -100 },
          1280: { slidesPerView: 2.2, spaceBetween: -100 },
        }"
      >
        <swiper-slide
          v-for="(post, index) in stories"
          :key="index"
          class="flex justify-center items-center px-2 sm:px-4"
        >
          <div
            class="testimonial-card w-full sm:w-[500px] md:w-[600px] lg:w-[700px]"
          >
            <div
              class="bg-white rounded-[16px] overflow-hidden shadow-sm h-full"
            >
              <!-- <div class="grid grid-cols-1 sm:grid-cols-[40%_60%] h-full">
                <div class="relative overflow-hidden h-52 sm:h-full">
                  <img
                    :src="post.imageSrc"
                    :alt="post.name"
                    class="w-full h-full object-cover"
                  />
                  <div
                    class="absolute inset-0 bg-gradient-to-r from-transparent to-black/10"
                  ></div>
                </div>
                <div class="flex flex-col justify-between bg-white p-6 sm:p-8">
                  <div>
                    <p
                      class="text-[#5C6A7C] text-sm sm:text-base leading-relaxed mb-4 sm:mb-6"
                    >
                      {{ post.description }}
                    </p>
                  </div>
                  <div class="space-y-1 sm:space-y-2">
                    <div
                      class="text-[#E77619] font-semibold text-base sm:text-lg"
                    >
                      {{ post.name }}
                    </div>
                    <div
                      class="text-[#2E353E] font-medium text-sm sm:text-base"
                    >
                      {{ post.company }}
                    </div>
                    <div class="text-[#73849B] text-xs sm:text-sm">
                      {{ post.location }}
                    </div>
                  </div>
                </div>
              </div> -->

              <div
                class="flex flex-col justify-between bg-white p-4 sm:p-6 lg:p-8 gap-4 sm:gap-10 lg:gap-16"
              >
                <div class="relative">
                  <img
                    src="assets/svgs/quoteUp.svg"
                    alt="Corner Decoration"
                    class="w-3 h-3 sm:w-4 sm:h-4 md:absolute md:top-0 md:left-0"
                  />

                  <p
                    class="text-[#5C6A7C] text-xs sm:text-sm lg:text-base leading-relaxed m-3 sm:m-4 lg:m-6 sm:mb-5 lg:mb-7"
                  >
                    {{ post.description }}
                  </p>

                  <img
                    src="assets/svgs/quoteDown.svg"
                    alt="Corner Decoration"
                    class="w-3 h-3 sm:w-4 sm:h-4 md:absolute md:bottom-0 md:right-0"
                  />
                </div>

                <div class="space-y-1 sm:space-y-2">
                  <div class="flex gap-3 sm:gap-4 items-center">
                    <img
                      :src="post.imageSrc"
                      :alt="post.name"
                      class="w-8 h-8 sm:w-10 sm:h-10 object-cover rounded-full"
                    />
                    <div class="flex flex-col">
                      <div
                        class="text-[#E77619] font-semibold text-sm sm:text-base lg:text-lg"
                      >
                        {{ post.name }}
                      </div>
                      <div
                        class="text-[#73849B] text-[10px] sm:text-xs lg:text-sm"
                      >
                        {{ post.location }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </swiper-slide>
      </swiper>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Autoplay } from "swiper/modules";
import { useStoryStore } from "~/stores/stories";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

// Import assets
// import ag from "/assets/svgs/clients/SociairPeople/ag.svg";
// import esewa from "assets/svgs/clients/SociairPeople/eSewa.svg";
// import npl from "/assets/svgs/clients/SociairPeople/npl.svg";
import arrowLeft from "/assets/svgs/arrowLeft.svg";
import arrowRight from "/assets/svgs/arrowRight.svg";
import { computed, onMounted } from "vue";

const storyStore = useStoryStore();

const stories = computed(() => {
  const apiStories = storyStore.stories as any[];
  
  if (!apiStories || apiStories.length === 0) {
    return [];
  }

  return apiStories.map((story: any) => ({
    id: story.id,
    name: story.company_name || "Company",
    description: story.content || "",
    location: story.company_address || "",
    imageSrc: story.upload?.path || "",
  }));
});

onMounted(async () => {
  if (storyStore.stories.length === 0) {
    await storyStore.getStories();
  }
});

// const posts = [
//   {
//     imageSrc: ag,
//     description:
//       "Every idea starts small, but with support and community, it grows. Sociair has helped countless individuals and businesses turn their dreams into reality, whether it’s selling online, reaching new customers, or connecting with loved ones. These stories show us the power of technology when it’s designed to serve people first.",
//     name: "Ambition Guru",
//     location: "Durbarmarg, Kathmandu",
//   },
//   {
//     imageSrc: esewa,
//     description:
//       "Behind every order, chat, and connection, there’s a story of someone making life easier. From small businesses growing online to friends staying close, Sociair is full of little wins that inspire us every day. These stories remind us why we started, and why we keep building a platform that cares for people.",
//     name: "eSewa",
//     location: "Pulchowk, Lalitpur",
//   },
//   {
//     imageSrc: npl,
//     description:
//       "Sociair isn’t just an app, it’s a place where stories come alive. From entrepreneurs finding their first customer to families staying connected across distances, every experience inspires us to do more. These stories are about trust, growth, and togetherness, reminding us that when people connect, amazing things can happen.",
//     name: "National Path Lab",
//     location: "Laxmi Narayan Temple, Tangal Kathmandu",
//   },
//   {
//     imageSrc: ag,
//     description:
//       "Every idea starts small, but with support and community, it grows. Sociair has helped countless individuals and businesses turn their dreams into reality, whether it’s selling online, reaching new customers, or connecting with loved ones. These stories show us the power of technology when it’s designed to serve people first.",
//     name: "Ambition Guru",
//     location: "Durbarmarg, Kathmandu",
//   },
//   {
//     imageSrc: esewa,
//     description:
//       "Behind every order, chat, and connection, there’s a story of someone making life easier. From small businesses growing online to friends staying close, Sociair is full of little wins that inspire us every day. These stories remind us why we started, and why we keep building a platform that cares for people.",
//     name: "eSewa",
//     location: "Pulchowk, Lalitpur",
//   },
//   {
//     imageSrc: npl,
//     description:
//       "Sociair isn’t just an app, it’s a place where stories come alive. From entrepreneurs finding their first customer to families staying connected across distances, every experience inspires us to do more. These stories are about trust, growth, and togetherness, reminding us that when people connect, amazing things can happen.",
//     name: "National Path Lab",
//     location: "Laxmi Narayan Temple, Tangal Kathmandu",
//   },
//   {
//     imageSrc: ag,
//     description:
//       "Every idea starts small, but with support and community, it grows. Sociair has helped countless individuals and businesses turn their dreams into reality, whether it’s selling online, reaching new customers, or connecting with loved ones. These stories show us the power of technology when it’s designed to serve people first.",
//     name: "Ambition Guru",
//     location: "Durbarmarg, Kathmandu",
//   },
//   {
//     imageSrc: esewa,
//     description:
//       "Behind every order, chat, and connection, there’s a story of someone making life easier. From small businesses growing online to friends staying close, Sociair is full of little wins that inspire us every day. These stories remind us why we started, and why we keep building a platform that cares for people.",
//     name: "eSewa",
//     location: "Pulchowk, Lalitpur",
//   },
//   {
//     imageSrc: npl,
//     description:
//       "Sociair isn’t just an app, it’s a place where stories come alive. From entrepreneurs finding their first customer to families staying connected across distances, every experience inspires us to do more. These stories are about trust, growth, and togetherness, reminding us that when people connect, amazing things can happen.",
//     name: "National Path Lab",
//     location: "Laxmi Narayan Temple, Tangal Kathmandu",
//   },

//   {
//     imageSrc: ag,
//     description:
//       "Every idea starts small, but with support and community, it grows. Sociair has helped countless individuals and businesses turn their dreams into reality, whether it’s selling online, reaching new customers, or connecting with loved ones. These stories show us the power of technology when it’s designed to serve people first.",
//     name: "Ambition Guru",
//     location: "Durbarmarg, Kathmandu",
//   },
//   {
//     imageSrc: esewa,
//     description:
//       "Behind every order, chat, and connection, there’s a story of someone making life easier. From small businesses growing online to friends staying close, Sociair is full of little wins that inspire us every day. These stories remind us why we started, and why we keep building a platform that cares for people.",
//     name: "eSewa",
//     location: "Pulchowk, Lalitpur",
//   },
//   {
//     imageSrc: npl,
//     description:
//       "Sociair isn’t just an app, it’s a place where stories come alive. From entrepreneurs finding their first customer to families staying connected across distances, every experience inspires us to do more. These stories are about trust, growth, and togetherness, reminding us that when people connect, amazing things can happen.",
//     name: "National Path Lab",
//     location: "Laxmi Narayan Temple, Tangal Kathmandu",
//   },
// ];

// scale and fade cards based on progress
function onProgress(swiper: any) {
  swiper.slides.forEach((slideEl: HTMLElement) => {
    const progress = (slideEl as any).progress;
    const scale = 1 - Math.min(Math.abs(progress * 0.2), 0.3); // shrink as it moves away
    let opacity = 1 - Math.min(Math.abs(progress * 0.5), 0.6);

    // Get the index of the active slide. Swiper's progress is -1 for the previous slide and +1 for the next.
    if (Math.abs(progress) < 1.5) {
      opacity = 1;
    }

    slideEl.style.transform = `scale(${scale})`;
    slideEl.style.opacity = `${opacity}`;
    slideEl.style.zIndex = `${100 - Math.abs(progress * 10)}`;
  });
}

function onSetTransition(swiper: any, transition: number) {
  swiper.slides.forEach((slideEl: HTMLElement) => {
    slideEl.style.transition = `${transition}ms`;
  });
}
</script>

<style scoped>
.testimonial-swiper {
  width: 100%;
  height: 100%;
  /* Apply fade effect to the ends */
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    rgba(0, 0, 0, 0.8) 15%,
    black 25%,
    black 75%,
    rgba(0, 0, 0, 0.8) 85%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    rgba(0, 0, 0, 0.8) 15%,
    black 25%,
    black 75%,
    rgba(0, 0, 0, 0.8) 85%,
    transparent 100%
  );
}

.testimonial-swiper .swiper-slide {
  width: 100%;
  height: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

/* .testimonial-card {
  width: 43.75rem;
  height: 28rem;
  margin-bottom: 2rem;
} */

.testimonial-card {
  width: 100%;
  max-width: 700px;
  display: flex;
  flex-direction: column;
}
</style>
