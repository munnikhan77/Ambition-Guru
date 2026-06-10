<template>
  <section class="py-16 md:pt-28 overflow-hidden w-full">
    <div class="w-full max-w-[1206px] mx-auto px-4 sm:px-8 lg:px-16 relative">
      <p
        class="text-center text-3xl md:text-[42px] text-[#292B3A] mb-16 md:mb-24 font-light"
      >
        {{ title }} <strong class="font-bold">{{ highlight }}</strong>
      </p>

      <svg width="0" height="0" class="absolute hidden">
        <defs></defs>
      </svg>

      <!-- MOBILE -->
      <div class="md:hidden flex flex-col gap-12">
        <div v-for="(step, i) in steps" :key="'mob-' + i" class="flex flex-col">
          <img
            :src="step.featuredImage"
            class="w-full aspect-[4/3] object-cover rounded-[20px] shadow-lg grayscale opacity-25 transition-all duration-500 hover:grayscale-0 hover:opacity-100"
          />
          <div
            class="bg-white rounded-[20px] shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-6 relative mt-[-40px] z-10 mx-4"
          >
            <div
              class="absolute -top-5 right-6 w-10 h-10 bg-[#1a1f3c] rounded-full flex items-center justify-center shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="white"
              >
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
                <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
              </svg>
            </div>
            <h3 class="text-[18px] font-bold text-[#111827] mb-3">
              {{ step.title }}
            </h3>
            <p class="text-[14px] text-gray-500 leading-[1.7]">
              {{ step.description }}
            </p>
          </div>
        </div>
      </div>

      <!-- DESKTOP GRID -->
      <div class="hidden md:grid grid-cols-4 gap-8 lg:gap-[23px] relative">
        <!-- COLUMN 1 -->
        <div class="flex flex-col gap-8 lg:gap-[20px]">
          <template v-for="(item, i) in col1Items" :key="'c1-' + i">
            <div class="relative" :data-img-idx="col1Offset + i">
              <div
                v-if="imageStates[col1Offset + i] === 'skeleton'"
                class="absolute inset-0 z-20 bg-[#efefef] rounded-[16px]"
              />
              <img
                :src="item.src"
                class="w-full object-cover rounded-[16px] transition-all duration-500 hover:grayscale-0 hover:opacity-100"
                :class="[
                  item.aspect,
                  item.type === 'bg'
                    ? 'grayscale opacity-25 shadow-sm'
                    : 'grayscale opacity-25 shadow-[0_12px_40px_rgba(0,0,0,0.15)] relative z-10',
                  i === 0 ? 'pl-[50px] border-none' : '',
                  imageStates[col1Offset + i] === 'hidden' ? 'opacity-0' : '',
                ]"
              />
            </div>
          </template>
        </div>

        <!-- COLUMN 2 -->
        <div class="flex flex-col gap-8 lg:gap-12">
          <template v-for="(item, i) in col2Items" :key="'c2-' + i">
            <div class="relative" :data-img-idx="col2Offset + i">
              <div
                v-if="imageStates[col2Offset + i] === 'skeleton'"
                class="absolute inset-0 z-20 bg-[#efefef] rounded-[24px]"
              />
              <img
                :src="item.src"
                class="w-full object-cover rounded-[24px] grayscale opacity-25 shadow-sm transition-all duration-500 hover:grayscale-0 hover:opacity-100"
                :class="[
                  item.aspect,
                  imageStates[col2Offset + i] === 'hidden' ? 'opacity-0' : '',
                ]"
              />
            </div>
          </template>
        </div>

        <!-- COLUMN 3 -->
        <div class="flex flex-col gap-8 lg:gap-12">
          <template v-for="(item, i) in col3Items" :key="'c3-' + i">
            <div
              class="relative"
              :class="i === 0 ? 'mt-[50px]' : ''"
              :data-img-idx="col3Offset + i"
            >
              <div
                v-if="imageStates[col3Offset + i] === 'skeleton'"
                class="absolute inset-0 z-20 bg-[#efefef] rounded-[23px]"
              />
              <img
                :src="item.src"
                class="w-full object-cover rounded-[23px] transition-all duration-500 hover:grayscale-0 hover:opacity-100"
                :class="[
                  item.aspect,
                  item.type === 'bg'
                    ? 'grayscale opacity-25 shadow-sm'
                    : 'grayscale opacity-25 shadow-[0_12px_40px_rgba(0,0,0,0.15)] relative z-10',
                  imageStates[col3Offset + i] === 'hidden' ? 'opacity-0' : '',
                ]"
              />
            </div>
          </template>
        </div>

        <!-- COLUMN 4 -->
        <div class="flex flex-col gap-8 lg:gap-12">
          <template v-for="(item, i) in col4Items" :key="'c4-' + i">
            <div class="relative" :data-img-idx="col4Offset + i">
              <div
                v-if="imageStates[col4Offset + i] === 'skeleton'"
                class="absolute inset-0 z-20 bg-[#efefef] rounded-[23px]"
              />
              <img
                :src="item.src"
                class="w-full object-cover rounded-[23px] grayscale opacity-25 shadow-sm transition-all duration-500 hover:grayscale-0 hover:opacity-100"
                :class="[
                  item.aspect,
                  imageStates[col4Offset + i] === 'hidden' ? 'opacity-0' : '',
                ]"
              />
            </div>
          </template>
        </div>

        <!-- FLOATING CARDS (unchanged) -->
        <template v-for="(step, i) in steps" :key="'card-' + i">
          <div
            class="absolute z-30"
            :style="{
              top: cardPositions[i]?.top,
              left: cardPositions[i]?.left,
              width: '32%',
            }"
          >
            <div
              class="absolute inset-x-0 bottom-0 top-4 bg-[#e5e7eb] rounded-[36px] translate-y-[12px] -z-10"
            ></div>
            <div
              class="relative bg-white p-8 lg:p-[24px] rounded-b-[36px] rounded-tr-[16px] shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col w-full h-full"
            >
              <div
                class="absolute -top-6 -right-3 w-14 h-14 flex items-center justify-center z-40"
              >
                <img src="assets/img/Convocation.png" />
              </div>
              <h3
                class="text-[22px] lg:text-[24px] font-bold text-[#1f243c] mb-4"
              >
                {{ step.title }}
              </h3>
              <p class="text-[15px] text-gray-500 leading-[1.75]">
                {{ step.description }}
              </p>
            </div>
          </div>
        </template>

        <!-- CONNECTING LINES -->
        <template v-for="(step, i) in steps.slice(0, 4)" :key="'line-' + i">
          <div
            v-if="i === 0"
            class="absolute w-[60%] z-40 pointer-events-none"
            :style="{
              top: `calc(${10 + i * 20}% + 80px)`,
              height: `calc(20% - 120px)`,
              left: '25%',
            }"
          >
            <img src="assets/img/arrow1.svg" />
          </div>
          <div
            v-if="i === 1"
            class="absolute w-[35%] z-20 pointer-events-none"
            :style="{
              top: `calc(${10 + i * 20}% + 80px)`,
              height: `calc(20% - 120px)`,
              right: '10%',
            }"
          ></div>
          <div
            v-if="i === 2"
            class="absolute w-[60%] z-40 pointer-events-none"
            :style="{
              top: '49%',
              height: `calc(20% - 120px)`,
              left: '25%',
            }"
          >
            <img src="assets/img/arrow1.svg" />
          </div>
          <div
            v-if="i === 3"
            class="absolute w-[60%] z-20 pointer-events-none"
            :style="{
              top: '69%',
              height: `calc(20% - 120px)`,
              left: '45%',
            }"
          >
            <img src="assets/img/arrow2.svg" />
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed, ref, onMounted, nextTick } from "vue";

const props = defineProps<{
  title: string;
  highlight: string;
  steps: Array<{
    title: string;
    description: string;
    featuredImage: string;
    bg1?: string;
    bg2?: string;
    bg3?: string;
  }>;
}>();

const cardPositions = [
  { top: "4%", left: "19%" },
  { top: "25%", left: "22%" },
  { top: "45%", left: "46%" },
  { top: "60%", left: "19%" },
  { top: "85%", left: "46%" },
];

const col1Items = computed(() =>
  [
    { type: "bg", src: props.steps[0]?.bg1, aspect: "w-[240px] h-[361px]" },
    {
      type: "featured",
      src: props.steps[1]?.featuredImage,
      aspect: "w-[323px] h-[374px]",
    },
    { type: "bg", src: props.steps[2]?.bg1, aspect: "w-[323px] h-[310px]" },
    {
      type: "featured",
      src: props.steps[3]?.featuredImage,
      aspect: "w-[323px] h-[451px]",
    },
    { type: "bg", src: props.steps[4]?.bg1, aspect: "w-[300px] h-[479px]" },
  ].filter((i) => i.src),
);

const col2Items = computed(() =>
  [
    { type: "bg", src: props.steps[0]?.bg2, aspect: "w-[240px] h-[398px]" },
    { type: "bg", src: props.steps[1]?.bg2, aspect: "w-[301px] h-[301px]" },
    { type: "bg", src: props.steps[2]?.bg2, aspect: "w-[240px] h-[300px]" },
    { type: "bg", src: props.steps[3]?.bg2, aspect: "w-[240px] h-[300px]" },
    { type: "bg", src: props.steps[4]?.bg2, aspect: "w-[240px] h-[300px]" },
    { type: "bg", src: props.steps[4]?.bg2, aspect: "w-[240px] h-[300px]" },
  ].filter((i) => i.src),
);

const col3Items = computed(() =>
  [
    {
      type: "featured",
      src: props.steps[0]?.featuredImage,
      aspect: "w-[160px] h-[331px]",
    },
    { type: "bg", src: props.steps[0]?.bg3, aspect: "w-[240px] h-[323px]" },
    { type: "bg", src: props.steps[1]?.bg3, aspect: "w-[240px] h-[361px]" },
    {
      type: "bg",
      src: props.steps[2]?.featuredImage,
      aspect: "w-[240px] h-[361px]",
    },
    {
      type: "bg",
      src: props.steps[3]?.bg3,
      aspect: "aspect-[240px] h-[361px]",
    },
  ].filter((i) => i.src),
);

const col4Items = computed(() =>
  [
    { type: "bg", src: props.steps[0]?.bg3, aspect: "aspect-[4/5]" },
    {
      type: "featured",
      src: props.steps[0]?.featuredImage,
      aspect: "aspect-[4/5]",
    },
    { type: "bg", src: props.steps[1]?.bg3, aspect: "aspect-[16/9]" },
    {
      type: "featured",
      src: props.steps[2]?.featuredImage,
      aspect: "aspect-[4/5]",
    },
    { type: "bg", src: props.steps[3]?.bg3, aspect: "aspect-[16/9]" },
    {
      type: "featured",
      src: props.steps[4]?.featuredImage,
      aspect: "aspect-[4/5]",
    },
  ].filter((i) => i.src),
);

const col1Offset = computed(() => 0);
const col2Offset = computed(() => col1Items.value.length);
const col3Offset = computed(
  () => col1Items.value.length + col2Items.value.length,
);
const col4Offset = computed(
  () =>
    col1Items.value.length + col2Items.value.length + col3Items.value.length,
);
const totalImages = computed(
  () =>
    col1Items.value.length +
    col2Items.value.length +
    col3Items.value.length +
    col4Items.value.length,
);

// 'hidden' | 'skeleton' | 'revealed'
const imageStates = ref<Record<number, string>>({});
const skeletonTimers = ref<Record<number, ReturnType<typeof setTimeout>>>({});
// track images that have already revealed once so we never skeleton them again
const revealedOnce = ref<Record<number, boolean>>({});

onMounted(async () => {
  const states: Record<number, string> = {};
  for (let i = 0; i < totalImages.value; i++) states[i] = "hidden";
  imageStates.value = states;

  await nextTick();

  const wrappers = document.querySelectorAll<HTMLElement>("[data-img-idx]");

  wrappers.forEach((el) => {
    const idx = Number(el.dataset.imgIdx);

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting) {
          // already revealed before → just show it, no skeleton
          if (revealedOnce.value[idx]) {
            imageStates.value[idx] = "revealed";
            return;
          }

          // first time entering viewport → show skeleton then reveal
          imageStates.value[idx] = "skeleton";

          skeletonTimers.value[idx] = setTimeout(() => {
            imageStates.value[idx] = "revealed";
            revealedOnce.value[idx] = true;
          }, 800);
        } else if (!revealedOnce.value[idx]) {
          // left viewport before revealing → cancel timer and reset to hidden
          clearTimeout(skeletonTimers.value[idx]);
          imageStates.value[idx] = "hidden";
        }
        // if already revealed, leaving the viewport does nothing
      },
      { threshold: 0.1 },
    );

    obs.observe(el);
  });
});

const loaded = ref(false);

onMounted(() => {
  setTimeout(() => {
    loaded.value = true;
  }, 500);
});
</script>