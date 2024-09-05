import { get, post, put, deleteData } from "@/utils/request"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { ERROR_CODE, CURRENCY_TYPE, PROMOTION_REWARD_TYPE, EVENT_TYPE } from "@/utils/constants"
import { useCommon } from "@/hook/useCommon"
import { usePromotionStore } from "@/stores/promotionStore"
import { useLanguageStore } from "src/stores/languageStore"
import type { I18nTab } from "@/api/response.type"
import { format } from "date-fns"

type i18nKeys = keyof I18nTab<undefined>
const store = usePromotionStore()
const languageStore = useLanguageStore()
const currentLanguageKey = languageStore.currentLanguageOption.i18nKey as i18nKeys

export const getCmsList = async (params: Request.GetCmsList) => {
  return get<Response.CmsList>("cms/list", params, { name: "getCmsList" })
}

export const getCmsDetail = async (id: number) => {
  return get<Response.GetPromotionDetail>(`cms/${id}`, null, { name: "getCmsDetail" })
}

export const updateCmsItemSort = async (params: Request.UpdateCmsItemSort) => {
  return put(`cms/sort/${params.id}`, params, { name: "updateCmsItemSort" })
}

export const updateCmsItemStatus = async (params: Request.UpdateCmsItemStatus) => {
  return put(`cms/enabled/${params.id}`, { enabled: params.enabled }, { name: "updateCmsItemStatus" })
}
// TODO
// export const AddPromotionItem = async (params: Request.AddPromotionItem) => {
//   const startDate = format(new Date(params.start_date), "yyyy-MM-dd")
//   const endDate = format(new Date(params.end_date), "yyyy-MM-dd")
//   return post(`promotions`, params, { name: "AddPromotionItem" })
// }
