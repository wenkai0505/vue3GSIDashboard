import { computed } from "vue"
import { useUserInfoStore } from "src/stores/userInfoStore"

export function useUserInfo() {
  const userInfo = useUserInfoStore()

  const useAnibetGenetalAgents = ["anib"]
  const useAnibetAgents = ["anip", "samj"]
  const useAMUSEVIP = ["amusevip"]

  const isAnibetGeneralAgent = computed(() =>
    useAnibetGenetalAgents.includes(userInfo.generalAgentId.toLocaleLowerCase())
  )
  const isAnibetAgent = computed(() => useAnibetAgents.includes(userInfo.agentId.toLocaleLowerCase()))
  const isAMUSEVIP = computed(() => useAMUSEVIP.includes(userInfo.agentId.toLocaleLowerCase()))

  return {
    /** userInfo stroe */
    userInfo,

    /** 是否為anibet總代理 */
    isAnibetGeneralAgent,

    /** 是否為anibet代理 */
    isAnibetAgent,

    /** 是否為amusevip代理 */
    isAMUSEVIP
  }
}
