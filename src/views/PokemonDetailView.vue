<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-4">Pokemon Detail</h1>
    <p>Pokemon ID: {{ id }}</p>
    <p class="text-gray-600">Detail view implementation coming soon...</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  id: string
}

defineProps<Props>()
</script>