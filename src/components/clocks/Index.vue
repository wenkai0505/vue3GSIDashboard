<template>
  <span class="text-grey timer">{{ formattedDateTime }}</span>
</template>

<script lang="ts" setup>
  import { ref, onMounted, onUnmounted } from "vue"
  import { useCommon } from "@/hook/useCommon"

  const { genTimeFormat } = useCommon()

  const formattedDateTime = ref("")

  function updateDateTime() {
    formattedDateTime.value = genTimeFormat(new Date(), "yyyy-MM-dd HH:mm:ss (z)")!
  }

  let timer: NodeJS.Timer | null

  onMounted(() => {
    updateDateTime()
    timer = setInterval(updateDateTime, 1000)
  })

  onUnmounted(() => {
    timer && clearInterval(timer)
  })
</script>

<style lang="scss" scoped>
  .timer {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
</style>
