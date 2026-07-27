import type { RouteRecordRaw } from 'vue-router'

const gallery_routes: RouteRecordRaw[] = [
  {
    path: 'galleries',
    name: 'Galleries',
    redirect: { name: 'GalleriesList' },
    children: [
      {
        path: '',
        name: 'GalleriesList',
        component: () => import('pages/gallery/index.vue'),
      },
      {
        path: 'add',
        name: 'GalleriesAdd',
        component: () => import('pages/gallery/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'GalleriesEdit',
        component: () => import('pages/gallery/edit.vue'),
      },
      {
        path: ':id',
        name: 'GalleriesDetail',
        component: () => import('pages/gallery/detail.vue'),
      },
    ],
  },
]

export default gallery_routes
