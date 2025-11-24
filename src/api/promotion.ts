import { get, post, put, deleteData } from "@/utils/request"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import {
  ERROR_CODE,
  CURRENCY_TYPE,
  PROMOTION_REWARD_TYPE,
  EVENT_TYPE,
  SETTLEMENT_CYCLE,
  PRIZE_TYPE
} from "@/utils/constants"
import { useCommon } from "@/hook/useCommon"
import { usePromotionStore } from "@/stores/promotionStore"
import { useLanguageStore } from "src/stores/languageStore"
import type { I18nTab } from "@/api/response.type"

type i18nKeys = keyof I18nTab<undefined>
const store = usePromotionStore()
const languageStore = useLanguageStore()
const currentLanguageKey = languageStore.currentLanguageOption.i18nKey as i18nKeys

// 将货币ID转换为货币代码的函数
const getCurrencyCode = (currencyId: number): string => {
  const currencyEntries = Object.entries(CURRENCY_TYPE.Enums)
  const currencyEntry = currencyEntries.find(([key, value]) => value === currencyId)
  return currencyEntry ? currencyEntry[0] : "USD"
}

export const getPromotionList = async (params?: Request.GetPromotionList) => {
  console.log("params", params)
  const { genTimeFormat } = useCommon()
  const payload: Request.GetPromotionList = {
    title: params?.title ? params.title : undefined,
    type: params?.type ? params.type : undefined,
    currency_id: params?.currency ? params.currency : undefined,
    enable: params?.enable ? params.enable : undefined,
    wallet_type: params?.wallet_type,
    prize_type: params?.prizeType,
    start_date: genTimeFormat(params?.start as number, "yyyy-MM-dd", false),
    end_date: genTimeFormat(params?.end as number, "yyyy-MM-dd", false),
    offset: params?.offset,
    size: params?.size
  }
  if (!params?.enable && params?.enable !== undefined) {
    payload.enable = false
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
  console.log("params", params)
  const { genTimeFormat } = useCommon()
  const startDate = genTimeFormat(params?.start_date, "yyyy-MM-dd", false)
  const endDate = genTimeFormat(params?.end_date, "yyyy-MM-dd", false)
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
    reward: params.reward,
    payment_gateway: params.payment_gateway,
    prize_type: params.prize_type,
    wallet_type: params.wallet_type
  }
  if (params.type !== EVENT_TYPE.Enums.BetBonus) {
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
  } else {
    if (params.choice_game_type === 1) {
      payload.game_type = params.game_type
      payload.product_code = []
    } else {
      payload.product_code = params.product_code
      payload.game_type = []
    }
    payload.settlement_type = params.settlement_type
    if (params.settlement_week === SETTLEMENT_CYCLE.Enums.Daily) {
      payload.settlement_week = 0
    } else {
      payload.settlement_week = params.settlement_week
    }
    payload.reward = []

    params.levelData.forEach((item) => {
      item.currency.forEach((currency: any) => {
        //if (currency.condition !== "" || currency.amount !== "") {
        const rewardItem = {
          currency: currency.currency,
          condition: currency.condition !== "" ? parseFloat(currency.condition) : 0,
          amount: currency.amount !== "" ? parseFloat(currency.amount) : 0,
          level: item.level,
          type: params.rewardType as PROMOTION_REWARD_TYPE.Enums
        }
        payload.reward.push(
          rewardItem as {
            currency: string
            condition: number | string
            type: PROMOTION_REWARD_TYPE.Enums
            amount: number | string
            limit?: string | number | undefined
            level: number
          }
        )
        //}
      })
    })
  }
  if (params.prize_type === PRIZE_TYPE.Enums.FREE_GAME) {
    console.log("params.reward[0]", params.reward[0], params.reward[0].free_round_setting[0])

    const parseToUnixSeconds = (value: any): number => {
      if (typeof value === "number") return value
      if (value && typeof value === "object" && "dateTime" in value) {
        return Math.floor(new Date((value as any).dateTime).getTime() / 1000)
      }
      if (typeof value === "string") return Math.floor(new Date(value).getTime() / 1000)
      return 0
    }

    const freeRoundSetting = params.reward[0]?.free_round_setting?.[0]
    if (freeRoundSetting) {
      console.log("freeRoundSetting", freeRoundSetting)
      payload.reward[0] = {
        currency: getCurrencyCode(freeRoundSetting.currency_id),
        type: PROMOTION_REWARD_TYPE.Enums.FreeGame,
        condition: params.reward[0].condition || 0,
        amount: 0,
        free_round_setting: [
          {
            integration_id: freeRoundSetting.integration_id,
            currency_id: freeRoundSetting.currency_id,
            channel_code: freeRoundSetting.channel_code,
            product_code: freeRoundSetting.product_code,
            game_code: freeRoundSetting.game_code,
            bet_per_line: freeRoundSetting.bet_per_line || "0",
            begin_date: parseToUnixSeconds(freeRoundSetting.begin_date),
            end_date: parseToUnixSeconds(freeRoundSetting.end_date),
            rounds: freeRoundSetting.rounds,
            remark: freeRoundSetting.remark || "",
            total_bet_amount: freeRoundSetting.total_bet_amount || "0",
          }
        ]
      }
    }
  }

  return put(`promotions/${params.id}`, payload, { name: "updatePromotionItem" })
}

export const deletePromotionItem = async (id: number) => {
  return deleteData(`promotions/${id}`, null, { name: "deletePromotionItem" })
}

export const promotionSort = async (params: { sort_number: number; id: number }) => {
  return put(`/promotions/${params.id}/sort`, params)
}

export const AddPromotionItem = async (params: Request.AddPromotionItem) => {
  const { genTimeFormat } = useCommon()
  const startDate = genTimeFormat(params?.start_date, "yyyy-MM-dd", false)
  const endDate = genTimeFormat(params?.end_date, "yyyy-MM-dd", false)
  const payload: Request.AddPromotionItem = {
    type: params.type,
    category: params.category,
    offer_type: params.offer_type,
    show: params.show,
    prize_type: params.prize_type,
    start_date: startDate,
    end_date: endDate,
    allow_same_ip: params.allow_same_ip,
    auto_payout: params.auto_payout,
    audit_rate: parseFloat(params.audit_rate as any as string),
    info: params.info,
    block_label_ids: params.block_label_ids,
    member_levels: params.member_levels,
    reward: params.reward,
    payment_gateway: params.payment_gateway,
    wallet_type: params.wallet_type
  }
  if (params.prize_type === PRIZE_TYPE.Enums.FREE_GAME) {
    const parseToUnixSeconds = (value: any): number => {
      if (typeof value === "number") return value
      if (value && typeof value === "object" && "dateTime" in value) {
        return Math.floor(new Date((value as any).dateTime).getTime() / 1000)
      }
      if (typeof value === "string") return Math.floor(new Date(value).getTime() / 1000)
      return 0
    }

    const freeRoundSetting = params.reward[0]?.free_round_setting[0]
    if (freeRoundSetting) {
      console.log("freeRoundSetting", freeRoundSetting)
      payload.reward[0] = {
        currency: getCurrencyCode(freeRoundSetting.currency_id),
        type: PROMOTION_REWARD_TYPE.Enums.FreeGame,
        condition: params.reward[0].condition || 0,
        amount: 0,
        free_round_setting: [
          {
            integration_id: freeRoundSetting.integration_id,
            currency_id: freeRoundSetting.currency_id,
            channel_code: freeRoundSetting.channel_code,
            product_code: freeRoundSetting.product_code,
            game_code: freeRoundSetting.game_code,
            bet_per_line: freeRoundSetting.bet_per_line,
            total_bet_amount: freeRoundSetting.total_bet_amount,
            begin_date: parseToUnixSeconds(freeRoundSetting.begin_date),
            end_date: parseToUnixSeconds(freeRoundSetting.end_date),
            rounds: freeRoundSetting.rounds,
            remark: freeRoundSetting.remark || ""
          }
        ]
      }
    }
  }
  if (params.type !== EVENT_TYPE.Enums.BetBonus) {
    console.log("params", params)
    if (params.prize_type === PRIZE_TYPE.Enums.FREE_GAME) {
      payload.reward = params.reward
      payload.reward[0].free_round_setting[0].rounds = parseInt(payload.reward[0].free_round_setting[0].rounds)
    } else {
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
    }
  } else {
    console.log("params", params)
    if (params.choice_game_type === 1) {
      payload.game_type = params.game_type
      payload.product_code = []
    } else {
      payload.product_code = params.product_code
      payload.game_type = []
    }
    payload.settlement_type = params.settlement_type
    if (params.settlement_type === SETTLEMENT_CYCLE.Enums.Daily) {
      payload.settlement_week = 0
    } else {
      payload.settlement_week = params.settlement_week
    }
  }
  return post(`promotions`, payload, { name: "AddPromotionItem" })
}

export const getPromotionReviewList = async (params: Request.GetPromotionReviewList) => {
  const { genTimeFormat } = useCommon()
  const payload = {
    title: params.title,
    type: params.type,
    currency_id: params.currency,
    status: params.status,
    start_date: genTimeFormat(params.start as number, "yyyy-MM-dd", false),
    end_date: genTimeFormat(params.end as number, "yyyy-MM-dd", false),
    wallet_type: params.wallet_type,
    prize_type: params.prizeType,
    account: params.memberAccount,
    offset: params.offset,
    size: params.size
  }
  return get<Response.BaseList<Response.GetPromotionReviewList>>("promotions/review/list", payload, {
    name: "getPromotionReviewList"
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
