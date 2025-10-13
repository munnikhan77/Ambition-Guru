<template>
  <div class="relative max-w-screen py-10 px-2" style="
      background: linear-gradient(
        180.42deg,
        rgba(240, 248, 254, 0.04) -20.35%,
        rgba(240, 248, 254, 0.25) 5.55%,
        rgba(240, 248, 254, 0.35) 32.96%,
        rgba(253, 242, 251, 0.4) 70.36%,
        rgba(253, 242, 251, 0.2) 100.34%
      );
    ">
    <img src="/assets/img/contactHero.png" alt="Sociair Contact Page Module"
      class="z-0 w-full absolute top-0 opacity-50 lg:h-[45rem] right-0 left-0 object-cover mb-10" style="
        background: linear-gradient(
          180.42deg,
          rgba(240, 248, 254, 0.04) -20.35%,
          rgba(240, 248, 254, 0.25) 5.55%,
          rgba(240, 248, 254, 0.35) 32.96%,
          rgba(253, 242, 251, 0.4) 70.36%,
          rgba(253, 242, 251, 0.2) 100.34%
        );
      " />
    <div class="py-10">
      <div style="box-shadow: 2px 2px 10px 0px #2374e114"
        class="relative z-10 max-w-[1082px] mx-auto flex flex-col sm:grid sm:grid-cols-2 rounded-[32px] bg-[#FFFFFF] p-4 lg:p-10 gap-6 lg:gap-0">
        <Form class="w-full max-w-[486px] flex flex-col gap-6 z-10" />
        <div class="flex flex-col lg:flex-row gap-4">
          <USeparator orientation="vertical" style="border: 1px solid var(--ShadesofPrimary-100, #deeafb)"
            class="hidden lg:block h-[498px] mx-12 my-20 gap-20" />

          <div class="w-full lg:w-[388px] h-auto p-6 lg:p-8 rounded-[40px] bg-[#FFFFFF] flex flex-col justify-between">
            <!-- Info Content -->
            <div class="flex flex-col gap-4">
              <CallToActionText title="Contact" highlight="Information" description="Fill up the form and our team will get back to you within 24
                hours" descriptionClass="text-[16px] font-normal text-[#444444] pb-2" size="sm" layout="left"
                class="z-10" />
              <DashboardIcon v-for="(contact, i) in contactInfo" :key="i" :imageSrc="contact.imageSrc"
                :title="contact.title" :to="contact.to" Class="flex items-start gap-3 text-gray-700 w-full"
                titleClass="text-gray-700" imageClass="w-[24px] h-[24px]" />
              <!-- socials -->
              <div class="flex gap-8 py-4">
                <div v-for="item in socialMediaItems" :key="item.to" class="">
                  <NuxtLink :to="item.to" target="_blank" class="flex items-center space-x-2">
                    <img :src="item.icon" :alt="item.alt" class="h-[32px]" />
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import facebook from "~/assets/svgs/facebook.svg";
import instagram from "~/assets/svgs/instagram.svg";
import twitter from "~/assets/svgs/twitter.svg";
import linkedin from "~/assets/svgs/linkedin.svg";
import youtube from "~/assets/svgs/youtube.svg";

import CallToActionText from "~/components/CallToActionText.vue";
import Form from "~/components/contact/Form.vue";
import DashboardIcon from "~/components/modules/DashboardIcon.vue";
import { useWebsiteInfoStore } from "~/stores/websiteinfo";

import orangeCall from "~/assets/svgs/contactUs/orangeCall.svg";
import orangeMail from "~/assets/svgs/contactUs/orangeMail.svg";
import orangeLocation from "~/assets/svgs/contactUs/orangeLocation.svg";

const websiteInfoStore = useWebsiteInfoStore();

// ✅ Define socialInfo first
const socialInfo = computed(() => {
  const data = websiteInfoStore.socialInfo as any;
  if (!data || Object.keys(data).length === 0) return [];

  const items = [];
  if (data.facebook) items.push({ icon: facebook, alt: "Facebook", to: data.facebook });
  if (data.instagram) items.push({ icon: instagram, alt: "Instagram", to: data.instagram });
  if (data.twitter) items.push({ icon: twitter, alt: "X", to: data.twitter });
  if (data.linkedin) items.push({ icon: linkedin, alt: "LinkedIn", to: data.linkedin });
  if (data.youtube) items.push({ icon: youtube, alt: "YouTube", to: data.youtube });

  return items;
});

// ✅ Use a fallback when API hasn’t loaded yet
const defaultSocials = [
  { icon: facebook, alt: "Facebook", to: "https://www.facebook.com/sociair" },
  { icon: instagram, alt: "Instagram", to: "https://www.instagram.com/sociair_official" },
  { icon: twitter, alt: "X", to: "https://x.com/sociair" },
  { icon: linkedin, alt: "LinkedIn", to: "https://www.linkedin.com/company/sociair/" },
  { icon: youtube, alt: "YouTube", to: "https://www.youtube.com/@sociair1390" },
];

// ✅ Computed that merges API or fallback
const socialMediaItems = computed(() => {
  return socialInfo.value.length > 0 ? socialInfo.value : defaultSocials;
});

// ✅ Contact info mapper
const contactInfo = computed(() => {
  const data = websiteInfoStore.contactInfo as any;
  if (!data || Object.keys(data).length === 0) return [];

  const items = [];
  if (data.contact_numbers?.length) {
    data.contact_numbers.forEach((number: string) =>
      items.push({ imageSrc: orangeCall, title: number, to: `tel:${number}` })
    );
  }
  if (data.email) {
    items.push({ imageSrc: orangeMail, title: data.email, to: `mailto:${data.email}` });
  }
  if (data.address) {
    items.push({ imageSrc: orangeLocation, title: data.address, to: data.map_link || "#" });
  }

  return items;
});

onMounted(async () => {
  await websiteInfoStore.getContactInfo();
  await websiteInfoStore.getSocialInfo();
});
</script>
