import { defineStore } from "pinia"
import type * as Request from "@/api/request.type"

export const useCommissionStore = defineStore("commissionStore", {
  state: () => {
    return {
      commissionItem: {} as Request.GetCommissionSettingList
    }
  },
  actions: {
    initCommissionItem() {
      this.commissionItem = {
        titles: [],
        period_type: 1,
        audit_rate: 0,
        dispatch_type: 1,
        days_of_week: 0,
        distribution_threshold: [],
        dispatch_amount_limit: [],
        level_ids: [],
        label_ids: [],
        rebate_rate_config: [],
        start_at: "",
        end_at: ""
      }
    }
  },
  persist: true
})
