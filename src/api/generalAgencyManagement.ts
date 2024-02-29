import { get } from "@/utils/request"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getGeneralAgencyManagement = (params: Request.GetGeneralAgencyManagementList) =>
  get<Response.GetGeneralAgencyManagementList>("/v1/system/master/list", params)

export const getSingleGeneralAgencyManagement = (params) =>
  get<Response.GetSingleGeneralAgencyManagementListItem>(`/v1/system/master/${params.id}`, params)
