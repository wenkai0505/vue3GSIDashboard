<template>
  <span class="text-grey timer row">
    <span>{{ formattedDateTime }}</span>
    <span>{{ utcAppendString }}</span>
  </span>
</template>

<script lang="ts" setup>
  import { ref, onMounted, onUnmounted, computed } from "vue"
  import { useTimeZoneStore } from "@/stores/timezoneStore"
  import { useCommon } from "@/hook/useCommon"

  const { genTimeFormat } = useCommon()

  const timezoneStore = useTimeZoneStore()
  const formattedDateTime = ref("")

  const utcAppendString = computed(() => {
    if (timezoneStore.isClientTimezone) {
      return (
        `(GMT` + (timezoneStore.offsetHours >= 0 ? `+${timezoneStore.offsetHours}` : timezoneStore.offsetHours) + `)`
      )
    }
    return `(GMT+0)`
  })

  function updateDateTime() {
    formattedDateTime.value = genTimeFormat(new Date(), "yyyy-MM-dd HH:mm:ss")!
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
    span:first-child {
      text-align: start;
      width: 8.75rem;
    }
    span:last-child {
      width: 3.75rem;
    }
  }
</style>
