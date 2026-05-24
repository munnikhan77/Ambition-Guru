<template>
  <section class="bg-white pb-[20px] w-full overflow-hidden">
    <div class="web-container max-w-[1376px]">

      <!-- Section Heading -->
      <h2 class="text-center text-3xl md:text-[38px] text-[#1c2230] mb-16 font-medium">
        Our <strong class="font-bold text-[#5c6a7c]">Board Directors</strong>
      </h2>

      <!-- Carousel Viewport -->
      <div class="relative overflow-hidden w-full py-4">
        <div
          ref="track"
          class="flex gap-6 transition-transform duration-500 ease-in-out items-stretch carousel-track"
          :style="{ transform: `translateX(-${translateOffset}px)` }"
        >
          <div
            v-for="(director, index) in directors"
            :key="index"
            class="flex-shrink-0 transition-all duration-500 ease-in-out"
            :class="activeIndex === index
              ? 'w-full md:w-[750px] lg:w-[860px]'
              : 'w-full md:w-[280px]'"
          >
            <!-- ACTIVE CARD VIEW -->
            <div
              v-if="activeIndex === index"
              class="flex flex-col md:flex-row items-stretch w-full h-full"
            >
              <!-- Left Text Bubble -->
              <div class="flex-1 bg-[#f4f6fa] rounded-[36px] rounded-tr-[100px] md:rounded-tr-[180px] rounded-bl-[36px] rounded-br-[36px] md:rounded-br-[0px] p-8 md:p-12 pr-8 md:pr-[150px] flex flex-col justify-between relative z-10 border border-white/80 min-h-[380px] h-full shadow-[0_4px_25px_rgba(0,0,0,0.01)]">
                <div>
                  <h3 class="text-[20px] font-bold text-[#1c2230] mb-5 leading-snug">
                    Message From {{ director.role }}
                  </h3>
                  <p class="text-[14.5px] text-[#5c6a7c] leading-[1.8] mb-6 font-medium P3">
                    {{ director.message }}
                  </p>
                </div>
                
                <div class="mt-auto">
                  <p class="text-[17px] font-bold text-[#1c2230] mb-0.5">
                    {{ director.name }}
                  </p>
                  <p class="text-[13px] text-[#8a9eb5] font-semibold tracking-wide">
                    {{ director.title }}
                  </p>
                </div>
              </div>

              <!-- Right Overlapping Image Card -->
              <div class="w-[260px] h-[320px] md:w-[320px] md:h-[380px] rounded-[36px] bg-[#e9edf5] overflow-hidden flex items-end justify-center ml-0 md:ml-[-115px] mt-[-30px] md:mt-0 z-20 self-center relative shadow-[0_15px_40px_rgba(0,0,0,0.03)] border border-white/80 transition-all duration-300">
                <img
                  :src="director.image"
                  :alt="director.name"
                  class="h-[95%] w-auto object-contain object-bottom select-none transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>

            <!-- INACTIVE CARD VIEW (Click to navigate) -->
            <div
              v-else
              @click="goTo(index)"
              class="w-full h-full bg-[#f4f6fa]/70 hover:bg-[#f4f6fa] rounded-[36px] p-8 flex flex-col justify-between items-start transition-all duration-300 cursor-pointer border border-transparent hover:border-gray-200/40 min-h-[380px] group shadow-[0_4px_25px_rgba(0,0,0,0.01)]"
            >
              <div class="w-full">
                <h3 class="text-[18px] font-bold text-[#1c2230] mb-4 leading-snug group-hover:text-[#0088ff] transition-colors duration-300">
                  Message From <br/>{{ director.role }}
                </h3>
                <div class="w-8 h-8 rounded-full bg-[#eef2f6] flex items-center justify-center text-gray-500 mt-6 group-hover:bg-[#0088ff]/10 group-hover:text-[#0088ff] transition-all duration-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
              
              <!-- <div class="mt-auto pt-6 border-t border-gray-200/40 w-full">
                <p class="text-[15.5px] font-bold text-[#1c2230] mb-0.5">
                  {{ director.name }}
                </p>
                <p class="text-[12px] text-[#8a9eb5] font-semibold truncate">
                  {{ director.title.split(',')[0] }}
                </p>
              </div> -->
            </div>
          </div>
        </div>
      </div>

      <!-- Pagination Indicators Capsule -->
      <div class="flex justify-center mt-12">
        <div class="inline-flex items-center gap-2.5 bg-[#f4f6fa] rounded-full px-5 py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.01)]">
          <button
            v-for="(_, i) in directors"
            :key="i"
            @click="goTo(i)"
            class="transition-all duration-300 rounded-full outline-none"
            :class="i === activeIndex
              ? 'w-5 h-1.5 bg-[#0088ff]'
              : 'w-1.5 h-1.5 bg-[#d1d5db] hover:bg-gray-400'"
            :aria-label="`Go to slide ${i + 1}`"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from "vue";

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
        image: "/chiefImage.png"
      },
      {
        name: "Dr. Rajan Sharma",
        role: "Academic Director",
        title: "Academic Director, Ambition Guru College",
        message: "Dear Students, Education is not just about acquiring knowledge — it's about transforming your mindset and discovering your unique potential. At Ambition Guru College, we believe in nurturing well-rounded leaders who are technically sound, ethically grounded, and globally competitive. Our faculty members are industry veterans who bridge the gap between academic theory and practical implementation. I invite you to take full advantage of the resources, mentorship, and community we offer. Your journey to excellence begins here!",
        image: "/chiefImage.png"
      },
      {
        name: "Sita Karki",
        role: "Student Affairs Director",
        title: "Student Affairs Director, Ambition Guru College",
        message: "Welcome to a community that truly cares about your growth — academically, personally, and professionally. At Ambition Guru, we are committed to creating an inclusive, supportive environment where every student feels heard and valued. From career counseling and mental wellness support to vibrant student clubs and events, we ensure your college experience is enriching in every dimension. You are not just enrolling in a college — you are joining a family that is invested in your success from day one.",
        image: "/chiefImage.png"
      },
      {
        name: "Ramesh Adhikari",
        role: "Managing Director",
        title: "Managing Director, Ambition Guru College",
        message: "Welcome to Ambition Guru College, where technology meets leadership. As Managing Director, my focus is to provide world-class infrastructure and industry partnerships that give you a competitive edge. Our state-of-the-art labs, incubation centers, and executive speaker series prepare you to step directly into tech leadership roles. We invest heavily in our students' entrepreneurial ventures, helping turn classroom projects into scaling startups. Let's push the boundaries of what is possible and design the future of innovation together.",
        image: "/avatar_3.png"
      }
    ]
  }
);

const track = ref<HTMLElement | null>(null);
const activeIndex = ref(0);
const translateOffset = ref(0);

const goTo = (index: number) => {
  activeIndex.value = index;
  updateTranslateOffset();
};

const updateTranslateOffset = () => {
  if (typeof window === "undefined") return;
  
  if (window.innerWidth < 768) {
    // Mobile view: cards are full viewport width
    if (track.value) {
      const cardEl = track.value.children[0] as HTMLElement | undefined;
      if (cardEl) {
        translateOffset.value = activeIndex.value * (cardEl.offsetWidth + 24); // card + gap
      }
    }
  } else {
    // Desktop/Tablet view: inactive cards are exactly 280px wide
    translateOffset.value = activeIndex.value * (280 + 24); // 280px + 24px gap
  }
};

// Watch slide index change to reposition offset instantly
watch(activeIndex, () => {
  updateTranslateOffset();
});

// Auto-advance loop every 7 seconds
let timer: ReturnType<typeof setInterval> | null = null;
const startTimer = () => {
  timer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % 4; // 4 directors total
  }, 7000);
};

const stopTimer = () => {
  if (timer) clearInterval(timer);
};

onMounted(() => {
  updateTranslateOffset();
  window.addEventListener("resize", updateTranslateOffset);
  startTimer();
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateTranslateOffset);
  stopTimer();
});
</script>
