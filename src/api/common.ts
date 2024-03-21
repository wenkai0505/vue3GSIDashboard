import { get } from "@/utils/request"
import * as Request from "@/api/request.type"
import * as Response from "@/api/response.type"

export const getCurrencyList = () =>
  get<Response.GetCurrencyList>("/payment/currency", undefined, {
    name: "getCurrencyList"
  })

export const getAdminAccountPermission = (params: Request.GetAdminAccountPermission) =>
  get<Response.GetAdminAccountPermission & { list: [] }>("/permission/role/list", undefined, {
    name: "getAdminAccountPermission",
    needToken: true
  })

// admin
export const getAdminAgentList = () =>
  get<Response.BaseList<Response.GetAdminAgentList>>("/master/list", undefined, {
    name: "getAdminAgentList"
  })

// generalAgent
export const getGeneralAgentList = () =>
  get<Response.BaseList<Response.GetGeneralAgentList>>("/agent/list", undefined, {
    name: "getGeneralAgentList"
  })

export const getPaymentTypeList = () =>
  get<Response.GetPaymentTypeList>("payment/type", undefined, {
    name: "getPaymentTypeList"
  })
