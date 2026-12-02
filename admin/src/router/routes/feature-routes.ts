import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'
import course_routes from './course-routes'

const feature_routes: RouteRecordRaw[] = [
  {
    path: 'features',
    name: 'Features',
    component: RouterView,
    redirect: { name: 'OurFeaturesList' },
    children: [
      {
        path: '',
        name: 'OurFeaturesList',
        component: () => import('pages/features/index.vue'),
      },
      {
        path: 'add',
        name: 'OurFeaturesAdd',
        component: () => import('pages/features/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'OurFeaturesEdit',
        component: () => import('pages/features/edit.vue'),
      },
      {
        path: ':id',
        name: 'OurFeaturesDetail',
        component: () => import('pages/features/detail.vue'),
        children: [
          {
            name: 'FeatureOverview',
            path: '',
            component: () => import('pages/features/common/featureOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default feature_routes
