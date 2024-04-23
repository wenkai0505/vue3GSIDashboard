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

export const usePromotionStore = defineStore("promotionStore", {
  state: () => {
    return {
      promotionItem: {} as Request.UpdatePromotionItem
    }
  },
  actions: {
    initPormotionItem() {
      this.promotionItem = {
        type: EVENT_TYPE.Enums.DepositBonus,
        category: CATEGORY_TYPE.Enums.NewMember,
        offer_type: PROMO_TIME.Enums.Once,
        show: false,
        start_date: "",
        end_date: "",
        allow_same_ip: true,
        auto_payout: false,
        audit_rate: 0,
        info: [
          {
            lang: LANGUAGE_TYPE.Enums.EN,
            title: "",
            content: "",
            image: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.TH,
            title: "",
            content: "",
            image: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.ID,
            title: "",
            content: "",
            image: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.VI,
            title: "",
            content: "",
            image: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.CN,
            title: "",
            content: "",
            image: ""
          },
          {
            lang: LANGUAGE_TYPE.Enums.TW,
            title: "",
            content: "",
            image: ""
          }
        ],
        block_label_ids: [],
        member_levels: [],
        reward: [],
        rewardType: PROMOTION_REWARD_TYPE.Enums.FixedAmount,
        settlement_type: SETTLEMENT_CYCLE.Enums.Daily,
        settlement_week: 1,
        game_type: [],
        product_code: [],
        levelData: [],
        choice_game_type: 1,
        show_component: true
      }
    }
  },
  persist: true
})
