import {
  EVENT_TYPE,
  CATEGORY_TYPE,
  PROMO_TIME,
  LANGUAGE_TYPE,
  PROMOTION_REWARD_TYPE,
  SETTLEMENT_CYCLE,
  BONUS_WALLET_TYPE
} from "@/utils/constants"
import { defineStore } from "pinia"
import type * as Request from "@/api/request.type"

export const useShareholderProxyStore = defineStore("shareholderProxyStore", {
  state: () => {
    return {
      proxyItem: {} as Request.UpdateShareholderProxyItem
    }
  },
  actions: {
    initProxyItem() {
      this.proxyItem = {
        settlement_switch: false,
        agent_details_entry: false,
        auto_payout: false,
        audit_rate: 0,
        info: [],
        label_ids: [],
        member_levels: [],
        settlement_type: SETTLEMENT_CYCLE.Enums.Daily,
        settlement_week: 1,
        levelData: [],
        accumulated_deposit: [],
        accumulated_valid_bet: [],
        commission_payout_cap: [],
        starting_commission_shareholder: 0,
        decreases_each_level: 0,
        rebate_settings: []
      }
    }
  },
  persist: true
})
