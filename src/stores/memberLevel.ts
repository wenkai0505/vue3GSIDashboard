import { defineStore } from "pinia"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { useQueryStore } from "@/stores/queryStore"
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
        valid_bet_amount: {},
        deposit_amount: {},
        promotion_bonus: {},
        promotion_birthday_bonus: {},
        single_withdraw_limit: {},
        total_withdraw_limit: {},
        withdraw_count: {},
        deposit_method: {},
        withdraw_method: {},
        // 預寫 等後端api
        // 派發等級
        distribution_level: 0,
        // 晉級計算方式
        level_up_tags: 1,
        // 每日取款次數
        ratio: 0,
        // 存款方式設置
        depositBankList: [],
        depositElectronWalletList: [],
        depositThirdPayList: [],
        // 出款方式設置
        withdrawBankList: [],
        withdrawElectronWalletList: [],
        withdrawThirdPayList: []
      }
    },
    async initCurrencyValue() {
      const queryStore = useQueryStore()
      await queryStore.getCurrencyList()
      queryStore.currencyList.forEach((e) => {
        const key = CURRENCY_TYPE.Enums[e.value as CURRENCY_TYPE.Enums]
        if (!this.memberLevelItem.valid_bet_amount[key]) {
          this.memberLevelItem.valid_bet_amount[key] = "0"
        }
        if (!this.memberLevelItem.promotion_bonus[key]) {
          this.memberLevelItem.promotion_bonus[key] = "0"
        }
        if (!this.memberLevelItem.promotion_birthday_bonus[key]) {
          this.memberLevelItem.promotion_birthday_bonus[key] = "0"
        }
        if (!this.memberLevelItem.deposit_amount[key]) {
          this.memberLevelItem.deposit_amount[key] = "0"
        }
        if (!this.memberLevelItem.total_withdraw_limit[key]) {
          this.memberLevelItem.total_withdraw_limit[key] = "0"
        }
        if (!this.memberLevelItem.withdraw_count[key]) {
          this.memberLevelItem.withdraw_count[key] = "0"
        }
        if (!this.memberLevelItem.deposit_method[key]) {
          this.memberLevelItem.deposit_method[key] = "0"
        }
        if (!this.memberLevelItem.withdraw_method[key]) {
          this.memberLevelItem.withdraw_method[key] = "0"
        }
        if (!this.memberLevelItem.single_withdraw_limit[key]) {
          this.memberLevelItem.single_withdraw_limit[key] = {
            min: "0",
            max: "0"
          }
        }
      })
    },
    async copyMemberLevelItem(item: Response.MemberLevelItem) {
      console.log(item, "item")
      this.memberLevelItem.img = item.img
      this.memberLevelItem.lang = item.lang
      this.memberLevelItem.valid_bet_amount = item.valid_bet_amount
      this.memberLevelItem.promotion_bonus = item.promotion_bonus
      this.memberLevelItem.promotion_birthday_bonus = item.promotion_birthday_bonus
      this.memberLevelItem.deposit_amount = item.deposit_amount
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
