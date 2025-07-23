<template>
  <div>
    <div v-if="type === 'image'" :class="[shadowClass, imageClass]">
      <NuxtLink
        to="/"
        class="grid grid-cols-1 grid-rows-3 sm:grid-cols-2 lg:grid-cols-3 items-center w-[967px] h-[432px]"
      >
        <img
          :src="imageSrc"
          :alt="imageAlt"
          class="w-full h-48 object-cover rounded-t-[32px]"
        />
        <div>
          <h3 :class="[titleClass]">
            {{ title }}
          </h3>
          <p v-if="description" class="text-[#73849B] flex-grow P3 mt-4">
            {{ description }}
            <br />
            <br v-if="description2" />
            {{ description2 }}
          </p>
        </div>
      </NuxtLink>

      <div v-if="button" class="flex justify-end p-4">
        <UButton
          :to="buttonTo"
          :label="buttonLabel"
          class="text-[#2374E1] text-[16px] pl-2"
        />
        <NuxtLink to="/" class="flex items-center space-x-2">
          <img src="/assets/svgs/arrowSide.svg" />
        </NuxtLink>
      </div>
    </div>

    <div
      v-if="type === 'icon'"
      :class="[iconshadowClass, iconClass]"
      :style="borderColor ? { border: `1.5px solid ${borderColor}` } : {}"
    >
      <img :src="imageSrc" :alt="imageAlt" :class="[picClass]" />
      <div class="flex flex-col flex-grow">
        <div :class="[titleClass]">{{ title }}</div>
        <p v-if="description" :class="[descriptionClass]">
          {{ description }}
        </p>
        <p v-if="description2" :class="[description2Class]">
          {{ description2 }}
        </p>
      </div>

      <div v-if="button" class="flex justify-end mt-4">
        <UButton
          :to="buttonTo"
          :label="buttonLabel"
          class="text-[#2374E1] text-[16px] pl-2"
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

const props = withDefaults(
  defineProps<{
    imageSrc?: string;
    title?: string;
    description?: string;
    description2?: string;
    class?: string;

    titleClass?: string;
    descriptionClass?: string;
    description2Class?: string;

    iconClass?: string;
    iconshadowClass?: string;

    imageAlt?: string;
    imageClass?: string;

    picClass?: string;

    border?: string;
    shadow?: "yes" | "no";

    buttonLabel?: string;
    buttonTo?: string;

    type?: "icon" | "image";
    button?: string;
    borderColor?: string;

    content?: string;
  }>(),
  {
    class: "",
    description: "",
    buttonLabel: "",
    buttonTo: "/",
    type: "icon",
    titleClass: "text-[#2E353E]  P3-M !font-semibold |",
    descriptionClass: "text-[#73849B] flex-grow P3  mt-4 |",
    description2Class: "text-[#2374E1] flex-grow P3-M |",
    imageClass:
      "w-full max-w-full h-[406px] rounded-[32px] flex flex-col px-8 py-6 |",
    iconClass: "rounded-[32px] flex flex-col px-8 py-6 font-medium gap-4 |",
    picClass: "w-[40px] h-[40px] object-cover rounded-[8px] |",
    borderColor: "",
    iconshadowClass: "",
  }
);

const shadowClass = computed(() =>
  props.shadow === "yes" ? "shadow-[2px_2px_10px_0px_#00000014]" : ""
);

// box-shadow: 2px 2px 10px 0px #F9CBA81A;
// box-shadow: 2px 2px 10px 0px #FBA6EB14;
// box-shadow: 2px 2px 10px 0px #B7D4FD1F;
// box-shadow: 2px 2px 8px 0px #00000014;

// const type = computed(() =>
//   props.type === "icon"
//     ? "w-[384px] h-[282px] rounded-[32px] shadow-[2px_2px_8px_0px_#00000014] flex flex-col gap-4 px-8 py-6"
//     : "w-full max-w-full h-[406px] rounded-[32px] shadow-[2px_2px_8px_0px_#00000014] flex flex-col"
// );
</script>
