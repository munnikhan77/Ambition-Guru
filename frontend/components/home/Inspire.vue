<template>
  <section class="py-20 bg-[#FBFCFE] overflow-x-hidden">
    <div class="text-center">
      <h2 class="text-3xl md:text-4xl font-bold text-[#2E353E]">
        We Have Stories To <span class="text-[#E77619]">Inspire</span> You
      </h2>
    </div>

    <div class="relative w-full max-w-screen-2xl mx-auto mt-10 h-[450px]">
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
        :loop="true"
        :centeredSlides="true"
        :watchSlidesProgress="true"
        :loopedSlides="3"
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
          320: { slidesPerView: 1, spaceBetween: -20 }, // Mobile
          640: { slidesPerView: 1.2, spaceBetween: -100 }, // Small tablets
          768: { slidesPerView: 1.5, spaceBetween: -100 }, // Tablets
          1024: { slidesPerView: 2, spaceBetween: -100 }, // Small desktops
          1280: { slidesPerView: 2.2, spaceBetween: -100 }, // Large screens
        }"
      >
        <swiper-slide
          v-for="(post, index) in posts"
          :key="index"
          class="flex justify-center items-center px-2 sm:px-4"
        >
          <div
            class="testimonial-card w-full sm:w-[500px] md:w-[600px] lg:w-[700px]"
          >
            <div
              class="bg-white rounded-[16px] overflow-hidden shadow-sm h-full"
            >
              <div class="grid grid-cols-1 sm:grid-cols-[40%_60%] h-full">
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
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

// Import assets
import Sabin from "/assets/svgs/clients/SociairPeople/Sabin.svg";
import Sabin1 from "/assets/svgs/clients/SociairPeople/Sabin1.svg";
import Sabin2 from "/assets/svgs/clients/SociairPeople/Sabin2.svg";
import arrowLeft from "/assets/svgs/arrowLeft.svg";
import arrowRight from "/assets/svgs/arrowRight.svg";

const posts = [
  {
    imageSrc: Sabin,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Sabin Neupane",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin1,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Elina Ray",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin2,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Kabita Nepali",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Sabin Neupane",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin1,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Elina Ray",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin2,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Kabita Nepali",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Sabin Neupane",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin1,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Elina Ray",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin2,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Kabita Nepali",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Sabin Neupane",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin1,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Elina Ray",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
  {
    imageSrc: Sabin2,
    description:
      "Every great journey begins with a problem worth solving. For us, it was the chaos scattered messages, siloed tools, and disconnected workflows that made running a business harder than it should be.",
    name: "Kabita Nepali",
    company: "News Nepal, Founder",
    location: "Texas, USA",
  },
];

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
  height: 30rem;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

.testimonial-card {
  width: 43.75rem;
  height: 28rem;
  margin-bottom: 2rem;
}
</style>
