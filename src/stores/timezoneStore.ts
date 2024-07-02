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
  getters: {
    isUTC0Timezone(): boolean {
      return this.timezone === REPORT_TIMEZONE_TYPE.Enums.UTC0
    },
    isClientTimezone(): boolean {
      return this.timezone === REPORT_TIMEZONE_TYPE.Enums.Client
    }
  },
  persist: {
    storage: sessionStorage
  }
})
