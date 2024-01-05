import { defineStore } from "pinia"
import { reactive } from "vue"
import * as Constants from "@/utils/constants"

export const useQueryStore = defineStore("queryStore", () => {
  /**
   * 暫時用來產假 enum 資料
   * @param enums
   * @returns <enums>[]
   */
  function genEnumToArray(enums) {
    return Object.values(enums).filter((v) => !isNaN(Number(v)))
  }

  const memberTag = reactive<{ list: number[] }>({
    list: []
  })

  const getMemberTag = () => {
    // 先重置清單
    memberTag.list.length = 0

    // 之後改成撈api取得會員標籤列表
    ;[1, 2, 3, 4, 5, 6].forEach((i) => {
      memberTag.list.push(i)
    })
  }

  const memberTagType = reactive<{ list: number[] }>({
    list: []
  })

  const getMemberTagType = () => {
    // 先重置清單
    memberTagType.list.length = 0

    // 之後改成撈api取得會員標籤類型列表
    genEnumToArray(Constants.MEMBER_TAG_TYPE.Enums).forEach((i) => {
      memberTagType.list.push(i)
    })
  }

  const memberLevel = reactive<{ list: number[] }>({
    list: []
  })

  const getMemberLevel = () => {
    // 先重置清單
    memberLevel.list.length = 0

    // 之後改成撈api取得會員層級列表
    genEnumToArray(Constants.MEMBER_LEVEL.Enums).forEach((i) => {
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
    genEnumToArray(Constants.QUOTA_TYPE.Enums).forEach((i) => {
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
    genEnumToArray(Constants.QUOTA_MODIFY_REASON.Enums).forEach((i) => {
      quotaModifyReasonList.list.push(i)
    })
  }

  return {
    memberTag,
    getMemberTag,
    memberTagType,
    getMemberTagType,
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
