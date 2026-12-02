import type { RouteRecordRaw } from 'vue-router'

import blog_routes from './blog-routes'
import gallery_routes from './gallery-routes'
import inquiry_routes from './inquiry-routes'
import course_routes from './course-routes'
import application_routes from './application-form-routes'
import feature_routes from './feature-routes'
import testimonial_routes from './testimonial-routes'
import settings_routes from './settings-routes'
import student_speaks from './student-speaks-routes'


const admin_routes: RouteRecordRaw[] = [
  {
    path: 'admin',
    name: 'Admin',
    // component: () => import('pages/website/WebsiteLayout.vue'),
    redirect: { name: 'BlogsList'},
    children: [
      ...blog_routes,
      ...gallery_routes,
      ...course_routes,
      ...application_routes,
      ...inquiry_routes,
      ...feature_routes,
      ...testimonial_routes,
      ...settings_routes,
      ...student_speaks,
    ],
  },
]

export default admin_routes
