export default defineNuxtRouteMiddleware(async (to) => {
  if (!import.meta.client) return

  const tenantId = localStorage.getItem('tenantId')

  if (!tenantId) {
    if (!to.path.startsWith('/register')) {
      return navigateTo('/register', { replace: true })
    }
    return
  }

  const store = useRegistrationStore()
  const { currentStep } = storeToRefs(store);

  if (currentStep.value == 0) {
    await store.getCurrentStep(tenantId)
  }

  const step = currentStep.value ?? 0

  if (step == 0 && to.path != '/register') {
    return navigateTo('/register', { replace: true })
  }

  const target = `/register/${tenantId}`

  if (step > 0 && !to.path.startsWith(target)) {
    return navigateTo(target, { replace: true })
  }
})