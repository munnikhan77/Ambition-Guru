import type { RouteRecordRaw } from 'vue-router'

import course_category_routes from './course-category-routes'

const course_routes: RouteRecordRaw[] = [
  {
    path: 'courses',
    name: 'Courses',
    component: () => import('pages/course/CourseLayout.vue'),
    redirect: { name: 'CourseList' },
    children: [
      {
        path: '',
        name: 'CourseList',
        component: () => import('pages/course/index.vue'),
      },
      {
        path: 'add',
        name: 'CourseAdd',
        component: () => import('pages/course/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'CourseEdit',
        component: () => import('pages/course/edit.vue'),
      },
      {
        path: ':id',
        name: 'CourseDetail',
        component: () => import('pages/course/detail.vue'),
        children: [
          {
            name: 'CourseOverview',
            path: '',
            component: () => import('pages/course/common/courseOverview.vue'),
          },
        ],
      },
      ...course_category_routes,
    ],
  },
]

export default course_routes
