<template>
  <section
    class="font-ibm-plex text-[#2e353e] bg-gradient-to-b from-gray200/4 to-white/70 overflow-x-hidden"
  >
    <div
      class="container mx-auto flex flex-col items-center justify-center gap-20 px-30 py-10 md:flex-row md:gap-16 lg:px-24 lg:py-20"
    >
      <div class="left-column flex flex-col items-center gap-10 w-2/3 md:w-1/2">
        <!-- CLOCK -->
        <div
          class="clock-container relative w-[581px] h-[581px] flex-shrink-0 md:scale-75 lg:scale-100 rounded-full"
          style="
            background: linear-gradient(
              8.8deg,
              #fbfcfe -5.41%,
              #fbfcfe -0.47%,
              rgba(253, 242, 251, 0.5) 52.08%,
              rgba(254, 248, 243, 0.5) 64.74%,
              rgba(222, 234, 251, 0.5) 93.93%
            );
          "
        >
          <!-- Logo inside clock -->
          <img
            src="/assets/clock-icons/sociair-logo.svg"
            alt="Sociair logo"
            class="absolute w-[126.72px] h-8 opacity-40 select-none"
            style="top: 430px; left: 228px"
          />

          <!-- Dynamic clock hands -->
          <div class="absolute inset-0 flex items-center justify-center">
            <svg
              class="w-[300px] h-[300px]"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              <!-- Hour Hand -->
              <g :transform="`translate(100, 100) rotate(${hourAngle})`">
                <path
                  d="M-4 8 L4 8 L6 -50 L0 -60 L-6 -50 Z"
                  fill="#454F5D"
                />
              </g>

              <!-- Minute Hand -->
              <g :transform="`translate(100, 100) rotate(${minuteAngle})`">
                <path
                  d="M-2 6 L2 6 L4 -80 L0 -90 L-4 -80 Z"
                  fill="#454F5D"
                />
              </g>

              <!-- Second Hand -->
              <line
                :x1="100"
                :y1="100"
                :x2="100 + 90 * Math.sin((secondAngle * Math.PI) / 180)"
                :y2="100 - 90 * Math.cos((secondAngle * Math.PI) / 180)"
                stroke="#2374E1"
                stroke-width="4"
                stroke-linecap="round"
              />
            </svg>
          </div>

          <!-- Custom Center SVG -->
          <div class="absolute inset-0 flex items-center justify-center">
            <svg
              width="33"
              height="33"
              viewBox="0 0 33 33"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="z-10"
            >
              <g clip-path="url(#clip0_1_6079)">
                <path
                  d="M0.75 16.4807C0.75 7.64416 7.91344 0.480713 16.75 0.480713C25.5866 0.480713 32.75 7.64416 32.75 16.4807C32.75 25.3173 25.5866 32.4807 16.75 32.4807C7.91344 32.4807 0.75 25.3173 0.75 16.4807Z"
                  fill="white"
                />
                <path
                  d="M15.568 21.3779C15.2057 21.3847 14.8458 21.3163 14.5112 21.177C14.2136 21.0514 13.9603 20.8395 13.7842 20.5686C13.6071 20.2967 13.5185 19.9553 13.5185 19.5441C13.509 19.2417 13.5716 18.9413 13.7011 18.6678C13.8182 18.4358 13.9913 18.2368 14.2048 18.0887C14.4299 17.9347 14.6796 17.8202 14.9432 17.7501C15.2354 17.6705 15.5344 17.6182 15.8364 17.5939C16.1907 17.5613 16.476 17.5266 16.6923 17.4898C16.8591 17.4705 17.0201 17.4166 17.1649 17.3316C17.2126 17.2993 17.2512 17.2553 17.2771 17.2039C17.3031 17.1524 17.3154 17.0952 17.3129 17.0377V17.0169C17.3177 16.9252 17.3008 16.8337 17.2634 16.7499C17.226 16.666 17.1693 16.5922 17.0979 16.5344C16.93 16.4124 16.7251 16.3522 16.5178 16.364C16.2942 16.3532 16.0729 16.4128 15.885 16.5344C15.7266 16.6461 15.6177 16.8148 15.5809 17.0051L13.7512 16.9401C13.8014 16.5708 13.946 16.2207 14.171 15.9237C14.4152 15.6108 14.737 15.3673 15.1044 15.2174C15.5009 15.0453 15.9775 14.9595 16.5343 14.9599C16.9054 14.9565 17.2753 15.0036 17.6338 15.0999C17.9473 15.1831 18.2438 15.3204 18.5101 15.5056C18.7511 15.6744 18.9489 15.8976 19.0875 16.1572C19.2277 16.4292 19.2982 16.7317 19.2925 17.0377V21.2729H17.4262V20.4041H17.3769C17.2713 20.6082 17.1274 20.79 16.9529 20.9396C16.7756 21.0886 16.57 21.2003 16.3485 21.2682C16.0956 21.3443 15.8325 21.3812 15.5684 21.3776L15.568 21.3779ZM16.1804 20.0797C16.3806 20.0828 16.5787 20.0383 16.7584 19.9499C16.9247 19.8682 17.0667 19.7445 17.1704 19.591C17.275 19.433 17.3287 19.2468 17.3245 19.0574V18.4652C17.2589 18.4984 17.1903 18.5256 17.1197 18.5462C17.0397 18.5707 16.9536 18.5937 16.858 18.6152C16.7623 18.6367 16.6658 18.6567 16.5659 18.672C16.466 18.6874 16.3697 18.7032 16.2781 18.7167C16.1135 18.7398 15.953 18.7862 15.8015 18.8545C15.6819 18.9072 15.5784 18.9904 15.5014 19.0959C15.4309 19.199 15.3944 19.3217 15.3973 19.4467C15.3923 19.5373 15.4098 19.6278 15.4484 19.71C15.487 19.7921 15.5454 19.8634 15.6184 19.9174C15.7832 20.0309 15.9805 20.0878 16.1804 20.0797L16.1804 20.0797Z"
                  fill="#2374E1"
                />
                <path
                  d="M21.497 14.3138C21.2304 14.3185 20.9726 14.2187 20.7787 14.0358C20.6843 13.9517 20.6087 13.8486 20.557 13.7332C20.5053 13.6179 20.4785 13.4929 20.4785 13.3664C20.4785 13.24 20.5053 13.115 20.557 12.9997C20.6087 12.8843 20.6843 12.7812 20.7787 12.6971C20.9755 12.5183 21.2319 12.4192 21.4978 12.4192C21.7637 12.4192 22.0201 12.5183 22.2169 12.6971C22.3108 12.7815 22.3858 12.8847 22.4372 13C22.4886 13.1154 22.5152 13.2402 22.5152 13.3664C22.5152 13.4927 22.4886 13.6175 22.4372 13.7328C22.3858 13.8482 22.3108 13.9514 22.2169 14.0358C22.0227 14.2193 21.7641 14.3191 21.497 14.3138ZM20.5029 21.2722V15.0407H22.4868V21.2722H20.5029Z"
                  fill="#2374E1"
                />
                <path
                  d="M13.643 9.41375L14.9762 10.747C15.0188 10.7895 15.0427 10.8473 15.0427 10.9075C15.0427 10.9678 15.0188 11.0255 14.9762 11.0681L13.643 12.4013C13.6004 12.4439 13.5427 12.4678 13.4824 12.4678C13.4222 12.4678 13.3644 12.4439 13.3218 12.4013L11.9886 11.0681C11.9675 11.047 11.9508 11.0219 11.9394 10.9943C11.9279 10.9667 11.9221 10.9371 11.9221 10.9072C11.9222 10.8773 11.9281 10.8477 11.9396 10.8201C11.9511 10.7926 11.9679 10.7675 11.9891 10.7465L13.3218 9.41375C13.3644 9.37116 13.4222 9.34724 13.4824 9.34724C13.5427 9.34724 13.6004 9.37116 13.643 9.41375V9.41375Z"
                  fill="#1C9BEF"
                />
                <path
                  d="M9.31292 9.41375L10.6461 10.747C10.6887 10.7895 10.7126 10.8473 10.7126 10.9075C10.7126 10.9678 10.6887 11.0255 10.6461 11.0681L9.31292 12.4013C9.27033 12.4439 9.21257 12.4678 9.15234 12.4678C9.09212 12.4678 9.03436 12.4439 8.99177 12.4013L7.65857 оснащение11.0681C7.63744 11.047 7.62069 11.0219 7.60927 10.9943C7.59786 10.9667 7.59201 10.9371 7.59205 10.9072C7.5921 10.8773 7.59804 10.8477 7.60954 10.8201C7.62104 10.7926 7.63787 10.7675 7.65906 10.7465L8.99177 9.41375C9.03436 9.37116 9.09212 9.34724 9.15234 9.34724C9.21257 9.34724 9.27033 9.37116 9.31292 9.41375V9.41375Z"
                  fill="#E234B1"
                />
                <path
                  d="M11.4887 11.842L12.8219 13.1752C12.8645 13.2178 12.8884 13.2755 12.8884 13.3358C12.8884 13.396 12.8645 13.4537 12.8219 13.4963L11.4887 14.8295C11.4461 14.8721 11.3884 14.896 11.3281 14.896C11.2679 14.896 11.2101 14.8721 11.1675 14.8295L9.83435 13.4963C9.81322 13.4752 9.79647 13.4501 9.78505 13.4225C9.77364 13.3949 9.76779 13.3653 9.76783 13.3354C9.76788 13.3055 9.77382 13.2759 9.78532 13.2484C9.79682 13.2208 9.81365 13.1957 9.83484 13.1747L11.1675 11.842C11.2101 11.7994 11.2679 11.7755 11.3281 11.7755C11.3884 11.7755 11.4461 11.7994 11.4887 11.842V11.842Z"
                  fill="#EF9D3A"
                />
                <path
                  d="M11.4316 17.6857V22.5821C11.4316 23.3277 12.0361 23.9321 12.7816 23.9321H23.7662C24.5118 23.9321 25.1162 23.3277 25.1162 22.5821V11.5976C25.1162 10.852 24.5118 10.2476 23.7662 10.2476H17.3669"
                  stroke="#2374E1"
                  stroke-width="1.0125"
                  stroke-linecap="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_1_6079">
                  <rect
                    x="0.75"
                    y="0.480713"
                    width="32"
                    height="32"
                    rx="16"
                    fill="white"
                  />
                </clipPath>
              </defs>
            </svg>
          </div>

          <!-- Icons Around the Edge -->
          <div
            v-for="(icon, index) in icons"
            :key="icon.label"
            class="icon-item absolute flex flex-col items-center gap-0.5 p-1.5 cursor-pointer select-none"
            :style="getIconStyle(index, icons.length)"
          >
            <div
              class="icon-wrapper flex items-center justify-center p-2 rounded-md"
            >
              <!-- Apply scaling fix only for Accounting + HR -->
              <img
                :src="icon.src"
                :alt="`${icon.label} icon`"
                class="icon-image"
                :class="{
                  'scale-[1.8]': ['HR', 'Accounting'].includes(icon.label),
                }"
              />
            </div>
            <p
              class="text-sm font-medium leading-tight text-[#73849b] whitespace-nowrap"
            >
              {{ icon.label }}
            </p>
          </div>
        </div>

        <!-- TEXT -->
        <div class="text-content text-center">
          <CallToActionText
            title="Because Business Never"
            highlight="Stops"
            size="m"
            layout="left"
            class="z-10 items-center"
          />
          <p
            class="font-ibm-plex text-base font-normal leading-normal text-[#73849b] max-w-xl mx-auto mt-4"
          >
            Sociair runs like clock work-every module in sync, every second of
            the day.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import CallToActionText from "../CallToActionText.vue";

// ICON imports
import ecommerce from "/assets/clock-icons/ecommerce.svg";
import deals from "/assets/clock-icons/deals.svg";
import tickets from "/assets/clock-icons/tickets.svg";
import social_media from "/assets/clock-icons/social-media.svg";
import chats from "/assets/clock-icons/chats.svg";
import customers from "/assets/clock-icons/customers.svg";
import products from "/assets/clock-icons/products.svg";
import calls from "/assets/clock-icons/calls.svg";
import hr from "/assets/clock-icons/hr.svg";
import accounting from "/assets/clock-icons/accounting.svg";
import campaigns from "/assets/clock-icons/campaigns.svg";
import report from "/assets/clock-icons/report.svg";

/* CLOCK TIME */
const currentTime = ref(new Date());

const hourAngle = computed(() => {
  const h = currentTime.value.getHours() % 12;
  const m = currentTime.value.getMinutes();
  return h * 30 + m * 0.5; // 360°/12h
});
const minuteAngle = computed(() => currentTime.value.getMinutes() * 6);
const secondAngle = computed(() => currentTime.value.getSeconds() * 6);

let timer: number;
const update = () => (currentTime.value = new Date());
onMounted(() => {
  timer = window.setInterval(update, 1000);
});
onUnmounted(() => clearInterval(timer));

/* ICONS */
const icons = [
  { src: ecommerce, label: "E-Commerce" },
  { src: deals, label: "Deals" },
  { src: tickets, label: "Tickets" },
  { src: social_media, label: "Social Media" },
  { src: chats, label: "Chats" },
  { src: customers, label: "Customers" },
  { src: products, label: "Products" },
  { src: calls, label: "Calls" },
  { src: hr, label: "HR" },
  { src: accounting, label: "Accounting" },
  { src: campaigns, label: "Campaigns" },
  { src: report, label: "Report" },
];

/* POSITION ICONS AROUND CIRCLE */
const getIconStyle = (index: number, total: number) => {
  const containerSize = 581;
  const center = containerSize / 2;
  const radius = center - 70;

  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  const x = center + radius * Math.cos(angle);
  const y = center + radius * Math.sin(angle);

  return {
    top: `${y}px`,
    left: `${x}px`,
    transform: "translate(-50%, -50%)",
  };
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&display=swap");

.font-ibm-plex {
  font-family: "IBM Plex Sans", sans-serif;
}
.icon-item img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}
</style>