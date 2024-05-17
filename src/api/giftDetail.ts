import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { RECEIVE_STATUS, GIFT_TYPE } from "@/utils/constants"
import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"

//列表
export const getGiftDetailList = (params: Request.GetGiftDetailList) => {
  const payload = {
    account: params.memberAccount,
    currency_id: params.currency,
    gift_type: params.giftType,
    receive_status: params.receiveStatus,
    start_date: format(Number(params.start), "yyyy-MM-dd"),
    end_date: format(Number(params.end), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }
  return get<Response.GetGiftDetailList>("/gift/list", payload, {
    name: "getGiftDetailList"
  })
}
//詳情
export const getGiftDetail = (id: number) =>
  get<Response.GetGiftDetailList>(
    `/gift/${id}`,
    {},
    {
      name: "getGiftDetail"
    }
  )

//取消
export const updateGiftDetailStatus = (id: number) =>
  put<Response.GetGiftDetailList>(
    `/gift/${id}`,
    {},
    {
      name: "updateGiftDetailStatus"
    }
  )

//假資料
export const getGiftDetailListFake = async (params: Request.GetGiftDetailList) => {
  const fakeRes: Response.BaseResponse<Response.GetGiftDetailList> = {
    code: 0,
    msg: "",
    data: [
      {
        id: 1,
        gift_type: GIFT_TYPE.Enums.LevelUp,
        account: "Eric",
        receive_status: RECEIVE_STATUS.Enums.received,
        created_at: "2023-08-10 13:59:01",
        time: "2023-08-10 13:59:01"
      },
      {
        id: 2,
        gift_type: GIFT_TYPE.Enums.Birthday,
        account: "Tom",
        receive_status: RECEIVE_STATUS.Enums.unaccalimed,
        created_at: "2023-08-10 13:59:01",
        time: "2023-08-10 13:59:01"
      }
    ]
  }

  return await fakeRes
}
