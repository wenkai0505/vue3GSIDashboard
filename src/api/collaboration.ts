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

export const getCollaborationSetting = async (id: number) => {
  return get<Response.GetPromotionDetail>(`collaboration/settings`, null, { name: "getCollaborationSetting" })
}

export const updateCollaborationSetting = async (params: Request.UpdateCollaborationItem) => {
  /* const startDate = format(new Date(params.start_date), "yyyy-MM-dd")
  const endDate = format(new Date(params.end_date), "yyyy-MM-dd")*/
  const payload: Request.AddCollaborationItem = {
    content_settings: params.content_settings,
    basic_setting: {
      started_at: format(new Date(params.basic_setting.started_at), "yyyy-MM-dd HH:mm:ss").replace(" ", "T") + "Z",
      ended_at: format(new Date(params.basic_setting.ended_at), "yyyy-MM-dd HH:mm:ss").replace(" ", "T") + "Z",
      auto_payout: params.basic_setting.auto_payout,
      reward_type: params.basic_setting.reward_type,
      show: params.basic_setting.show,
      settlement_type: params.basic_setting.settlement_type,
      settlement_week: params.basic_setting.settlement_week,
      audit_rate: params.basic_setting.audit_rate,
      rebate: params.basic_setting.rebate,
      calculation_type: params.basic_setting.calculation_type
    },
    active_member_settings: params.active_member_settings,
    rebate_settings: params.levelData,
    product_settings: {
      game_type: params.game_type.filter((item) => item !== 0),
      product_ids: params.product_code.filter((item) => item !== 0)
    },
    label_settings: params.label_settings
  }

  return post(`collaboration/settings`, payload, { name: "updatePromotionItem" })
}

export const getCollaborationReviewList = async (params: Request.GetCollaborationReviewList) => {
  const { genTimeFormat } = useCommon()
  const payload = {
    title: params.title,
    type: params.type,
    currency_id: params.currency,
    status: params.status,
    start_date: genTimeFormat(params.start as number, "yyyy-MM-dd"),
    end_date: genTimeFormat(params.end as number, "yyyy-MM-dd"),
    wallet_type: params.wallet_type,
    account: params.memberAccount,
    offset: params.offset,
    size: params.size
  }
  return get<Response.BaseList<Response.GetCollaborationReviewList>>("collaboration/settlements", payload, {
    name: "getCollaborationReviewList"
  })
}

export const rejectPromotionReviewItem = async (id: number) => {
  return put(`promotions/review/${id}/reject`, undefined, { name: "rejectPromotionReviewItem" })
}

export const passPromotionReviewItem = async (id: number) => {
  return put(`promotions/review/${id}/pass`, undefined, { name: "passPromotionReviewItem" })
}

export const passPromotionReviewItemAll = async (id: number) => {
  //return put(`promotions/review/${id}/pass`, undefined, { name: "passPromotionReviewItem" })
}

// /v1/agent/promotions/review/1/reject
// /v1/agent/promotions/review/1/pass

export const getGatewayList = async (params: Request.GetPromotionGatewayList) => {
  const payload = {
    display: params.display
  }

  return get<Response.BaseList<Response.GetGatewayList>>("payment/gateway/list", payload, { name: "getGatewayList" })
}
