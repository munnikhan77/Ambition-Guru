<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-50 p-8">
    <div class="relative w-96 h-96">
      <!-- Business Module Icons positioned around the clock -->

      <div
        class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8 text-center"
      >
        <img :src="e_commerce" alt="Ecommerce" />
      </div>

      <div
        class="absolute"
        style="top: 10%; right: 25%; transform: translate(50%, -50%)"
      >
        <img :src="report" alt="Report" class="h-[65px]" />
      </div>

      <div
        class="absolute"
        style="top: 25%; right: 10%; transform: translate(50%, -50%)"
      >
        <img :src="campaigns" alt="Campaigns" class="h-[65px]" />
      </div>

      <div
        class="absolute right-0 top-1/2 transform translate-x-8 -translate-y-1/2 text-center"
      >
        <img :src="accounting" alt="Accounting" class="h-[65px]" />
      </div>

      <div
        class="absolute"
        style="bottom: 25%; right: 10%; transform: translate(50%, 50%)"
      >
        <img :src="crm" alt="CRM" class="h-[65px]" />
      </div>

      <div
        class="absolute"
        style="bottom: 10%; right: 25%; transform: translate(50%, 50%)"
      >
        <img :src="e_commerce" alt="Ecommerce" />
      </div>

      <div
        class="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-8 text-center"
      >
        <img :src="e_commerce" alt="Ecommerce" />
      </div>

      <!-- 7 o'clock - Products -->
      <div
        class="absolute"
        style="bottom: 10%; left: 25%; transform: translate(-50%, 50%)"
      >
        <div
          class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 mx-auto"
        >
          <svg
            class="w-6 h-6 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        </div>
        <span class="text-xs text-gray-600 font-medium">Products</span>
      </div>

      <!-- 8 o'clock - Social Media -->
      <div
        class="absolute"
        style="bottom: 25%; left: 10%; transform: translate(-50%, 50%)"
      >
        <div
          class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 mx-auto"
        >
          <svg
            class="w-6 h-6 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9a9 9 0 019 9m-9-9v9"
            />
          </svg>
        </div>
        <span class="text-xs text-gray-600 font-medium">Social Media</span>
      </div>

      <!-- 9 o'clock - Customers -->
      <div
        class="absolute left-0 top-1/2 transform -translate-x-8 -translate-y-1/2 text-center"
      >
        <div
          class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 mx-auto"
        >
          <svg
            class="w-6 h-6 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
            />
          </svg>
        </div>
        <span class="text-xs text-gray-600 font-medium">Customers</span>
      </div>

      <!-- 10 o'clock - Chats -->
      <div
        class="absolute"
        style="top: 25%; left: 10%; transform: translate(-50%, -50%)"
      >
        <div
          class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 mx-auto"
        >
          <svg
            class="w-6 h-6 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </div>
        <span class="text-xs text-gray-600 font-medium">Chats</span>
      </div>

      <!-- 11 o'clock - Calls -->
      <div
        class="absolute"
        style="top: 10%; left: 25%; transform: translate(-50%, -50%)"
      >
        <div
          class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 mx-auto"
        >
          <svg
            class="w-6 h-6 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
        </div>
        <span class="text-xs text-gray-600 font-medium">Calls</span>
      </div>

      <!-- Clock Center -->
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="relative w-48 h-48 bg-white rounded-full">
          <!-- Clock SVG -->
          <svg
            class="absolute inset-0 w-full h-full"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <!-- Clock Background -->
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="white"
              stroke="#e5e7eb"
              stroke-width="1"
            />

            <!-- Hour Hand -->
            <line
              :x1="100"
              :y1="100"
              :x2="100 + 40 * Math.sin((hourAngle * Math.PI) / 180)"
              :y2="100 - 40 * Math.cos((hourAngle * Math.PI) / 180)"
              stroke="#374151"
              stroke-width="4"
              stroke-linecap="round"
              class="transition-all duration-1000 ease-in-out"
            />

            <!-- Minute Hand -->
            <line
              :x1="100"
              :y1="100"
              :x2="100 + 60 * Math.sin((minuteAngle * Math.PI) / 180)"
              :y2="100 - 60 * Math.cos((minuteAngle * Math.PI) / 180)"
              stroke="#2563eb"
              stroke-width="3"
              stroke-linecap="round"
              class="transition-all duration-1000 ease-in-out"
            />

            <!-- Second Hand -->
            <line
              :x1="100"
              :y1="100"
              :x2="100 + 75 * Math.sin((secondAngle * Math.PI) / 180)"
              :y2="100 - 75 * Math.cos((secondAngle * Math.PI) / 180)"
              stroke="#ef4444"
              stroke-width="1"
              stroke-linecap="round"
              class="transition-all duration-75 ease-linear"
            />

            <!-- Center Dot -->
            <circle cx="100" cy="100" r="4" fill="#374151" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import e_commerce from "~/assets/svgs/clock/e-commerce.svg";
import campaigns from "~/assets/svgs/clock/campaigns.png";
import crm from "~/assets/svgs/clock/crm.png";
import accounting from "~/assets/svgs/clock/accounting.png";
import report from "~/assets/svgs/clock/report.png";
import { computed, onMounted, onUnmounted, ref } from "vue";

const currentTime = ref<Date>(new Date());

// Calculate angles for clock hands
const hourAngle = computed((): number => {
  const hour = currentTime.value.getHours() % 12;
  const minute = currentTime.value.getMinutes();
  return hour * 30 + minute * 0.5; // 30 degrees per hour + minute adjustment
});

const minuteAngle = computed((): number => {
  return currentTime.value.getMinutes() * 6; // 6 degrees per minute
});

const secondAngle = computed((): number => {
  return currentTime.value.getSeconds() * 6; // 6 degrees per second
});

// Update time every second
const updateTime = (): void => {
  currentTime.value = new Date();
};

// Format time for digital display
// const formatTime = (time: Date): string => {
//   return time.toLocaleTimeString("en-US", {
//     hour12: true,
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// };

let timeInterval: NodeJS.Timeout;

onMounted(() => {
  updateTime();
  timeInterval = setInterval(updateTime, 1000);
});

onUnmounted(() => {
  if (timeInterval) {
    clearInterval(timeInterval);
  }
});
</script>