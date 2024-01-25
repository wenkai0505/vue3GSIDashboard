import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import * as fakeData from "@/api/fakeData/promotion"
import { ERROR_CODE } from "@/utils/constants"
import { usePromotionStore } from "@/stores"
const store = usePromotionStore()

export const getPromotionList = async (params: Request.GetPromotionList) => {
  const { id, page = 1, perPage = 10 } = params
  await store.initPromotionList()
  let fakeList: Response.GetPromotionList = store.promotionList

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
export const getPromotionReviewList = async (params: Request.GetPromotionList) => {
  const { id, page, perPage } = params

  let fakeList: Response.GetPromotionReviewList = fakeData.promotionReviewList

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

export const getPromotionDetail = async (params: Request.GetMemberDetail) => {
  const { id } = params

  await store.initPromotionList()
  let fakeList: Response.GetPromotionList = store.promotionList

  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.generalPromotionListItem> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    message: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem[0] : undefined
  }

  return await fakeRes
}
