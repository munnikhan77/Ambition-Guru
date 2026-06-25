import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const application_routes: RouteRecordRaw[] = [
  {
    path: 'application',
    name: 'application',
    component: RouterView,
    redirect: { name: 'ApplicationFormList' },
    children: [
      {
        path: '',
        name: 'ApplicationFormList',
        component: () => import('pages/applicationForm/index.vue'),
      },
      {
        path: 'add',
        name: 'ApplicationAdd',
        component: () => import('pages/applicationForm/add.vue'),
      },
      // {
      //   path: ':id/edit',
      //   name: 'InquiryEdit',
      //   component: () => import('pages/inquiry/edit.vue'),
      // },
      {
        path: ':id',
        name: 'ApplicationDetail',
        component: () => import('pages/applicationForm/detail.vue'),
        children: [
          {
            name: 'ApplicationOverview',
            path: '',
            component: () => import('pages/applicationForm/common/applicationOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default application_routes
