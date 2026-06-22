import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const course_routes: RouteRecordRaw[] = [
  {
    path: 'courses',
    name: 'Courses',
    component: RouterView,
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
    //   {
    //     path: ':id',
    //     name: 'InquiryDetail',
    //     component: () => import('pages/inquiry/detail.vue'),
    //     children: [
    //       {
    //         name: 'InquiryOverview',
    //         path: '',
    //         component: () => import('pages/inquiry/common/inquiryOverview.vue'),
    //       },
    //     ],
    //   },
    ],
  },
]

export default course_routes
