import type Echo from 'laravel-echo'

declare module '#app' {
  interface NuxtApp {
    $socket: Echo
  }
}