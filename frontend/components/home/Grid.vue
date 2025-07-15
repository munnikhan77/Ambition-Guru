<template>
  <div>
    <div
      v-if="type === 'image'"
      class="w-full max-w-full h-[406px] rounded-[32px] shadow-[2px_2px_8px_0px_#00000014] flex flex-col"
    >
      <img
        :src="imageSrc"
        :alt="imageAlt"
        class="w-full h-48 object-cover rounded-t-[32px]"
      />
      <div class="p-4 flex flex-col flex-grow">
        <h3 class="text-gray-900 font-semibold mb-2 text-lg">
          {{ title }}
        </h3>
        <p class="text-gray-600 flex-grow text-sm">
          {{ description }}
        </p>
      </div>

      <div class="flex justify-end p-4">
        <UButton
          :to="buttonTo"
          :label="buttonLabel"
          image=""
          class="text-[#2374E1] text-[16px] pl-2"
        />
        <NuxtLink to="/" class="flex items-center space-x-2">
          <img src="/assets/svgs/arrowSide.svg" />
        </NuxtLink>
      </div>
    </div>

    <div
      v-if="type === 'icon'"
      class="w-[384px] h-[282px] rounded-[32px] shadow-[2px_2px_8px_0px_#00000014] flex flex-col gap-4 px-6 py-6 P1-M"
    >
      <img
        :src="imageSrc"
        alt="Post Image"
        class="w-[40px] h-[40px] object-cover rounded-[8px]"
      />
      <div class="flex flex-col flex-grow gap-4">
        <h3 class="text-gray-900 font-semibold text-lg">
          {{ title }}
        </h3>
        <p class="text-gray-600 flex-grow P3">
          {{ description }}
        </p>
      </div>
      <div class="flex justify-end">
        <UButton
          :to="buttonTo"
          :label="buttonLabel"
          class="text-[#2374E1] text-[16px]"
        />
        <NuxtLink to="/" class="flex items-center space-x-2">
          <img src="/assets/svgs/arrowSide.svg" />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { withDefaults, defineProps } from "vue";
import UiButton from "./UiButton.vue";

const props = withDefaults(
  defineProps<{
    imageSrc?: string;
    title?: string;
    description?: string;
    class?: string;

    buttonLabel?: string;
    buttonTo?: string;

    imageAlt?: string;
    imageClass?: string;

    type?: "icon" | "image";
    content?: string;
  }>(),
  {
    title: "",
    description: "",
    buttonLabel: "",
    buttonTo: "/",
    type: "icon",
    imageClass: "",
    class: "",
  }
);

// const type = computed(() =>
//   props.type === "icon"
//     ? "w-[307px] h-[128px] rounded-[32px]"
//     : "w-[384px] h-[216px] bg-red-100 h-[406px] rounded-[32px] border border-[#DEEAFB] shadow-[2px_2px_8px_0px_#00000014] flex flex-col"
// );
</script>
