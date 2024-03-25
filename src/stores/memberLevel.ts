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
        name: "",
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
      this.initCurrencyValue()
    },
    initCurrencyValue() {
      const { enumToArray } = useCommon()
      const currencies: CURRENCY_TYPE.Enums[] = enumToArray(CURRENCY_TYPE.Enums)
      currencies.forEach((e) => {
        this.memberLevelItem.promotion_valid_bet[e] = "0"
        this.memberLevelItem.promotion_bonus[e] = "0"
        this.memberLevelItem.promotion_birthday_bonus[e] = "0"
        this.memberLevelItem.promotion_deposit[e] = "0"
        this.memberLevelItem.total_withdraw_limit[e] = "0"
        this.memberLevelItem.withdraw_count[e] = "0"
        this.memberLevelItem.deposit_method[e] = null
        this.memberLevelItem.withdraw_method[e] = null
        this.memberLevelItem.single_withdraw_limit[e] = {
          min: "0",
          max: "0"
        }
      })
    }
  },
  persist: true
})
