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
