import {
  DISTRIBUTION_STATUS,
  EVENT_TYPE,
  CATEGORY_TYPE,
  PROMO_TIME,
  LANGUAGE_TYPE,
  PROMOTION_REWARD_TYPE
} from "@/utils/constants"
import { defineStore } from "pinia"
import type { generalPromotionListItem, GetPromotionList, GetPromotionReviewList } from "@/api/response.type"
import { date } from "quasar"
import type * as Request from "@/api/request.type"

export const usePromotionStore = defineStore("promotionStore", {
  state: () => {
    return {
      promotionItem: {} as Request.AddPromotionItem
    }
  },
  actions: {
    initPormotionItem() {
      // const timeStamp = Date.now()
      // const today = date.formatDate(timeStamp, "YYYY-MM-DD")
      // const tomorrowTimeStamp = date.addToDate(timeStamp, { days: 1 })
      // const tomorrow = date.formatDate(tomorrowTimeStamp, "YYYY-MM-DD")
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
        rewardType: PROMOTION_REWARD_TYPE.Enums.FixedAmount
      }
    },
    formatPromotionItem(item: generalPromotionListItem) {
      // this.promotionItem = item
    }
  },
  persist: true
})
