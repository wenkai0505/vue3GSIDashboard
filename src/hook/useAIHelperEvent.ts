import { watchEffect, onMounted, onBeforeUnmount } from "vue"
import { storeToRefs } from "pinia"
import { useSiteStore } from "src/stores/siteStore"
import { useAIHelperStore } from "src/stores/aiHelperStore"
import { injectStrict } from "src/utils/injectTyped"
import { EventBusKey } from "src/symbols"
import { AI_HELPER_EVENT, AI_HELPER_EVENT_ROUTES, AI_HELPER_STATUS } from "src/utils/constants"
import * as Response from "src/api/response.type"

interface IMessage {
  type: "event"
  data: Response.AIHelperEvent
}

type AIHelperEventRoute = () => void

export function useAIHelperEvent() {
  const siteStore = useSiteStore()
  const eventbus = injectStrict(EventBusKey)
  const aiHelperStore = useAIHelperStore()
  const {
    iframeOrigin,
    iframeUrl,
    isAIHelperShow,
    isAIHelperIframeShow,
    isAIHelperReady,
    aiHelperNoGreetingsYet,
    aiHelperIframeRef,
    aiHelperEventRouteIndex
  } = storeToRefs(aiHelperStore)

  const aiHelperEventRoutes: Record<AI_HELPER_EVENT_ROUTES.Enums, AIHelperEventRoute[]> = {
    [AI_HELPER_EVENT_ROUTES.Enums.MEMBER_MANAGEMENT]: [
      () => postAIHelperIframeEvent({ event: AI_HELPER_EVENT.Enums.MEMBER_MANAGE })
    ],
    [AI_HELPER_EVENT_ROUTES.Enums.GIFT_DDETAILS_LIST]: [
      () => postAIHelperIframeEvent({ event: AI_HELPER_EVENT.Enums.GIFT_DETAIL })
    ],
    [AI_HELPER_EVENT_ROUTES.Enums.PRODUCT_MANAGE]: [
      () => postAIHelperIframeEvent({ event: AI_HELPER_EVENT.Enums.PRODUCT_MANAGE })
    ]
  }

  function postAIHelperIframeEvent(data: Response.AIHelperEvent) {
    if (
      isAIHelperShow.value &&
      aiHelperIframeRef.value &&
      aiHelperIframeRef.value.contentWindow &&
      iframeOrigin.value &&
      data.event
    ) {
      if (!isAIHelperIframeShow.value) {
        isAIHelperIframeShow.value = true
      }

      const message: IMessage = {
        type: "event",
        data
      }

      aiHelperIframeRef.value?.contentWindow?.postMessage(message, iframeOrigin.value)

      if (data.event === AI_HELPER_EVENT.Enums.GREETING) {
        aiHelperNoGreetingsYet.value = false
      }
    }
  }

  function closeAIHelper() {
    isAIHelperShow.value = false
    isAIHelperIframeShow.value = false
  }

  function handleAIHelperRouteEvent(routeKey: AI_HELPER_EVENT_ROUTES.Enums) {
    if (!isAIHelperReady.value) {
      setTimeout(() => {
        handleAIHelperRouteEvent(routeKey)
      }, 1000)
      return
    }
    const events = aiHelperEventRoutes[routeKey]
    if (!events?.length) return

    const index = aiHelperEventRouteIndex.value.get(routeKey) ?? 0

    try {
      events[index]()
    } catch (err) {
      console.error(`執行 ${routeKey} 的事件失敗`, err)
    }

    const nextIndex = (index + 1) % events.length
    aiHelperEventRouteIndex.value.set(routeKey, nextIndex)
  }

  function handleAIHelperIframeMessage(event: MessageEvent) {
    if (!iframeOrigin.value || event.origin !== iframeOrigin.value) return

    const data = event.data
    console.log("handleAIHelperIframeMessage", data)
    if (data?.status === AI_HELPER_STATUS.Enums.CONNECTED && data?.type === AI_HELPER_EVENT.Enums.ASSISTANT_READY) {
      isAIHelperReady.value = true
    }

    if (data?.status === AI_HELPER_STATUS.Enums.COMPLETE && data?.type === AI_HELPER_EVENT.Enums.COMPLETE_GIFT_DETAIL) {
      eventbus.emit("handleAIAddGiftDetail", data.data)
    }
  }

  // API開關 + 登入才顯示
  watchEffect(async () => {
    if (siteStore.bo_ai_helper) {
      isAIHelperShow.value = true
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true })
      } catch {}
      return
    }

    closeAIHelper()
  })

  watchEffect(() => {
    if (isAIHelperShow.value && aiHelperNoGreetingsYet.value && isAIHelperReady.value) {
      const data: Response.AIHelperEvent = {
        event: AI_HELPER_EVENT.Enums.GREETING
      }

      postAIHelperIframeEvent(data)
    }
  })

  onMounted(() => {
    window.addEventListener("message", handleAIHelperIframeMessage)

    eventbus.on("handleAIHelperEvent", async (data) => {
      if (data) {
        postAIHelperIframeEvent(data)
      }
    })
  })

  onBeforeUnmount(() => {
    window.removeEventListener("message", handleAIHelperIframeMessage)
  })

  return {
    /** iframe 網域 */
    iframeOrigin,

    /** iframe url */
    iframeUrl,

    /** 是否顯示 AI 銷售助手 */
    isAIHelperShow,

    /** 是否顯示 AI 銷售助手 iframe  */
    isAIHelperIframeShow,

    /** 銷售助手是否連線完成 */
    isAIHelperReady,

    /** iframe vue ref */
    aiHelperIframeRef,

    /** 尚未問候 */
    aiHelperNoGreetingsYet,

    /** 發射 event 給 iframe */
    postAIHelperIframeEvent,

    /** 關閉 AI 銷售助手 */
    closeAIHelper,

    /** 各頁面需要觸發的 AI 銷售助手事件 */
    handleAIHelperRouteEvent
  }
}
