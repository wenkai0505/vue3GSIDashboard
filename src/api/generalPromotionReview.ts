import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getPromotionReviewList = async (params: Request.GetPromotionList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetPromotionReviewList = [
    {
      id: 1,
      settle_start: 1693295184381,
      settle_end: 1693295284381,
      event_type: "存款優惠",
      event_name: "存款大優惠",
      member_account: "aaa01",
      currency: "USD",
      reward_amount: 500,
      distribution_type: "自動派發",
      tag: 0,
      remark: "--",
      status: "已派發"
    },
    {
      id: 2,
      settle_start: 1693295184381,
      settle_end: 1693295284381,
      event_type: "救援金",
      event_name: "我來救援，不怕輸錢",
      member_account: "bbb01",
      currency: "MYR",
      reward_amount: 10,
      distribution_type: "人工派發",
      tag: 3,
      remark: "標籤阻擋",
      status: "未派發"
    },
    {
      id: 3,
      settle_start: 1693295184381,
      settle_end: 1693295284381,
      event_type: "救援金",
      event_name: "我來救援，不怕輸錢",
      member_account: "bbb01",
      currency: "MYR",
      reward_amount: 5,
      distribution_type: "人工派發",
      tag: 1,
      remark: "標籤阻擋",
      status: "未派發"
    },
    {
      id: 4,
      settle_start: 1693295184381,
      settle_end: 1693295284381,
      event_type: "救援金",
      event_name: "我來救援，不怕輸錢",
      member_account: "bbb01",
      currency: "MYR",
      reward_amount: 5,
      distribution_type: "人工派發",
      tag: 0,
      remark: "--",
      status: "未派發"
    },
    {
      id: 5,
      settle_start: 1693295184381,
      settle_end: 1693295284381,
      event_type: "註冊獎金",
      event_name: "註冊就送幸運禮金",
      member_account: "bbb01",
      currency: "MYR",
      reward_amount: 5,
      distribution_type: "人工派發",
      tag: 0,
      remark: "同IP重複註冊",
      status: "未派發"
    },
    {
      id: 6,
      settle_start: 1693295184381,
      settle_end: 1693295284381,
      event_type: "註冊獎金",
      event_name: "註冊就送幸運禮金",
      member_account: "bbb01",
      currency: "MYR",
      reward_amount: 5,
      distribution_type: "自動派發",
      tag: 0,
      remark: "同IP重複註冊",
      status: "未派發"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetPromotionReviewList> = {
    code: 0,
    message: "",
    data: [],
    pagination: {
      size: perPage,
      offset: page,
      total: 0
    }
  }

  const startCount = (page - 1) * perPage
  const endCount = page * perPage

  if (id) {
    fakeList = fakeList.filter((item) => item.id === id)
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
