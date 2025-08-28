<template>
  <div>
    <q-btn @click="toggleNotification" :ripple="false" unelevated text-color="white" size="md" class="q-pa-sm sound">
      <q-icon v-if="notificationStatus" name="volume_up" />
      <q-icon v-else name="volume_off" />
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
  import { useNotifyStore } from "@/stores/notifyStore"
  import { useAIHelperEvent } from "@/hook/useAIHelperEvent"
  import { AI_HELPER_EVENT } from "@/utils/constants"

  const { updateNewPendingTransactions } = useNotifyStore()
  const { postAIHelperIframeEvent } = useAIHelperEvent()

  const audioRef = ref()
  const notificationStatus = ref(true)
  const languageStore = useLanguageStore()
  let audioTiimer: any
  const timerSec = 5 * 60 * 1000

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
    getNotification()
    audioTiimer = setInterval(getNotification, timerSec)
  }

  const cancel = () => {
    clearInterval(audioTiimer)

    try {
      audioRef.value.pause()
    } catch (error) {}
  }

  const getNotification = async () => {
    const { data } = await getPendingTransactions()

    if (data.pending_deposit_count > 0 || data.pending_withdraw_count > 0) {
      postAIHelperIframeEvent({ event: AI_HELPER_EVENT.Enums.DW_REVIEW })
      audioRef.value.play()
      updateNewPendingTransactions(true) // 更新狀態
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

<style lang="scss">
  .sound {
    border-radius: 8px;
    width: 26px;
    height: 26px;
    min-height: unset;
    background: rgba(148, 192, 254, 1) !important;
    i {
      font-size: 16px !important;
      line-height: 0px;
      height: unset !important;
    }
  }
</style>
