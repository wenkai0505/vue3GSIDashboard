import * as Constants from "@/utils/constants"
import { defineStore } from "pinia"
import { getSettings } from "@/api/common"
import type * as Response from "src/api/response.type"
import { LANGUAGE_TYPE } from "@/utils/constants"
import { useTimeZoneStore } from "src/stores/timezoneStore"
const { setUtcOffset } = useTimeZoneStore()

export const useSiteStore = defineStore("siteStore", {
  state: () => {
    return {
      boDefaultLang: "",
      boLangList: [] as Array<{ label: LANGUAGE_TYPE.Enums; value: number }>,
      langList: [] as Array<{ label: LANGUAGE_TYPE.Enums; value: number }>,
      agentType: Constants.AGENT_TYPE.Enums.Cash
    }
  },
  getters: {
    isCash: (state) => state.agentType === Constants.AGENT_TYPE.Enums.Cash,
    isCredit: (state) => state.agentType === Constants.AGENT_TYPE.Enums.Credit,
    boLangLabels: (state) => state.boLangList.map((e) => e.label)
  },
  actions: {
    async getSettings() {
      const { data } = await getSettings()
      if (!data) {
        this.boLangList.length = 0
        return
      }

      // 處理語系清單資料
      this.boLangList = []
      let boLanguages: string[] = []
      try {
        boLanguages = data.bo_language ? JSON.parse(data.bo_language) : []
      } catch (e) {}

      this.boLangList = boLanguages.map((lang: string, index: number) => {
        return { label: lang as LANGUAGE_TYPE.Enums, value: index }
      })

      // 處理語系清單資料
      this.langList = []
      let languages: string[] = []
      try {
        languages = data.language ? JSON.parse(data.language) : []
      } catch (e) {}

      this.langList = languages.map((lang: string, index: number) => {
        return { label: lang as LANGUAGE_TYPE.Enums, value: index }
      })

      // 處理代理制度資料
      this.agentType = data.agent_type
      setUtcOffset(data.utc_offset)
    },
    async updateSiteSetting(data: Response.GetSettings) {
      if (!data) {
        this.boLangList.length = 0
        return
      }
      this.boDefaultLang = data.bo_default_language || ""
      // 處理語系清單資料
      this.boLangList = []
      let boLanguages: string[] = []
      try {
        boLanguages = data.bo_language ? JSON.parse(data.bo_language) : []
      } catch (e) {}

      this.boLangList = boLanguages.map((lang: string, index: number) => {
        return { label: lang as LANGUAGE_TYPE.Enums, value: index }
      })

      // 處理語系清單資料
      this.langList = []
      let languages: string[] = []
      try {
        languages = data.language ? JSON.parse(data.language) : []
      } catch (e) {}

      this.langList = languages.map((lang: string, index: number) => {
        return { label: lang as LANGUAGE_TYPE.Enums, value: index }
      })

      // 處理代理制度資料
      this.agentType = data.agent_type
      setUtcOffset(data.utc_offset)
    }
  },
  persist: false
})
