<template>
  <section class="py-16 md:py-24 w-full">
    <div class="w-full max-w-[1376px] mx-auto px-4 sm:px-8 lg:px-16">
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
              <svg
                v-if="item.icon === 'mission'"
                class="h-8 w-8"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z"
                  stroke="currentColor"
                  stroke-width="2"
                />
                <path
                  d="M16 16L22.5 9.5"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
                <path
                  d="M22.5 9.5L21.2 14.1L17 13"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <circle cx="16" cy="16" r="3" stroke="currentColor" stroke-width="2" />
              </svg>

              <svg
                v-else
                class="h-8 w-8"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M10 22.5H22"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
                <path
                  d="M12 26H20"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
                <path
                  d="M16 4V6.5"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
                <path
                  d="M7.5 8.5L9.2 10.2"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
                <path
                  d="M24.5 8.5L22.8 10.2"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
                <path
                  d="M11 22.5V19C8.96243 17.6247 7.69207 15.3257 7.59267 12.8699C7.49328 10.4142 8.57901 8.01877 10.4992 6.48265C12.4195 4.94653 15.0112 4.42258 17.3774 5.07702C19.7437 5.73147 21.6765 7.48585 22.5591 9.77754C23.4417 12.0692 23.168 14.642 21.8227 16.7011C20.9771 17.9951 20.5 18.6066 20.5 19.5V22.5"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>

            <div class="space-y-2">
              <h3 class="text-[24px] font-semibold leading-tight text-[#2E353E]">
                {{ item.title }}
              </h3>
              <p
                v-if="item.quote"
                class="text-[18px] font-semibold leading-snug text-[#667085]"
              >
                {{ item.quote }}
              </p>
              <p class="max-w-[470px] text-[16px] leading-7 text-[#475467]">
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
