import { defineStore } from "pinia"
import type * as Request from "@/api/request.type"
import { BONUS_WALLET_TYPE } from "@/utils/constants"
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
        end_at: "",
        wallet_type: BONUS_WALLET_TYPE.Enums.GENERALLY
      }
    }
  },
  persist: true
})
