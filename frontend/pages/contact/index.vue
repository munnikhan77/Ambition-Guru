<template>
  <div>
    <ContactHero />
    <div class="web-container px-4 lg:px-8 py-8" style="
        background: linear-gradient(
          1.7deg,
          rgba(253, 242, 251, 0.1) 44.34%,
          rgba(253, 242, 251, 0.05) 119.44%
        );
      ">
      <CallToActionText title="Contact Our" highlight="Friendly" titleSuffix="Team" size="m" layout="center" />
      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 items-center py-10 px-4 sm:px-8 lg:px-16 gap-6 lg:gap-8 relative">
        <NuxtLink v-for="(post, index) in posts" :key="index" :to="post.link" :target="post.target">
          <Grid :imageSrc="post.imageSrc" :title="post.title" :description="post.description"
            :description2="post.description2" :iconshadowClass="post.iconshadowClass" type="icon"
            iconClass="w-full max-w-sm mx-auto h-[162px] rounded-[16px] flex flex-col p-4 font-medium relative hover:bg-[#F0F8FE] cursor-pointer"
            titleClass="text-[#154687] P6 !font-semibold" descriptionClass="text-[#454F5D] flex-grow P3 py-2"
            picClass="w-[32px] h-[32px] object-cover rounded-[8px] ml-auto" borderColor="#DEEAFB" />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import ContactHero from "~/components/contact/contactHero.vue";
import CallToActionText from "~/components/CallToActionText.vue";
import Grid from "~/components/Grid.vue";
import { useWebsiteInfoStore } from "~/stores/websiteinfo";

// Assets
import message from "/assets/svgs/contactUs/message.svg";
import call from "/assets/svgs/contactUs/call.svg";
import location from "/assets/svgs/contactUs/location.svg";

interface ContactPost {
  imageSrc: string;
  title: string;
  description: string;
  description2: string;
  iconshadowClass: string;
  link: string;
  target?: string;
}

const websiteInfoStore = useWebsiteInfoStore();

// Fetch contact info during SSR
await websiteInfoStore.getContactInfo();

// Fallback constants
const fallback = {
  email: "info@sociair.com",
  phone: "+977-01-5970467",
  address: "DurbarMarg, Kathmandu",
  mapLink: "https://maps.app.goo.gl/6nQkaUbVtr6WXSfK7",
};

// Computed reactive mapping
const posts = computed<ContactPost[]>(() => {
  const data = websiteInfoStore.contactInfo as Record<string, any> | null;
  const items: ContactPost[] = [];

  const email = data?.email || fallback.email;
  const phone = data?.contact_numbers?.[0] || fallback.phone;
  const address = data?.address || fallback.address;
  const mapLink = data?.map_link || fallback.mapLink;

  items.push(
    {
      imageSrc: message,
      title: "Chat with Us",
      description: "Speak to our friendly team.",
      description2: email,
      iconshadowClass: "shadow-[2px_2px_10px_0px_#FBA6EB14]",
      link: `mailto:${email}`,
    },
    {
      imageSrc: call,
      title: "Call Us",
      description: "Speak to our friendly team.",
      description2: phone,
      iconshadowClass: "shadow-[2px_2px_10px_0px_#F9CBA81A]",
      link: `tel:${phone}`,
    },
    {
      imageSrc: location,
      title: "Visit Us",
      description: "Speak to our friendly team.",
      description2: "View On Google Maps",
      iconshadowClass: "shadow-[2px_2px_10px_0px_#B7D4FD1F]",
      link: mapLink,
      target: "_blank",
    }
  );

  return items;
});

// Optional: ensure it refreshes on client hydration (useful if SSR cached)
onMounted(async () => {
  if (!websiteInfoStore.contactInfo || Object.keys(websiteInfoStore.contactInfo).length === 0) {
    await websiteInfoStore.getContactInfo();
  }
});
</script>
