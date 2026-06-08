<template>
  <section class=" w-full">
    <div class="web-container max-w-[1376px]">
      <h2
        class="text-center text-[28px] font-semibold leading-tight text-[#2E353E] md:text-[40px]"
      >
        {{ title }}
        <span class="text-[#6B7280]">{{ ` ${highlight}` }}</span>
      </h2>

      <div class="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-2">
        <article
          v-for="(item, index) in items"
          :key="item.id || `${item.title}-${index}`"
          :class="[
            'rounded-[24px] border border-[#EEF2F7] bg-[#F8FAFC] p-6 md:p-8',
            cardClass,
          ]"
        >
          <div class="flex items-start gap-4">
            <div
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#111827]"
            >
            <img src="assets/svgs/mission.png" alt="Mission Icon"  v-if="item.icon === 'mission'"/>
            <img src="assets/svgs/vision.png" alt="Vision Icon"  v-else/>
             
            </div>

            <div class="space-y-2">
              <h3 class="text-[32px] font-semibold leading-tight text-[#292B3A]">
                {{ item.title }}
              </h3>
              <p
                v-if="item.quote"
                class="text-[18px] font-semibold leading-snug text-[#646884]"
              >
                {{ item.quote }}
              </p>
              <p class="max-w-[524px] font-normal text-[16px] leading-7 text-[#292B3A]">
                {{ item.description }}
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface MissionVisionItem {
  id?: string;
  icon?: "mission" | "vision";
  title: string;
  quote?: string;
  description: string;
}

withDefaults(
  defineProps<{
    title?: string;
    highlight?: string;
    items?: MissionVisionItem[];
    cardClass?: string;
  }>(),
  {
    title: "Visionary Goals,",
    highlight: "Impactful Mission",
    items: () => [],
    cardClass: "",
  }
);
</script>
