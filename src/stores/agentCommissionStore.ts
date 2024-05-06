import {
  EVENT_TYPE,
  CATEGORY_TYPE,
  PROMO_TIME,
  LANGUAGE_TYPE,
  PROMOTION_REWARD_TYPE,
  SETTLEMENT_CYCLE
} from "@/utils/constants"
import { defineStore } from "pinia"
import type * as Request from "@/api/request.type"

export const useAgentCommissionStore = defineStore("agentCommissionStore", {
  state: () => {
    return {
      commissionItem: {} as Request.UpdateAgentCommissionItem
    }
  },
  actions: {
    initCommissionItem() {
      this.commissionItem = {
        info: [
          {
            lang: LANGUAGE_TYPE.Enums.EN,
            title: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.TH,
            title: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.ID,
            title: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.VI,
            title: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.CN,
            title: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.TW,
            title: ""
          }
        ],
        member_ids: [],
        block_label_ids: [],
        member_levels: [],
        rebate_ratio: [],
        rebate_ratio_data: [],
        commission_limit: [{ currency: "AED", amount: 2 }],
        commission_limit_data: [],
        rewardType: PROMOTION_REWARD_TYPE.Enums.FixedAmount,
        settlement_type: SETTLEMENT_CYCLE.Enums.Daily,
        settlement_week: 1
      }
    }
  },
  persist: true
})
