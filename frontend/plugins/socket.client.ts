import { defineNuxtPlugin } from '#app'
import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

declare global {
  interface Window {
    Pusher: typeof Pusher
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.client) {
    window.Pusher = Pusher

    const echo = new Echo({
      broadcaster: 'pusher',
      key: 'app-key',
      wsHost: 'wss2.sociair.com',
      wsPort: 443,
      forceTLS: true,
      encrypted: true,
      enabledTransports: ['ws', 'wss'],
      enableLogging: true,
      cluster: 'eu',
    })

    nuxtApp.provide('socket', echo)
  }
})