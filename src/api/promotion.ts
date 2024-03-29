import { get, post, put, deleteData } from "@/utils/request"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { ERROR_CODE, CURRENCY_TYPE, PROMOTION_REWARD_TYPE } from "@/utils/constants"
import { useCommon } from "@/hook/useCommon"
import { usePromotionStore } from "@/stores"
import { useLanguageStore } from "src/stores/languageStore"
import type { I18nTab } from "@/api/response.type"
import { format } from "date-fns"

type i18nKeys = keyof I18nTab<undefined>
const store = usePromotionStore()
const languageStore = useLanguageStore()
const currentLanguageKey = languageStore.currentLanguageOption.i18nKey as i18nKeys

export const getPromotionList = async (params: Request.GetPromotionList) => {
  const { genTimeFormat } = useCommon()
  const payload: Request.GetPromotionList = {
    title: params.title,
    type: params.type,
    currency_id: params.currency,
    enable: params.enable,
    start_date: genTimeFormat(params.start as number, "yyyy-MM-dd"),
    end_date: genTimeFormat(params.end as number, "yyyy-MM-dd")
  }
  return get<Response.BaseList<Response.GetPromotionList>>("promotions/list", payload, { name: "getPromotionList" })
}

export const getPromotionDetail = async (id: number) => {
  return get<Response.GetPromotionDetail>(`promotions/${id}`, null, { name: "getPromotionDetail" })
}

export const updatePromotionItemStatus = async (params: Request.UpdatePromotionItemStatus) => {
  return put(`promotions/${params.id}/enabled`, params, { name: "updatePromotionItemStatus" })
}

export const updatePromotionItem = async (params: Request.UpdatePromotionItem) => {
  const startDate = format(new Date(params.start_date), "yyyy-MM-dd")
  const endDate = format(new Date(params.end_date), "yyyy-MM-dd")
  const payload: Request.UpdatePromotionItem = {
    type: params.type,
    category: params.category,
    offer_type: params.offer_type,
    show: params.show,
    start_date: startDate,
    end_date: endDate,
    allow_same_ip: params.allow_same_ip,
    auto_payout: params.auto_payout,
    audit_rate: parseFloat(params.audit_rate as any as string),
    info: params.info,
    block_label_ids: params.block_label_ids,
    member_levels: params.member_levels,
    reward: params.reward
  }
  payload.reward = params.reward.map((e) => {
    const rewardObj: Request.PromotionRewardItem = {
      currency: e.currency,
      amount: parseFloat(e.amount as any as string),
      condition: parseFloat(e.condition as any as string),
      type: params.rewardType as PROMOTION_REWARD_TYPE.Enums
    }
    if (e.limit !== "") {
      rewardObj.limit = parseFloat(e.limit as any as string)
    }
    return rewardObj
  })
  return put(`promotions/${params.id}`, payload, { name: "updatePromotionItem" })
}

export const deletePromotionItem = async (id: number) => {
  return deleteData(`promotions/${id}`, null, { name: "deletePromotionItem" })
}

export const AddPromotionItem = async (params: Request.AddPromotionItem) => {
  const startDate = format(new Date(params.start_date), "yyyy-MM-dd")
  const endDate = format(new Date(params.end_date), "yyyy-MM-dd")
  const payload: Request.AddPromotionItem = {
    type: params.type,
    category: params.category,
    offer_type: params.offer_type,
    show: params.show,
    start_date: startDate,
    end_date: endDate,
    allow_same_ip: params.allow_same_ip,
    auto_payout: params.auto_payout,
    audit_rate: parseFloat(params.audit_rate as any as string),
    info: params.info,
    block_label_ids: params.block_label_ids,
    member_levels: params.member_levels,
    reward: params.reward
  }
  payload.reward = params.reward.map((e) => {
    const rewardObj: Request.PromotionRewardItem = {
      currency: e.currency,
      amount: parseFloat(e.amount as any as string),
      condition: parseFloat(e.condition as any as string),
      type: params.rewardType as PROMOTION_REWARD_TYPE.Enums
    }
    if (e.limit !== "") {
      rewardObj.limit = parseFloat(e.limit as any as string)
    }
    return rewardObj
  })
  return post(`promotions`, payload, { name: "AddPromotionItem" })
}

export const getPromotionReviewList = async (params: Request.GetPromotionList) => {
  const { start, end, currency, eventName, eventType, distributionStatus, offset, size } = params
  let fakeList: Response.GetPromotionReviewList = store.promotionReviewList

  const fakeRes: Response.BaseResponse<Response.GetPromotionReviewList> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (start && end) {
    fakeList = fakeList.filter((item) => {
      const settleStart = new Date(item.settle_start).getTime()
      const settleEnd = new Date(item.settle_end).getTime()
      return start <= settleEnd && settleStart <= end
    })
  }

  if (currency) {
    fakeList = fakeList.filter((item) => item.currency === currency)
  }
  if (eventName) {
    fakeList = fakeList.filter((item) => item.event_name.includes(eventName))
  }
  if (eventType) {
    fakeList = fakeList.filter((item) => item.event_type === eventType)
  }

  if (distributionStatus) {
    fakeList = fakeList.filter((item) => item.status === distributionStatus)
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
