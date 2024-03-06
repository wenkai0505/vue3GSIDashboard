import { get } from "@/utils/request"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getGeneralAgencyManagement = (params: Request.GetGeneralAgencyManagementList) =>
  get<Response.GetGeneralAgencyManagementList>("/master/list", params, {
    name: "getGeneralAgencyManagement",
    needToken: true
  })

export const getSingleGeneralAgencyManagement = (params) =>
  get<Response.GetSingleGeneralAgencyManagementListItem>(`/master/${params.id}`, params)
