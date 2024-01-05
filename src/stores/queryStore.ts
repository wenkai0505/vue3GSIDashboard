import { defineStore } from "pinia"
import { reactive } from "vue"

export const useQueryStore = defineStore("queryStore", () => {
  const memberTag = reactive<{ list: number[] }>({
    list: []
  })

  const getMemberTag = () => {
    // 先重置清單
    memberTag.list.length = 0

    // 之後改成撈api取得標籤列表
    ;[1, 2, 3, 4, 5, 6].forEach((i) => {
      memberTag.list.push(i)
    })
  }

  const memberLevel = reactive<{ list: number[] }>({
    list: []
  })

  const getMemberLevel = () => {
    // 先重置清單
    memberLevel.list.length = 0

    // 之後改成撈api取得會員層級列表
    ;[1, 2, 3, 4, 5, 6].forEach((i) => {
      memberLevel.list.push(i)
    })
  }

  const currencyList = reactive<{ list: string[] }>({
    list: []
  })

  const getCurrencyList = () => {
    // 先重置清單
    currencyList.list.length = 0

    // 之後改成撈api取得幣別清單
    ;["TWD", "CNY", "JPY", "HKD"].forEach((i) => {
      currencyList.list.push(i)
    })
  }

  const quotaTypeList = reactive<{ list: number[] }>({
    list: []
  })

  const getQuotaTypeList = () => {
    // 先重置清單
    quotaTypeList.list.length = 0

    // 之後改成撈api取得額度調整類型的清單
    ;[0, 1, 2, 3, 4].forEach((i) => {
      quotaTypeList.list.push(i)
    })
  }

  const quotaModifyReasonList = reactive<{ list: number[] }>({
    list: []
  })

  const getQuotaModifyReasonList = () => {
    // 先重置清單
    quotaModifyReasonList.list.length = 0

    // 之後改成撈api取得額度調整類型的清單
    ;[1, 2, 3, 4].forEach((i) => {
      quotaModifyReasonList.list.push(i)
    })
  }

  return {
    memberTag,
    getMemberTag,
    memberLevel,
    getMemberLevel,
    currencyList,
    getCurrencyList,
    quotaTypeList,
    getQuotaTypeList,
    quotaModifyReasonList,
    getQuotaModifyReasonList
  }
})
