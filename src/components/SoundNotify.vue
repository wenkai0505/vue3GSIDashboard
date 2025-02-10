<template>
  <div>
    <q-btn @click="toggleNotification" :ripple="false" round flat color="grey">
      <q-icon v-if="notificationStatus" name="notifications" size="sm" />
      <q-icon v-else name="notifications_off" size="sm" />
    </q-btn>
    <audio ref="audioRef" :src="getAudioSrc()"></audio>
  </div>
</template>

<script setup lang="ts">
  import { getPendingTransactions } from "@/api/common"
  import { onMounted, ref, watch } from "vue"
  import { useLanguageStore } from "src/stores/languageStore"
  import zhAudio from "src/assets/audio/zh.mp3"
  import enAudio from "src/assets/audio/en.mp3"
  import { useRoute } from "vue-router"

  const route = useRoute()
  const audioRef = ref()
  const notificationStatus = ref(true)
  const languageStore = useLanguageStore()
  let audioTiimer: any
  // const timerSec = 5 * 60 * 1000
  const timerSec = 5000

  const toggleNotification = () => {
    notificationStatus.value = !notificationStatus.value
  }

  const getAudioSrc = () => {
    if (languageStore.currentLanguage.includes("zh")) {
      return zhAudio
    } else {
      return enAudio
    }
  }

  const start = () => {
    audioTiimer = setInterval(getNotification, timerSec)
  }

  const cancel = () => {
    clearInterval(audioTiimer)
  }

  const getNotification = async () => {
    const currentRoute = route.name?.toString()

    if (!currentRoute?.includes("DepositAndwithdrawalManagement")) return
    const { data } = await getPendingTransactions()

    let count = 0
    if (currentRoute === "DepositAndwithdrawalManagementDepositList") {
      count = data.pending_deposit_count
    } else if (currentRoute === "DepositAndwithdrawalManagementDepositList") {
      count = data.pending_withdraw_count
    }

    if (count > 0) {
      audioRef.value.play()
    }
  }

  watch(
    () => notificationStatus.value,
    (value) => {
      if (value) {
        start()
      } else {
        cancel()
      }
    }
  )

  onMounted(async () => {
    start()
  })
</script>
