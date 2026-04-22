<script setup lang="ts">
const contentText = ref('')
onMounted(() => {
  const sse = new EventSource('/api/hello')
  sse.addEventListener('message', (e) => {
    contentText.value += JSON.parse(e.data)
  })
})
</script>

<template>
  <div
    class="flex-center h-dvh w-dvw text-xl leading-10 whitespace-pre-wrap text-red-600 select-none"
  >
    <p class="min-w-92">{{ contentText }}</p>
  </div>
</template>
