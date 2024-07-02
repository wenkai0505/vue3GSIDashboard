import * as Constants from "@/utils/constants"
import { defineStore } from "pinia"
import { getSettings } from "@/api/common"
import { LANGUAGE_TYPE } from "@/utils/constants"
import { useTimeZoneStore } from "src/stores/timezoneStore"
const { setTimeZoneOffset } = useTimeZoneStore()

export const useSiteStore = defineStore("siteStore", {
  state: () => {
    return {
      langList: [] as Array<{ label: LANGUAGE_TYPE.Enums; value: number }>,
      agentType: Constants.AGENT_TYPE.Enums.Cash
    }
  },
  getters: {
    isCash: (state) => state.agentType === Constants.AGENT_TYPE.Enums.Cash,
    isCredit: (state) => state.agentType === Constants.AGENT_TYPE.Enums.Credit
  },
  actions: {
    async getSettings() {
      const { data } = await getSettings()

      if (!data) {
        this.langList.length = 0
        return
      }

      // 處理語系清單資料
      this.langList = []
      let languages: string[] = []
      try {
        languages = data.bo_language ? JSON.parse(data.bo_language) : []
      } catch (e) {}

      this.langList = languages.map((lang: string, index: number) => {
        return { label: lang as LANGUAGE_TYPE.Enums, value: index }
      })

      // 處理代理制度資料
      this.agentType = data.agent_type
      setTimeZoneOffset(data.time_zone_offset)
    }
  },
  persist: false
})
