import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, post, put } from "@/utils/request"

export const getAgencyManagementList = (params: Request.GetAgencyManagementList) => {
  const payload = {
    display_name: params.agentName,
    agent_code: params.agent,
    enabled: params.enable,
    is_running: params.siteOperationType,
    is_ban: params.accountStatus,
    email: params.email,
    mobile: params.phone,
    offset: params.offset,
    size: params.size
  }

  return get<Response.GetGeneralAgencyManagementList>("/agent/list", payload, {
    name: "getGeneralAgencyManagementList"
  })
}

export type statueData = {
  id: number
}
export const UpdateAgencyManagementStatue = (params: statueData) =>
  put<Response.GetGeneralAgencyManagementList>(
    "/agent/" + params.id + "/enabled",
    {},
    {
      name: "updateAgencyManagementStatue",
      needToken: true
    }
  )

export const UpdateAgencyManagementSiteOperation = (params: statueData) =>
  put<Response.GetGeneralAgencyManagementList>(
    "/agent/" + params.id + "/is_running",
    {},
    {
      name: "updateAgencyManagementSiteOperation",
      needToken: true
    }
  )

export const GetAgencyManagementDetail = (params: statueData) =>
  get<Response.GetGeneralAgencyManagementList>(
    "/agent/" + params.id,
    {},
    {
      name: "getAgencyManagementDetail",
      needToken: true
    }
  )
export const UpdateAgencyManagementDetail = (params: Request.GetAgencyManagementDetail) =>
  put<Response.GetGeneralAgencyManagementList>("/agent/" + params.id, params, {
    name: "updateAgencyManagementDetail",
    needToken: true
  })

export const AddAgencyManagement = (params: statueData) =>
  post<Response.GetGeneralAgencyManagementList>("/agent/create", params, {
    name: "addAgencyManagement",
    needToken: true
  })

export const UpdateAgencyManagementUnbind = (params: Request.statueData) =>
  put<Response.GetGeneralAgencyManagementList>(`/agent/${params.id}/unbind`, params, {
    name: "updateAgencyManagementUnbind"
  })
