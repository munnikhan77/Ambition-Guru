import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'
import course_routes from './course-routes'

const student_speaks: RouteRecordRaw[] = [
  {
    path: 'studentSpeaks',
    name: 'StudentSpeaks',
    component: RouterView,
    redirect: { name: 'studentSpeaksList' },
    children: [
      {
        path: '',
        name: 'studentSpeaksList',
        component: () => import('pages/studentSpeaks/index.vue'),
      },
      {
        path: 'add',
        name: 'OurstudentSpeaksAdd',
        component: () => import('pages/studentSpeaks/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'OurstudentSpeaksEdit',
        component: () => import('pages/studentSpeaks/edit.vue'),
      },
      {
        path: ':id',
        name: 'OurstudentSpeaksDetail',
        component: () => import('pages/studentSpeaks/detail.vue'),
        children: [
          {
            name: 'StudentSpeaksOverview',
            path: '',
            component: () => import('pages/studentSpeaks/common/StudentSpeakOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default student_speaks
