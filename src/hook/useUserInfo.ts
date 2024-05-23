import { computed } from "vue"
import { useUserInfoStore } from "src/stores/userInfoStore"

export function useUserInfo() {
  const userInfo = useUserInfoStore()
  const useAnibetGenetalAgents = ["anbt", "SITS"]
  const useAnibetAgents = ["anbt", "NGSI"]

  const isAnibetGeneralAgent = computed(() => useAnibetGenetalAgents.includes(userInfo.generalAgentId))
  const isAnibetAgent = computed(() => useAnibetAgents.includes(userInfo.agentId))

  return {
    /** userInfo stroe */
    userInfo,

    /** 是否為anibet總代理 */
    isAnibetGeneralAgent,

    /** 是否為anibet代理 */
    isAnibetAgent
  }
}
