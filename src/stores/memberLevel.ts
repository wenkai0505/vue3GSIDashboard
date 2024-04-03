import { defineStore } from "pinia"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { useCommon } from "@/hook/useCommon"
import { CURRENCY_TYPE } from "@/utils/constants"

export const useMemberLevelStore = defineStore("memberLevelStore", {
  state: () => {
    return {
      memberLevelItem: {} as Request.AddMemberLevel
    }
  },
  actions: {
    initMemberLevelItem() {
      this.memberLevelItem = {
        remark: "",
        img: "",
        lang: {
          en: "",
          th: "",
          id: "",
          vi: "",
          "zh-cn": "",
          "zh-tw": ""
        },
        promotion_valid_bet: {},
        promotion_deposit: {},
        promotion_bonus: {},
        promotion_birthday_bonus: {},
        single_withdraw_limit: {},
        total_withdraw_limit: {},
        withdraw_count: {},
        deposit_method: {},
        withdraw_method: {}
      }
    },
    async initCurrencyValue(currencies: CURRENCY_TYPE.Enums[]) {
      currencies.forEach((e) => {
        if (!this.memberLevelItem.promotion_valid_bet[e]) {
          this.memberLevelItem.promotion_valid_bet[e] = "0"
        }
        if (!this.memberLevelItem.promotion_bonus[e]) {
          this.memberLevelItem.promotion_bonus[e] = "0"
        }
        if (!this.memberLevelItem.promotion_birthday_bonus[e]) {
          this.memberLevelItem.promotion_birthday_bonus[e] = "0"
        }
        if (!this.memberLevelItem.promotion_deposit[e]) {
          this.memberLevelItem.promotion_deposit[e] = "0"
        }
        if (!this.memberLevelItem.total_withdraw_limit[e]) {
          this.memberLevelItem.total_withdraw_limit[e] = "0"
        }
        if (!this.memberLevelItem.withdraw_count[e]) {
          this.memberLevelItem.withdraw_count[e] = "0"
        }
        if (!this.memberLevelItem.deposit_method[e]) {
          this.memberLevelItem.deposit_method[e] = "0"
        }
        if (!this.memberLevelItem.withdraw_method[e]) {
          this.memberLevelItem.withdraw_method[e] = "0"
        }
        if (!this.memberLevelItem.single_withdraw_limit[e]) {
          this.memberLevelItem.single_withdraw_limit[e] = {
            min: "0",
            max: "0"
          }
        }
      })
    },
    async copyMemberLevelItem(item: Response.MemberLevelItem) {
      this.memberLevelItem.img = item.img
      this.memberLevelItem.lang = item.lang
      this.memberLevelItem.promotion_valid_bet = item.promotion_valid_bet
      this.memberLevelItem.promotion_bonus = item.promotion_bonus
      this.memberLevelItem.promotion_birthday_bonus = item.promotion_birthday_bonus
      this.memberLevelItem.promotion_deposit = item.promotion_deposit
      this.memberLevelItem.single_withdraw_limit = item.single_withdraw_limit
      this.memberLevelItem.total_withdraw_limit = item.total_withdraw_limit
      this.memberLevelItem.withdraw_count = item.withdraw_count
      this.memberLevelItem.deposit_method = item.deposit_method
      this.memberLevelItem.withdraw_method = item.withdraw_method
      this.memberLevelItem.remark = item.remark
    }
  },
  persist: true
})
