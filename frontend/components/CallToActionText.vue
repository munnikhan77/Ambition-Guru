<template>
  <div :class="computedWrapperClass">
    <component
    :is="props.tag || 'span'"
      :class="[
        titleClass,
        sizeClass,
        fontWeight,
        fontFamily,
        lineHeight,
        titleColor,
      ]"
    >
      {{ title }}
      <span v-if="highlight" :class="[highlightClass]">
        {{ " " + highlight }}
      </span>
      <component
      :is="props.tag || 'span'"
        v-if="titleSuffix"
        :class="[
          titleClass,
          sizeClass,
          fontWeight,
          fontFamily,
          lineHeight,
          titleColor,
        ]"
      >
        {{ " " + titleSuffix }}
      </component>
      <span v-if="highlightSuffix" :class="[highlightClass]">
        {{ " " + highlightSuffix }}
      </span>
      <component
      :is="props.tag || 'span'"
        v-if="titleSuffix2"
        :class="[
          titleClass,
          sizeClass,
          fontWeight,
          fontFamily,
          lineHeight,
          titleColor,
        ]"
      >
        {{ " " + titleSuffix2 }}
      </component>
    </component>

    <div
      v-if="description"
      :class="[
        descriptionClass,
        descriptionColor,
        descriptionLineHeight,
        descriptionFontWeight,
        fontFamily,
      ]"
    >
      {{ description }}
      <br />
      <br v-if="description2" />
      {{ description2 }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    tag?: string;
    title?: string;
    highlight?: string;
    titleSuffix?: string;
    titleSuffix2?: string;
    highlightSuffix?: string;
    description?: string;
    description2?: string;

    size?: "sm" | "m" | "lg" | "lg-b";
    layout?: "center" | "left";
    highlightColor?: "Gradient" | "normal";

    wrapperClass?: string;
    titleClass?: string;
    titleColor?: string;
    descriptionClass?: string;
    descriptionColor?: string;
    descriptionFontWeight?: string;

    fontWeight?: string;
    fontFamily?: string;
    lineHeight?: string;
    descriptionLineHeight?: string;
  }>(),
  {
    size: "m",
    layout: "left",
    wrapperClass: "",
    titleColor: "text-[#2E353E]",
    highlightClass: "normal",
    descriptionClass: "mb-6 text-[#73849B] P3 | ",
    descriptionLineHeight: "leading-relaxed",
  }
);

const sizeClass = computed(() =>
  props.size === "lg-b"
    ? "D3"
    : props.size === "lg"
    ? "D3-M "
    : props.size === "m"
    ? "H2"
    : "H3"
);

const highlightClass = computed(() =>
  props.highlightColor === "Gradient"
    ? "bg-gradient-to-r from-[#2374E1] to-[#E234B1] bg-clip-text text-transparent inline-block D3 | "
    : "text-[#E77619]"
);

const computedWrapperClass = computed(
  () =>
    props.wrapperClass ||
    (props.layout === "center"
      ? "H2 w-full text-center flex flex-col gap-6 | "
      : "H2 w-full text-center lg:text-left flex flex-col gap-6 | ")
);
</script>
