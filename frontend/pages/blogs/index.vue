<template>
  <div>
    <div class="w-full overflow-hidden flex items-center gap-10">
      <!-- LEFT CONTENT -->
      <div class="max-w-[518px] text-center lg:text-left flex flex-col gap-6">
        <h1
          class="font-semibold text-[48px] sm:text-[40px] lg:text-[48px] leading-[130%] font-sans"
        >
          Insights That <span class="text-[#F28B22]">Drive</span><br />
          Business <span class="text-[#F28B22]">Clarity</span>
        </h1>
        <p class="text-[#73849B] text-base leading-relaxed">
          Sociair Discover expert tips, success stories, product updates, and
          real-world strategies — all designed to help you streamline business
          and scale smarter.
        </p>

        <div class="flex justify-center lg:justify-start">
          <UButton
            label="Explore Featured Posts"
            class="bg-[#2374E1] px-[32px] py-[12px] text-white rounded-full w-fit"
          />
        </div>
      </div>

      <!-- RIGHT IMAGE -->
      <img
        src="/assets/svgs/sociair-blog.svg"
        alt="Sociair Illustration"
        class="w-[756px] h-[576px] object-cover"
      />
    </div>
  </div>
</template>
<script setup lang="ts"></script>
