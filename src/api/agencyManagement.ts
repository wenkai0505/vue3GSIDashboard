import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, post, put, deleteData } from "@/utils/request"

export const getAgencyManagementList = (params: Request.GetAgencyManagementList) =>
  get<Response.GetGeneralAgencyManagementList>("/agent/list", params, {
    name: "getGeneralAgencyManagementList",
    needToken: true
  })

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
export const UpdateAgencyManagementDetail = (params: Request.GetAgencyManagementList) =>
  put<Response.GetGeneralAgencyManagementList>("/agent/" + params.id, params, {
    name: "updateAgencyManagementDetail",
    needToken: true
  })

export const AddAgencyManagement = (params: statueData) =>
  post<Response.GetGeneralAgencyManagementList>("/agent/create", params, {
    name: "addAgencyManagement",
    needToken: true
  })
