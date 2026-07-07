import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const course_category_routes: RouteRecordRaw[] = [
  {
    path: 'categories',
    name: 'CourseCategories',
    component: RouterView,
    redirect: { name: 'CourseCategoryList' },
    children: [
      {
        path: '',
        name: 'CourseCategoryList',
        component: () => import('pages/courseCategory/index.vue'),
      },
      {
        path: 'add',
        name: 'CourseCategoryAdd',
        component: () => import('pages/courseCategory/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'CourseCategoryEdit',
        component: () => import('pages/courseCategory/edit.vue'),
      },
      {
        path: ':id',
        name: 'CourseCategoryDetail',
        component: () => import('pages/courseCategory/detail.vue'),
      },
    ],
  },
]

export default course_category_routes
