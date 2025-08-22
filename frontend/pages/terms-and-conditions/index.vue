<template>
    <div
      style="
        background: linear-gradient(
          180.42deg,
          rgba(240, 248, 254, 0.04) -20.35%,
          rgba(240, 248, 254, 0.25) -4.93%,
          rgba(240, 248, 254, 0.35) 5.97%,
          rgba(254, 248, 243, 0.8) 70.36%,
          rgba(254, 248, 243, 0.6) 100.34%
        );
      "
    >
      <div class="items-center py-20 px-20">
        <div class="max-w-[788px] mx-auto w-full flex flex-col rounded-md">
          <CallToActionText
            title="Terms And"
            highlight="Conditions"
            title-class="w-[576px] mx-auto"
            descriptionClass=" mb-4 text-[#73849B] P3"
            layout="center"
            class="mb-4"
          />
  
          <div
            class="mb-10 flex justify-center items-center gap-3 text-sm text-gray-500"
          >
            <span>{{ detail[0].date }}</span>
          </div>
        </div>
        <div
          class="max-w-[740px] mx-auto text-[#5C6A7C] P5-S"
        >
          <div v-for="(section, index) in detail[0].sections" :key="index">
            <p v-if="section.type === 'paragraph'" class="mb-6">
              {{ section.content }}
            </p>
            <h2 v-if="section.type === 'heading'" class="text-lg font-bold text-[#334661] mb-2">
              {{ section.content }}
            </h2>
            <ul v-if="section.type === 'list'" class="list-disc pl-5 mb-6">
              <li v-for="(item, itemIndex) in section.content" :key="itemIndex" class="mb-1">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
      <GetStartedSection />
    </div>
  </template>
  
  <script setup lang="ts">
  import CallToActionText from "~/components/CallToActionText.vue";
  import GetStartedSection from "~/components/GetStartedSection.vue";
  const detail = [
    {
      date: "24 January 2024",
      sections: [
        {
          type: "paragraph",
          content: "Welcome to Sociair, your all-in-one platform designed to simplify communication, customer management, sales, support, and analytics. These Terms and Conditions (\"Terms\") govern your use of our website, mobile applications, and all related services (\"Services\"). By accessing, browsing, or using Sociair in any way, you acknowledge that you have read, understood, and agreed to be bound by these Terms. If you do not agree with any part of these Terms, we respectfully ask that you do not use our Services.",
        },
        {
          type: "heading",
          content: "1. Acceptance of Terms",
        },
        {
          type: "paragraph",
          content: "By using Sociair, you agree to comply with and be legally bound by these Terms and all applicable laws and regulations. You affirm that you are either 18 years or older or have reached the age of majority in your jurisdiction. If you are using Sociair on behalf of an organization, you are agreeing to these Terms for that organization and confirming that you have the authority to bind that organization to these Terms.",
        },
        {
          type: "heading",
          content: "2. Description of Services",
        },
        {
          type: "paragraph",
          content: "Sociair provides a unified digital workspace where businesses can manage customer communication, sales pipelines, tickets, reports, ecommerce, accounting, and more through a single intelligent platform. Our Services are designed to integrate seamlessly into your workflow and help you collaborate with your team, communicate with customers, and make informed business decisions. We may continuously update or improve these Services to enhance functionality or security, and such changes may occur with or without notice.",
        },
        {
          type: "heading",
          content: "3. User Responsibilities",
        },
        {
          type: "paragraph",
          content: "You agree to use Sociair for lawful purposes only and in a manner that does not violate the rights of, restrict, or inhibit anyone else's use of the platform. You are solely responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use or suspected breach of security. Sociair is not responsible for any loss or damage arising from your failure to comply with this obligation.",
        },
        {
          type: "list",
          content: [
            "Upload or transmit any harmful, offensive, or illegal content;",
            "Attempt to gain unauthorized access to the platform or its users' data;",
            "Reverse engineer, decompile, or tamper with any part of our codebase;",
            "Use automated scripts or bots to interact with the Services in ways not permitted.",
          ],
        },
        {
          type: "heading",
          content: "4. Intellectual Property",
        },
        {
          type: "paragraph",
          content: "All content and materials available through Sociair, including but not limited to logos, branding, user interface designs, software, and written content, are the intellectual property of Sociair or our licensors. These materials are protected under international copyright, trademark, and other laws. You are granted a limited, non-exclusive, non-transferable license to access and use Sociair solely for your internal business purposes. Any unauthorized reproduction, distribution, or modification of these materials is strictly prohibited.",
        },
        {
          type: "heading",
          content: "5. User Content",
        },
        {
          type: "paragraph",
          content: "By submitting content to the platform — including messages, documents, support tickets, or other files — you retain ownership of your intellectual property. However, you grant Sociair a limited license to use, host, store, and process that content solely for the purpose of providing and improving our Services. You acknowledge that Sociair may analyze your content (e.g., for AI-powered replies or data-driven insights), but will never sell or misuse your data without explicit consent.",
        },
        {
          type: "heading",
          content: "6. Privacy and Data Protection",
        },
        {
          type: "paragraph",
          content: "We are committed to protecting your privacy. Our Privacy Policy outlines how we collect, store, use, and share your information. By using Sociair, you consent to the data practices described in our policy. If you are a resident of a jurisdiction with strict data laws (such as the EU’s GDPR), we comply with relevant legal obligations, including data access, correction, and deletion rights.",
        },
      ],
    },
  ];
  </script>