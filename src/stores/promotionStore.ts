import { DISTRIBUTION_STATUS } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/promotion"
import { defineStore } from "pinia"
import type { generalPromotionListItem, GetPromotionList, GetPromotionReviewList } from "@/api/response.type"
import { date } from "quasar"

export const usePromotionStore = defineStore("promotionStore", {
  state: () => {
    return {
      promotionList: [] as GetPromotionList,
      promotionItem: {} as generalPromotionListItem,
      promotionReviewList: [] as GetPromotionReviewList,
      count: 0
    }
  },
  actions: {
    initPromotionList() {
      if (this.promotionList.length === 0) {
        this.promotionList = fakeData.promotionList
      }
    },
    removePromotionListById(id: number) {
      if (id) {
        this.promotionList = this.promotionList.filter((item) => item.id !== id)
      }
    },
    setPromotionList(list: GetPromotionList) {
      this.promotionList = list
    },
    initPormotionItem() {
      const timeStamp = Date.now()
      const today = date.formatDate(timeStamp, "YYYY-MM-DD")
      const tomorrowTimeStamp = date.addToDate(timeStamp, { days: 1 })
      const tomorrow = date.formatDate(tomorrowTimeStamp, "YYYY-MM-DD")
      this.promotionItem = {
        id: 0,
        event_info: {
          english: {
            event_name: "",
            img_url: "",
            description: ""
          },
          thai: {
            event_name: "",
            img_url: "",
            description: ""
          },
          india: {
            event_name: "",
            img_url: "",
            description: ""
          },
          vietnam: {
            event_name: "",
            img_url: "",
            description: ""
          },
          simple: {
            event_name: "",
            img_url: "",
            description: ""
          },
          traditional: {
            event_name: "",
            img_url: "",
            description: ""
          }
        },
        event_type: 1,
        distribution_type: 1,
        event_start: today,
        event_end: tomorrow,
        currency: [],
        active: true,
        rewardType: 1,
        promoTime: 1,
        frentEndDisplay: true,
        auditMultiple: 1,
        blockDepositTags: [],
        blockWithdrawalTags: [],
        blockPromotionTags: [],
        memberLevelTags: [],
        bankCardTags: [],
        electronicWallet: [],
        thirdPayment: [],
        singleDepositThreshold: {
          PHP: { money: 1 },
          KVND: { money: 1 },
          SGD: { money: 1 },
          MYR: { money: 1 },
          CNY: { money: 1 },
          THB: { money: 1 },
          USD: { money: 1 },
          KRW: { money: 1 },
          HKD: { money: 1 },
          IDR: { money: 1 }
        },
        promotionAmount: {
          PHP: { money: 1, multiple: 10, max: "" },
          KVND: { money: 1, multiple: 10, max: "" },
          SGD: { money: 1, multiple: 10, max: "" },
          MYR: { money: 1, multiple: 10, max: "" },
          CNY: { money: 1, multiple: 10, max: "" },
          THB: { money: 1, multiple: 10, max: "" },
          USD: { money: 1, multiple: 10, max: "" },
          KRW: { money: 1, multiple: 10, max: "" },
          HKD: { money: 1, multiple: 10, max: "" },
          IDR: { money: 1, multiple: 10, max: "" }
        }
      }
    },
    async initAddPormotionItem() {
      await this.initPormotionItem()
      const promotionListLength = this.promotionList.length
      let promotionId = 1
      if (promotionListLength > 0) {
        promotionId = this.promotionList[promotionListLength - 1].id + 1
      }
      this.promotionItem.id = promotionId
    },
    formatPromotionItem(item: generalPromotionListItem) {
      this.promotionItem = item
    },
    updatePromotionItem(item: generalPromotionListItem) {
      this.promotionList = this.promotionList.map((e) => {
        if (e.id === item.id) {
          return item
        } else {
          return e
        }
      })
    },
    addPromotionList() {
      this.promotionList.push(this.promotionItem)
    },
    initPromotionReviewList() {
      if (this.promotionReviewList.length === 0) {
        this.promotionReviewList = fakeData.promotionReviewList
      }
    },
    distributePromotion(id: number) {
      if (id) {
        this.promotionReviewList = this.promotionReviewList.map((e) => {
          if (e.id === id) {
            e.status = DISTRIBUTION_STATUS.Enums.Distributed
          }
          return e
        })
      }
    },
    rejectPromotion(id: number) {
      if (id) {
        this.promotionReviewList = this.promotionReviewList.map((e) => {
          if (e.id === id) {
            e.status = DISTRIBUTION_STATUS.Enums.Reject
          }
          return e
        })
      }
    }
  },
  persist: true
})
