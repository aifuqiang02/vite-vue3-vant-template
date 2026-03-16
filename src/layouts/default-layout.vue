<script setup lang="ts">
defineProps<{
  title?: string
  description?: string
}>()
</script>

<template>
  <div class="mobile-shell">
    <header class="mobile-shell__header">
      <p class="mobile-shell__eyebrow">Vite Vue3 Vant</p>
      <h1 class="mobile-shell__title">{{ title }}</h1>
      <p v-if="description" class="mobile-shell__description">{{ description }}</p>
    </header>

    <main class="mobile-shell__content">
      <slot />
    </main>
  </div>
</template>
