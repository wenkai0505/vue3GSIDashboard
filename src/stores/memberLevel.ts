import { defineStore } from "pinia"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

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
    }
  },
  persist: true
})
