import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getPromotionList = async (params: Request.GetPromotionList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetPromotionList = [
    {
      id: 10,
      event_name: "入款超優惠",
      event_type: "存款優惠",
      distribution_type: "人工派發",
      event_start: 1693295184381,
      event_end: 1693295284381,
      currency: ["USD", "CNY"],
      active: true
    },
    {
      id: 11,
      event_name: "幸運救援金",
      event_type: "救援金",
      distribution_type: "人工派發",
      event_start: 1693295184381,
      event_end: 1693295284381,
      currency: ["CNY"],
      active: true
    },
    {
      id: 12,
      event_name: "幸運注單",
      event_type: "自訂優惠",
      distribution_type: "人工派發",
      event_start: 1693295184381,
      event_end: 1693295284381,
      currency: ["USD"],
      active: true
    },
    {
      id: 13,
      event_name: "幸運救援金",
      event_type: "自訂優惠",
      distribution_type: "人工派發",
      event_start: 1693295184381,
      event_end: 1693295284381,
      currency: ["USD", "CNY"],
      active: false
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetPromotionList> = {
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
