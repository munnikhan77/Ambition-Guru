<template>
  <div class="tw-w-screen tw-h-screen">
    <header class="tw-h-[77px] tw-flex tw-items-center tw-justify-between tw-px-2 tw-mx-2">
      <a href="/">
        <img :src="Logo" alt="Logo" class="tw-h-10" />
      </a>
    </header>

    <main
      class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-w-full tw-mx-auto tw-px-4 tw-bg-white tw-mt-2"
      style="height: calc(100vh - 85px); max-width: 672px"
    >
      <div class="tw-flex tw-flex-col tw-items-center tw-gap-4 tw-w-full tw-mt-6">
        <h1 class="H2 tw-text-primary-700 tw-text-center">Looks like you're lost</h1>
        <p
          class="tw-text-[18px] sm:tw-text-[22px] md:tw-text-[28px] tw-text-gray-700 tw-text-center"
        >
          The page you're looking for doesn't exist or has been moved.
        </p>
      </div>

      <q-btn
        class="tw-bg-primary tw-text-white tw-font-medium tw-text-base tw-rounded-[8px] tw-py-3 tw-px-6 tw-w-[120px] sm:tw-w-[140px] md:tw-w-[156px] tw-h-[44px] sm:tw-h-[50px] md:tw-h-[54px] tw-mt-6"
        unelevated
        to="/"
        label="Go to Home"
        no-caps
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import Logo from 'src/assets/images/ag-college.png'
</script>
