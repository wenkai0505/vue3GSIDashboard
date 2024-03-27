import { get, post, put, deleteData } from "@/utils/request"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { ERROR_CODE, CURRENCY_TYPE } from "@/utils/constants"
import { useCommon } from "@/hook/useCommon"
import { usePromotionStore } from "@/stores"
import { useLanguageStore } from "src/stores/languageStore"
import type { I18nTab } from "@/api/response.type"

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

export const updatePromotionItemStatus = async (params: Request.UpdatePromotionItemStatus) => {
  return put(`promotions/${params.id}/enabled`, params, { name: "updatePromotionItemStatus" })
}

export const updatePromotionItem = async (params: Request.UpdatePromotionItem) => {
  return put(`promotions/${params.id}`, params, { name: "updatePromotionItem" })
}

export const deletePromotionItem = async (id: number) => {
  return deleteData(`promotions/${id}`, null, { name: "deletePromotionItem" })
}

export const getPromotionReviewList = async (params: Request.GetPromotionList) => {
  const { start, end, currency, eventName, eventType, distributionStatus, offset, size } = params
  store.initPromotionReviewList()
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

export const getPromotionDetail = async (params: Request.GetMemberDetail) => {
  const { id } = params

  await store.initPromotionList()
  let fakeList: Response.GetPromotionList = store.promotionList

  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.generalPromotionListItem> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem[0] : undefined
  }

  return await fakeRes
}
