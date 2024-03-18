import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put } from "@/utils/request"
import { SERVICE_TYPE } from "@/utils/constants"

/*
export const getProductList = async (params: Request.GetProductList) => {
  return get<Response.GetProductGameSetting>("/product/list", params)
}
*/
export const getGatewayList = async (params: Request.GetGatewayList) => {
  console.log("params", params)
  const payload: Request.GetGatewayList = {
    name: params.name,
    type: params.type,
    enable: params.enable,
    //TODO:  master_id  等下拉，可能要判斷環境
    master_id: params.adminAgentAccount,
    offset: params.offset,
    size: params.size
  }
  if (params.service === SERVICE_TYPE.Enums.DepositFlow) {
    payload.deposit = true
    payload.withdraw = false
  }
  if (params.service === SERVICE_TYPE.Enums.WithdrawalFlow) {
    payload.deposit = false
    payload.withdraw = true
  }
  if (params.service === SERVICE_TYPE.Enums.DepositAndWithdrawalFlow) {
    payload.deposit = true
    payload.withdraw = true
  }
  return get<Response.BaseList<Response.GetGatewayList>>("payment/gateway/list", payload)
}

export const getGatewayDetail = async (params: Request.GetGatewayDetail) => {
  return get<Response.GatewatItemDetail>(`payment/gateway/${params.id}`, null)
}

export const setGatewayInfo = async (params: Request.SetGatewayInfo) => {
  return put(`payment/gateway/${params.id}/edit`, params)
}

export const setGatewayMasterIds = async (params: Request.SetGatewayMasterIds) => {
  return put(`payment/gateway/${params.id}/master/edit`, params)
}
