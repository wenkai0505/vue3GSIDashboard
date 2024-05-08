import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

import { ERROR_CODE } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/agentMemberCommissionSetting"
import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"

export const getAgentMemberCommissionSetting = async (params: Request.GetAgentMemberCommissionSetting) => {
  console.log("get member list payload:")
  console.log(params)

  const { commission_name, offset, size } = params

  let fakeList = fakeData.AgentMemberCommissionSettingList

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionSetting> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (commission_name) {
    fakeList = fakeList.filter((item) => item.commission_name.includes(commission_name))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAgentMemberCommissionSettingDetail = async (id: number) => {
  return get<Response.GetPromotionDetail>(`promotions/${id}`, null, { name: "getAgentMemberCommissionSettingDetail" })
}

export const updateAgentMemberCommissionSetting = async (params: Request.UpdateAgentCommissionItem) => {
  /*const startDate = format(new Date(params.start_date), "yyyy-MM-dd")
  const endDate = format(new Date(params.end_date), "yyyy-MM-dd")*/
  const payload = {
    member_ids: params.member_ids
  }

  return put(`promotions/${params.id}`, payload, { name: "updateAgentMemberCommissionSetting" })
}

export const getAgentMemberCommissionReview = async (params: Request.GetAgentMemberCommissionReview) => {
  console.log("get member list payload:")
  console.log(params)

  const { name, offset, size } = params

  let fakeList = fakeData.AgentMemberCommissionReviewList

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReview> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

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
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}

export const getAgentRelationshipSetting = async (params: Request.GetAgentRelationshipSetting) => {
  const { member_account, offset, size } = params

  let fakeList = fakeData.AgentRelationshipSettingList
  const fakeRes: Response.BaseResponse<Response.GetAgentRelationshipChainSetting> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (member_account) {
    fakeList = fakeList.filter((item) => item.member_account.includes(member_account))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAgentRelationshipSettingDetail = async (params: Request.GetAgentRelationshipSetting) => {
  const { id } = params

  const fakeList = fakeData.AgentRelationshipSettingListDetail
  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.GetAgentRelationshipChainSettingDetail> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem : undefined
  }

  return await fakeRes
}

export const GetAgentMemberCommissionReport = async (params: Request.GetAgentMemberCommissionReport) => {
  let fakeList = fakeData.AgentMemberCommissionReport

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReport> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    total: {
      total_MYR: 16666,
      total_USD: 16666,
      total_THB: 16666,
      total_BRL: 16666,
      total_VND: 16666,
      total_RMB: 16666,
      total_JPN: 16666,
      total_PHP: 16666
    }
  }

  fakeRes.data = fakeList

  return await fakeRes
}

export const GetAgentMemberCommissionReportDetail = async (params: Request.GetAgentMemberCommissionReportDetail) => {
  let fakeList = fakeData.AgentMemberCommissionReportDetail

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReportDetail> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    total: {
      total_MYR: 16666,
      total_USD: 16666,
      total_THB: 16666,
      total_BRL: 16666,
      total_VND: 16666,
      total_RMB: 16666,
      total_JPN: 16666,
      total_PHP: 16666
    }
  }

  fakeRes.data = fakeList

  return await fakeRes
}
