<template>
  <div :class="computedWrapperClass">
    <component
      :is="tag"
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
    </component>

    <p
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
    </p>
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
    highlightSuffix?: string;
    description?: string;
    description2?: string;

    size?: "sm" | "m" | "lg";
    layout?: "center" | "left";

    wrapperClass?: string;
    titleClass?: string;
    titleColor?: string;
    highlightClass?: string;
    descriptionClass?: string;
    descriptionColor?: string;
    descriptionFontWeight?: string;

    fontWeight?: string;
    fontFamily?: string;
    lineHeight?: string;
    descriptionLineHeight?: string;
  }>(),
  {
    tag: "h1",
    size: "sm",
    layout: "left",
    wrapperClass: "",

    titleClass: "",
    titleColor: "text-[#2E353E]",
    highlightClass: "text-[#E77619]",
    descriptionClass: "text-base mb-4",
    descriptionColor: "text-[#73849B] |",
    descriptionFontWeight: "font-normal",
    fontWeight: "font-semibold",
    descriptionLineHeight: "leading-relaxed",
  }
);

const sizeClass = computed(() =>
  props.size === "lg" ? "D3-M" : props.size === "m" ? "H2" : "H3"
);

const computedWrapperClass = computed(
  () =>
    props.wrapperClass ||
    (props.layout === "center"
      ? "H2 w-full text-center flex flex-col gap-6 | "
      : "H2 w-full text-center lg:text-left flex flex-col gap-6 | ")
);
</script>
