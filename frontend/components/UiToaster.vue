<!-- UiToaster.vue -->
<template>
  <div>
    <div
      v-for="(toast, index) in toasts"
      :key="toast.id"
      :class="['toast-container', getPositionClass(toast.position)]"
      :style="getToastStyle(index, toast.position)"
      @mouseenter="pauseTimer(index)"
      @mouseleave="resumeTimer(index)"
    >
      <div class="relative">
        <transition name="toast-animation" appear>
          <div
            v-if="toast"
            :class="[
              'toast-content',
              'p-4 rounded-lg flex items-center space-x-4 relative',
              getTextStyleClass(toast.type),
              !toast.type && 'bg-footer text-footer',
            ]"
          >
            <div class="flex items-center justify-center gap-2 flex-wrap">
              <!-- <div v-if="getToastIcon(toast.type)"> -->
              <HugeiconsIcon
                :icon-name="CheckmarkCircle02Icon "
                type="standard"
                variant="solid"
                :size="24"
                color="#FFFFFF"
                class="cursor-pointer"
              />
              <!-- </div> -->

              <p v-html="sanitizeHtml(toast.message)" />
              <p
                class="border-b-2 font-semibold border-b-success cursor-pointer"
                @click="handleRedirect(toast?.link)"
              >
                {{ toast?.linkText }}
              </p>

              <div>
                <HugeiconsIcon
                  :icon-name="Cancel01Icon"
                  variant="stroke"
                  type="standard"
                  :size="20"
                  color=""
                  class="cursor-pointer"
                  @click="closeToast(index)"
                />
              </div>
            </div>
          </div>
        </transition>
        <span
          v-if="toast.count && toast.count > 1"
          :key="toast.count"
          class="toast-count-badge absolute -top-1 -right-1 bg-red-600 text-white S2-M rounded px-[6px] py-[2px] z-[2147483647]"
          aria-hidden="true"
        >
          {{ toast.count }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import {
    // AlertCircleIcon,
    Cancel01Icon,
    // CancelCircleIcon,
    CheckmarkCircle02Icon,
    HugeiconsIcon,
  } from "@hugeicons-pro/core-stroke-rounded";
  import { useCustomToast } from "~/composables/useCustomToast";

  import DOMPurify from "dompurify";
import { useRouter } from "vue-router";
  // import DynamicHugeIcon from "./DynamicHugeIcon.vue";

  const { toasts, pauseTimer, resumeTimer, closeToast } = useCustomToast();
  const router = useRouter();

  const sanitizeHtml = (html: string) => {
    return DOMPurify.sanitize(html, {
      ALLOWED_TAGS: ["b", "i", "em", "strong", "p", "br"],
    });
  };

  const getTextStyleClass = (type: string | number) => {
    const textClasses = {
      default: "P3 bg-gray-100 text-gray-700 border border-gray-200",
      success: "P3 bg-[#F2FAF4] text-[#00A12D] border border-[#00A12D]",
      error: "P3 bg-[#D92D20] text-white border border-[#F4C0BC]",
      info: "P3 bg-blue-50 text-blue-500 border border-blue-100",
      warn: "P3 bg-[#FEF8F3] text-[#F79009] border border-[#FBEADD]",
    };

    //       success: 'P3 bg-success-50 text-success-500 border border-success-100',
    //   error: 'P3 bg-error text-base-white border border-error-100',
    //   info: 'P3 bg-primary-50 text-primary-500 border border-primary-100',
    //   warn: 'P3 bg-tertiary-50 text-tertiary-500 border border-tertiary-100',
    // }
    return textClasses[type as keyof typeof textClasses] || textClasses.default;
  };

  const getPositionClass = (position: string | number) => {
    const positionClasses = {
      "top-left": "fixed top-4 left-4",
      "top-center": "fixed top-4 left-1/2 transform -translate-x-1/2",
      "top-right": "fixed top-4 right-4",
      "bottom-left": "fixed bottom-4 left-4",
      "bottom-center": "fixed bottom-4 left-1/2 transform -translate-x-1/2",
      "bottom-right": "fixed bottom-4 right-4",
    };
    return positionClasses[position as keyof typeof positionClasses] || positionClasses["top-right"];
  };

  // const getToastIcon = (type) => {
  //   const icons = {
  //     success: CheckmarkCircle02Icon,
  //     error: CancelCircleIcon,
  //     info: InformationCircleIcon,
  //     warn: AlertCircleIcon,
  //   };
  //   return icons[type] || null;
  // };

  const getToastStyle = (index: number, position: string) => {
    const gap = 12;
    const toastHeight = 60;
    const step = gap + toastHeight;

    const list = toasts.value;
    const len = list.length;

    if (typeof position === "string" && position.startsWith("top")) {
      const offset = index * step;
      return { marginTop: `${offset}px` };
    } else {
      const reverseIndex = len - 1 - index;
      const offset = reverseIndex * step;
      return { marginBottom: `${offset}px` };
    }
  };

  const handleRedirect = (link: string) => {
    if (link) router.push(link);
  };
</script>

<style scoped>
  .toast-container {
    z-index: 2147483646;
    pointer-events: auto;
  }

  .toast-content {
    display: flex;
    align-items: flex-start;
    animation: bounce 0.6s ease-out;
    max-width: 33.333vw;
    max-height: 96vh;
    overflow-y: auto;
    word-break: break-all;
  }

  @media screen and (max-width: 767px) {
    .toast-content {
      max-width: 70vw;
    }
  }

  .toast-animation-enter-active,
  .toast-animation-leave-active {
    transition: opacity 0.5s ease,
      transform 0.6s cubic-bezier(0.68, -1.55, 0.27, 1.55);
  }

  .toast-animation-enter-from {
    opacity: 0;
    transform: translateY(-80px);
  }

  .toast-animation-enter-to {
    opacity: 1;
    transform: translateY(0);
  }

  .toast-animation-leave-from {
    opacity: 1;
    transform: translateY(0);
  }

  .toast-animation-leave-to {
    opacity: 0;
    transform: translateY(40px);
  }

  @keyframes bounce {
    0% {
      transform: translateY(0);
    }
    20% {
      transform: translateY(-15px);
    }
    40% {
      transform: translateY(8px);
    }
    60% {
      transform: translateY(-4px);
    }
    80% {
      transform: translateY(2px);
    }
    100% {
      transform: translateY(0);
    }
  }

  .toast-content p {
    margin: 0;
    color: inherit;
  }

  .toast-content button {
    background: transparent;
    border: none;
    color: inherit;
    cursor: pointer;
  }

  button {
    background: transparent;
    border: none;
    color: inherit;
    cursor: pointer;
  }

  .toast-count-badge {
    animation: shake-buff 0.3s ease-in-out;
  }

  @keyframes shake-buff {
    0% {
      transform: translateX(0);
    }
    20% {
      transform: translateX(-2px);
    }
    40% {
      transform: translateX(2px);
    }
    60% {
      transform: translateX(-1px);
    }
    80% {
      transform: translateX(1px);
    }
    100% {
      transform: translateX(0);
    }
  }
</style>
