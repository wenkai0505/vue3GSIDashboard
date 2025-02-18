import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { RECEIVE_STATUS, GIFT_TYPE } from "@/utils/constants"
import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"

//列表
export const getGiftDetailList = (params: Request.GetGiftDetailList) => {
  const payload = {
    member_account: params.memberAccount,
    currency_id: params.currency,
    type: params.giftType,
    status: params.receiveStatus,
    created_at_start: format(Number(params.start), "yyyy-MM-dd"),
    created_at_end: format(Number(params.end), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }
  return get<Response.GetGiftDetailList>("/gifts/list", payload, {
    name: "getGiftDetailList"
  })
}

//取消
export const updateGiftDetailStatus = (id: number) =>
  put<Response.GetGiftDetailList>(
    `/gifts/${id}`,
    {},
    {
      name: "updateGiftDetailStatus"
    }
  )

//檢查會員是否存在
export const MemberCheckAccount = (params: { member_account_list: [] }) =>
  post<Response.GiftQuota>("/gifts/members/exists", params, {
    name: "MemberCheckAccount"
  })

//單次派發
export const GiftDispatch = (params: Response.GiftQuota) =>
  post<Response.GiftQuota>("/gifts/events/dispatch", params, {
    name: "GiftDispatch",
    needToken: true
  })

//批次派發
export const GiftDispatchBatch = (params: Response.GiftQuota) =>
  post<Response.GiftQuota>("/gifts/events/dispatch/batch", params, {
    name: "GiftDispatchBatch",
    needToken: true
  })
