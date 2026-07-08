<template>
  <SubLayoutComponent title="Courses" :menu-list="menuList" is-sub-layout />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NewsIcon, Note01Icon } from '@hugeicons-pro/core-stroke-standard'

import type { MenuItemType } from 'src/stores/layout/common/SubLayoutComponent.vue'
import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue'

const menuList = computed<MenuItemType[]>(() => [
  {
    title: 'Courses',
    children: [
      {
        title: 'All Courses',
        hugeIcon: NewsIcon,
        routeName: 'CourseList',
        show: true,
      },
      {
        title: 'Course Categories',
        hugeIcon: Note01Icon,
        routeName: 'CourseCategoryList',
        path: '/admin/courses/categories',
        show: true,
      },
    ],
  },
])
</script>
