import { defineStore } from "pinia"
import { REPORT_TIMEZONE_TYPE } from "@/utils/constants"

export const useTimeZoneStore = defineStore("timezoneStore", {
  state: () => {
    return {
      timeZone: REPORT_TIMEZONE_TYPE.Enums.Client,
      timeZoneOffset: 0
    }
  },
  actions: {
    setTimeZone(data: REPORT_TIMEZONE_TYPE.Enums) {
      this.timeZone = data
    },
    setTimeZoneOffset(data: number) {
      this.timeZoneOffset = data
    }
  },
  getters: {
    isUTC0Timezone(): boolean {
      return this.timeZone === REPORT_TIMEZONE_TYPE.Enums.UTC0
    },
    isClientTimezone(): boolean {
      return this.timeZone === REPORT_TIMEZONE_TYPE.Enums.Client
    }
  },
  persist: {
    storage: sessionStorage
  }
})
