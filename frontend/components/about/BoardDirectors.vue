<template>
  <section class="bg-white pb-[20px] w-full overflow-hidden">
    <!-- Section Heading (Constrained) -->
    <div class="max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16 mb-12 md:mb-16">
      <h2 class="text-center text-3xl md:text-[42px] text-[#292B3A] font-normal">
        Our <strong class="font-bold text-[#5c6a7c]">Board Directors</strong>
      </h2>
    </div>

    <!-- Carousel Viewport (Full Bleed) -->
    <div class="w-full relative px-4 sm:px-8 lg:px-16 max-w-[1920px] mx-auto">
      <div class="relative overflow-hidden w-full py-4">
        <div
          ref="track"
          class="flex gap-6 items-stretch carousel-track"
          :class="isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''"
          :style="{ transform: `translateX(-${translateOffset}px)` }"
          @transitionend="handleTransitionEnd"
        >
          <div
            v-for="(director, index) in displayDirectors" 
            :key="index"
            v-show="index < activeIndex + directors.length"
            class="flex-shrink-0 relative"
            :class="[
              isTransitioning ? 'transition-all duration-500 ease-in-out' : '',
              activeIndex === index ? 'w-full md:w-[750px] lg:w-[860px] z-20' : 'w-full md:w-[280px] z-10'
            ]"
          >
            <!-- ACTIVE CARD VIEW -->
            <div
              v-if="activeIndex === index"
              class="flex flex-col md:flex-row items-stretch w-[calc(100vw-2rem)] md:w-[750px] lg:w-[860px] h-full max-w-none"
            >
              <!-- Left Text Bubble -->
              <div class="flex-1 bg-[#f4f6fa] rounded-[36px] rounded-tr-[100px] md:rounded-tr-[180px] rounded-bl-[36px] rounded-br-[36px] md:rounded-br-[0px] p-8 md:p-12 pr-8 md:pr-[150px] flex flex-col justify-between relative z-10 border border-white/80 min-h-[380px] h-full shadow-[0_4px_25px_rgba(0,0,0,0.01)]">
                <div>
                  <h3 class="text-[24px] font-bold text-[#292B3A] mb-5 leading-snug">
                    Message From {{ director.role }}
                  </h3>
                  <p class="text-[14.5px] text-[#646884] leading-[1.8] mb-6 font-normal">
                    {{ director.message }}
                  </p>
                </div>
                
                <div class="mt-auto">
                  <p class="text-[24px] font-bold text-[#292B3A] mb-0.5">
                    {{ director.name }}
                  </p>
                  <p class="text-[16px] text-[#292B3A] font-semibold tracking-wide">
                    {{ director.title }}
                  </p>
                </div>
              </div>

              <!-- Right Overlapping Image Card -->
              <div class="w-[260px] h-[320px] md:w-[320px] md:h-[380px] shrink-0 rounded-[36px] bg-[#e9edf5] overflow-hidden flex items-end justify-center ml-0 md:ml-[-115px] mt-[-30px] md:mt-0 z-20 self-center relative shadow-[0_15px_40px_rgba(0,0,0,0.03)] border border-white/80 transition-all duration-300">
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
              class="w-full md:w-[280px] max-w-none h-full bg-[#f4f6fa]/70 hover:bg-[#f4f6fa] rounded-[36px] p-8 flex flex-col justify-between items-start transition-all duration-300 cursor-pointer border border-transparent hover:border-gray-200/40 min-h-[380px] group shadow-[0_4px_25px_rgba(0,0,0,0.01)] relative overflow-hidden"
            >
              <!-- Top Title -->
              <div class="w-full relative z-10">
                <h3 class="text-[22px] xl:text-[24px] font-bold text-[#292B3A] mb-2 leading-snug group-hover:text-[#0088ff] transition-colors duration-300">
                  Message From <br/>{{ director.role }}
                </h3>
              </div>
              
              <!-- Center Image (Fills the blank space) -->
              <div class="flex-1 w-full flex items-center justify-center py-2 relative z-0">
                <div class="w-[140px] h-[140px] xl:w-[160px] xl:h-[160px] rounded-full overflow-hidden shrink-0 shadow-[0_8px_25px_rgba(0,0,0,0.06)] border-[4px] border-white flex items-center justify-center transition-transform duration-500 group-hover:scale-105 bg-[#e9edf5]">
                  <img :src="director.image" :alt="director.name" class="w-full h-full object-cover object-top" />
                </div>
              </div>
              
              <!-- Bottom Thumbnail & Arrow -->
              <div class="mt-auto pt-5 border-t border-gray-200/50 w-full flex items-center justify-between opacity-90 group-hover:opacity-100 transition-opacity relative z-10">
                <!-- Mini Bubble Image & Text -->
                <div class="flex items-center gap-3 overflow-hidden">
                
                  <div class="overflow-hidden">
                    <p class="text-[14px] font-bold text-[#1c2230] truncate">{{ director.name }}</p>
                    <p class="text-[11px] text-[#8a9eb5] font-semibold truncate">{{ director.title.split(',')[0] }}</p>
                  </div>
                </div>
                
               
              </div>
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
            :class="(activeIndex % directors.length) === i
              ? 'w-5 h-1.5 bg-[#292B3A]'
              : 'w-1.5 h-1.5 bg-[#d1d5db] hover:bg-gray-400'"
            :aria-label="`Go to slide ${i + 1}`"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount, computed } from "vue";

interface Director {
  name: string;
  role: string;
  title: string;
  message: string;
  image: string;
}

const props = withDefaults(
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
        name: "Arman Ali",
        role: "Executive Director",
        title: "Executive Director, Ambition Guru College",
        message: "Namaste, Welcome to Ambition Guru College. We are committed to bridging the gap between theoretical knowledge and real-world tech skills. Our B.Sc.CSIT, BCA, BBA and MBA programs, affiliated with Rajarshi Janak University, are designed with a \"learn and earn\" approach. We place our students in hands-on with cutting-edge technology, gaining practical experience alongside their studies. At Ambition Guru, we're passionate about fostering innovation and leadership. Our goal is simple: to prepare you to thrive and lead the digital economy and beyond.",
        image: "/ArmanAli.p0CI7W5h.png"
      },
      {
        name: "Kshitiz Rimal",
        role: "Mentorship Director",
        title: "Mentorship Director, Ambition Guru College",
        message: "Dear Students, As the Mentorship Director at Ambition Guru College, I've witnessed firsthand how practical experience drives successful tech careers. My journey started as a 17-year-old web developer. I've come to understand that hands-on learning is invaluable. While academics lay the groundwork, real-world application drives true growth. At Ambition Guru College, we merge rigorous academics with practical industry experience. From day one, you'll engage in hands-on opportunities, including AI Projects, in collaboration with leading companies. My own journey in AI, from self-taught beginnings to founding my company, demonstrates what's achievable with dedication and practical skills. We are here to help you reach the same heights. If you're passionate about technology and want to be industry-ready upon graduation, join us. At Ambition Guru College, we turn your ambition into expertise.",
        image: "/Kshitiz.BwmkLmmy.png"
      },

    ]
  }
);

// Triplicate the array so there are always cards visible on the right to fill the screen
const displayDirectors = computed(() => {
  return [...props.directors, ...props.directors, ...props.directors, ...props.directors];
});

const track = ref<HTMLElement | null>(null);
const activeIndex = ref(0);
const translateOffset = ref(0);
const isTransitioning = ref(true);

const goTo = (index: number) => {
  isTransitioning.value = true;
  activeIndex.value = index;
  updateTranslateOffset();
  resetTimer();
};

const updateTranslateOffset = () => {
  if (typeof window === "undefined") return;
  
  if (window.innerWidth < 768) {
    if (track.value) {
      const cardEl = track.value.children[0] as HTMLElement | undefined;
      if (cardEl) {
        translateOffset.value = activeIndex.value * (cardEl.offsetWidth + 24);
      }
    }
  } else {
    translateOffset.value = activeIndex.value * (280 + 24);
  }
};

watch(activeIndex, () => {
  updateTranslateOffset();
});

// Snap back seamlessly to create infinite loop
const handleTransitionEnd = () => {
  const len = props.directors.length;
  // If we've reached into the second set of cards
  if (activeIndex.value >= len) {
    isTransitioning.value = false;
    activeIndex.value = activeIndex.value % len;
    updateTranslateOffset();
    
    // Re-enable transition after DOM updates
    setTimeout(() => {
      isTransitioning.value = true;
    }, 50);
  }
};

let timer: ReturnType<typeof setInterval> | null = null;
const startTimer = () => {
  timer = setInterval(() => {
    isTransitioning.value = true;
    activeIndex.value++;
  }, 7000);
};

const resetTimer = () => {
  if (timer) clearInterval(timer);
  startTimer();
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
