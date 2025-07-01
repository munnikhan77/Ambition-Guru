<template>
  <UContainer class="py-4">
    <nav class="flex items-center justify-between flex-wrap">
      <div>
        <NuxtLink to="/" class="flex items-center space-x-2">
          <img
            src="/assets/svgs/sociair-logo.svg"
            alt="Sociair Logo"
            class="h-[32px]"
          />
        </NuxtLink>
      </div>

      <div class="w-full lg:flex lg:items-center lg:w-auto P3-M text-[#154687]">
        <ul class="lg:flex items-center gap-6 mt-4 lg:mt-0">
          <li>
            <NuxtLink to="/" class="hover:text-[#2374E1]"> Home </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/about-us" class="hover:text-[#2374E1]">
              About
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/modules" class="hover:text-[#2374E1]">
              Modules
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/blogs" class="hover:text-[#2374E1]">
              Blogs
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contact-us" class="hover:text-[#2374E1]">
              Contact
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div class="flex gap-4 mt-4">
        <UButton
          to="/login"
          label="Login"
          class="bg-[#F0F8FE] px-[32px] py-[12px] text-[#2374E1] rounded-[100px]"
        />
        <UButton
          to="/signup"
          label="Signup"
          class="bg-[#2374E1] px-[32px] py-[12px] text-[#F0F8FE] rounded-[100px]"
        />
      </div>
    </nav>
  </UContainer>
</template>

<script setup>
const modulesMenu = [
  [
    { label: "Module 1", to: "/modules/module-1" },
    { label: "Module 2", to: "/modules/module-2" },
    { label: "Module 3", to: "/modules/module-3" },
  ],
];
</script>
