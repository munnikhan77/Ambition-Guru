<template>
  <SubLayoutComponent title="Settings" :menu-list="menuList" is-sub-layout />
</template>

<script setup lang="ts">
import { computed ,onMounted } from 'vue'
import {
  Settings02Icon,
  Home01Icon,
  Globe02Icon,
  InformationCircleIcon,
  DashboardSquare01Icon,
} from '@hugeicons-pro/core-stroke-standard'

import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue'
import type { MenuItemType } from 'src/stores/layout/common/SubLayoutComponent.vue'

const menuList = computed<MenuItemType[]>(() => [
  {
    title: 'Settings',
    children: [
      {
        title: 'General',
        hugeIcon: Settings02Icon,
        routeName: 'SettingsGeneral',
        path: '/admin/settings/general',
        show: true,
      },
      {
        title: 'Social Links',
        hugeIcon: Globe02Icon,
        routeName: 'SettingsSocialLinks',
        path: '/admin/settings/social-links',
        show: true,
      },
      {
        title: 'Popup',
        hugeIcon: DashboardSquare01Icon,
        routeName: 'SettingsPopup',
        path: '/admin/settings/popup',
        show: true,
      },
    ],
  },
])
</script>
