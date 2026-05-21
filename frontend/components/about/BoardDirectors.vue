<template>
  <section class="bg-white py-16 md:py-24 w-full overflow-hidden">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16">

      <!-- Section Heading -->
      <h2 class="text-center text-[32px] md:text-[40px] font-light text-[#1a202c] mb-14 leading-tight">
        Our <strong class="font-bold">Board Directors</strong>
      </h2>

      <!-- Carousel Container -->
      <div class="relative overflow-hidden">
        <div
          ref="track"
          class="flex gap-6 transition-transform duration-500 ease-in-out"
          :style="{ transform: `translateX(-${activeIndex * slideWidth}px)` }"
        >
          <div
            v-for="(director, index) in directors"
            :key="index"
            class="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(40%-12px)]"
          >
            <!-- Card -->
            <div class="bg-[#f7f8fc] rounded-[28px] p-8 flex flex-col md:flex-row items-start md:items-stretch gap-6 min-h-[340px] relative overflow-hidden">
              
              <!-- Text Side -->
              <div class="flex-1 flex flex-col justify-between z-10">
                <div>
                  <h3 class="text-[18px] font-bold text-[#1a202c] mb-5 leading-snug">
                    Message From {{ director.role }}
                  </h3>
                  <p class="text-[14px] text-[#4b5563] leading-[1.8]">
                    {{ director.message }}
                  </p>
                </div>
                <div class="mt-6">
                  <p class="text-[16px] font-bold text-[#1a202c]">
                    {{ director.name }}
                  </p>
                  <p class="text-[13px] text-[#6b7280] font-medium">
                    {{ director.title }}
                  </p>
                </div>
              </div>

              <!-- Photo Side -->
              <div class="flex-shrink-0 w-full md:w-[200px] flex items-end justify-center relative">
                <div class="w-full md:w-[200px] h-[220px] md:h-full bg-[#e8edf4] rounded-[20px] overflow-hidden flex items-end justify-center">
                  <img
                    :src="director.image"
                    :alt="director.name"
                    class="h-[95%] w-auto object-contain object-bottom select-none"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <!-- Pagination Dots -->
      <div class="flex items-center justify-center gap-2 mt-10">
        <button
          v-for="(_, i) in maxDots"
          :key="i"
          @click="goTo(i)"
          class="transition-all duration-300 rounded-full"
          :class="i === activeIndex
            ? 'w-8 h-2.5 bg-[#3b82f6]'
            : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'"
          :aria-label="`Go to slide ${i + 1}`"
        />
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";

interface Director {
  name: string;
  role: string;
  title: string;
  message: string;
  image: string;
}

withDefaults(
  defineProps<{
    directors?: Director[];
  }>(),
  {
    directors: () => [
      {
        name: "Prakash Pandey",
        role: "Campus Chief",
        title: "Campus Chief, Ambition Guru College",
        message: "Namaste, Future Tech Innovators! Welcome to the heart of Kathmandu and the beginning of your exciting professional career in tech, management, and leadership at Ambition Guru College. Affiliated with Rajarshi Janak University (RJU), we offer B.Sc.CSIT, BCA, BBA, and MBA programs that prepare you for the fast-paced agile industry. Here, education meets real-world experience with our unique \"learn and earn\" approach. You'll gain cutting-edge skills while working on actual projects, making you industry-ready before you even graduate. We're not just preparing you for jobs; we're shaping the next generation of visionaries. Together, let's power up Nepal's economy and beyond. Let's make magic happen!",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Dr. Rajan Sharma",
        role: "Campus Chief",
        title: "Academic Director, Ambition Guru College",
        message: "Dear Students, Education is not just about acquiring knowledge — it's about transforming your mindset and discovering your unique potential. At Ambition Guru College, we believe in nurturing well-rounded leaders who are technically sound, ethically grounded, and globally competitive. Our faculty members are industry veterans who bridge the gap between academic theory and practical implementation. I invite you to take full advantage of the resources, mentorship, and community we offer. Your journey to excellence begins here!",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Sita Karki",
        role: "Campus Chief",
        title: "Student Affairs Director, Ambition Guru College",
        message: "Welcome to a community that truly cares about your growth — academically, personally, and professionally. At Ambition Guru, we are committed to creating an inclusive, supportive environment where every student feels heard and valued. From career counseling and mental wellness support to vibrant student clubs and events, we ensure your college experience is enriching in every dimension. You are not just enrolling in a college — you are joining a family that is invested in your success from day one.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
      }
    ]
  }
);

const track = ref<HTMLElement | null>(null);
const activeIndex = ref(0);
const slideWidth = ref(0);

const maxDots = computed(() => 3);

const goTo = (index: number) => {
  activeIndex.value = Math.max(0, Math.min(index, maxDots.value - 1));
};

const updateSlideWidth = () => {
  if (!track.value) return;
  const firstSlide = track.value.children[0] as HTMLElement | undefined;
  if (firstSlide) {
    slideWidth.value = firstSlide.offsetWidth + 24; // gap-6 = 24px
  }
};

// Auto-advance every 5 seconds
let timer: ReturnType<typeof setInterval> | null = null;

const startTimer = () => {
  timer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % maxDots.value;
  }, 5000);
};

onMounted(() => {
  updateSlideWidth();
  window.addEventListener("resize", updateSlideWidth);
  startTimer();
});

onUnmounted(() => {
  window.removeEventListener("resize", updateSlideWidth);
  if (timer) clearInterval(timer);
});
</script>
