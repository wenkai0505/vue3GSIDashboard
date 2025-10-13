import * as Constants from "@/utils/constants"
import { defineStore } from "pinia"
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
      agentType: Constants.AGENT_TYPE.Enums.Cash,
      is_bulk_data: 0,
      agent_code: "",
      bo_ai_helper: 0,
      product_v2_agent: ["dobt"],
      wallet_type_bonus_flag: false
    }
  },
  getters: {
    isCash: (state) => state.agentType === Constants.AGENT_TYPE.Enums.Cash,
    isCredit: (state) => state.agentType === Constants.AGENT_TYPE.Enums.Credit,
    boLangLabels: (state) => state.boLangList.map((e) => e.label)
  },
  actions: {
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
      this.bo_ai_helper = data.bo_ai_helper ? data.bo_ai_helper : 0
      ///const offset = (data.utc_offset || 0) / 60

      const offset = 345 / 60
      setUtcOffset(Number.isInteger(offset) ? offset : parseFloat(offset.toFixed(2)))

      this.is_bulk_data = data.is_bulk_data ? data.is_bulk_data : 0
      this.agent_code = data.agent_code ? data.agent_code : ""
      this.wallet_type_bonus_flag = data.wallet_type_bonus_flag
    }
  },
  persist: false
})
