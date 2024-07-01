import { defineStore } from "pinia"
import { REPORT_TIMEZONE_TYPE } from "@/utils/constants"

export const useTimezoneStore = defineStore("timezoneStore", {
  state: () => {
    return {
      timezone: REPORT_TIMEZONE_TYPE.Enums.Client
    }
  },
  actions: {
    async setTimezone(data: REPORT_TIMEZONE_TYPE.Enums) {
      this.timezone = data
    }
  },
  persist: {
    storage: sessionStorage
  }
})
