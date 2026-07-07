import type { RouteRecordRaw } from 'vue-router'

const settings_routes: RouteRecordRaw[] = [
  {
    path: 'settings',
    name: 'SettingsLayout',
    component: () => import('pages/settings/SettingsLayout.vue'),
    redirect: { name: 'SettingsGeneral' },
    children: [
      {
        path: 'general',
        name: 'SettingsGeneral',
        component: () => import('pages/settings/GeneralSettings.vue'),
      },
      {
        path: 'homepage',
        name: 'SettingsHomepage',
        component: () => import('pages/settings/HomepageSettings.vue'),
      },
      {
        path: 'about',
        name: 'SettingsAbout',
        component: () => import('pages/settings/AboutSettings.vue'),
      },
      {
        path: 'social-links',
        name: 'SettingsSocialLinks',
        component: () => import('pages/settings/SocialLinksSettings.vue'),
      },
      {
        path: 'popup',
        name: 'SettingsPopup',
        component: () => import('pages/settings/PopupSettings.vue'),
      },
    ],
  },
]

export default settings_routes
