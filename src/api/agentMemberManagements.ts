import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

import { ERROR_CODE } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/agentMemberCommissionSetting"

export const getAgentMemberCommissionSetting = async (params: Request.GetAgentMemberCommissionSetting) => {
  console.log("get member list payload:")
  console.log(params)

  const { commission_name, page, perPage } = params

  let fakeList = fakeData.AgentMemberCommissionSettingList

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionSetting> = {
    code: ERROR_CODE.Enums.Success,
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

  if (commission_name) {
    fakeList = fakeList.filter((item) => item.commission_name.includes(commission_name))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAgentMemberCommissionSettingDetail = async (params: Request.GetMemberDetail) => {
  const { id } = params

  const fakeList = fakeData.getAgentMemberCommissionSettingDetail
  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionSettingDetail> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    message: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem : undefined
  }

  return await fakeRes
}

export const getAgentMemberCommissionReview = async (params: Request.GetAgentMemberCommissionReview) => {
  console.log("get member list payload:")
  console.log(params)

  const { name, page, perPage } = params

  let fakeList = fakeData.AgentMemberCommissionReviewList

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReview> = {
    code: ERROR_CODE.Enums.Success,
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

  if (name) {
    fakeList = fakeList.filter((item) => item.name.includes(name))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAgentMemberCommissionReviewDetail = async (params: Request.GetAgentMemberCommissionReviewDetail) => {
  console.log("get member list payload: 111")
  console.log(params)
  let fakeList = fakeData.AgentMemberCommissionReviewDetail

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReviewDetail> = {
    code: ERROR_CODE.Enums.Success,
    message: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}
