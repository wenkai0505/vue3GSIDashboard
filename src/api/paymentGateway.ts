import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put } from "@/utils/request"
import { SERVICE_TYPE } from "@/utils/constants"

/*
export const getProductList = async (params: Request.GetProductList) => {
  return get<Response.GetProductGameSetting>("/product/list", params)
}
*/
export const getGetewayList = async (params: Request.GetGatewayList) => {
  const payload: Request.GetGatewayList = {
    name: params.name,
    type: params.type,
    enable: params.enable,
    //TODO:  master_id  等下拉，可能要判斷環境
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
  return get<Response.GetGatewayList>("payment/gateway/list", payload)
}

export const getGetewayDetail = async (params: Request.GetGatewayDetail) => {
  return get<Response.GatewatItemDetail>(`payment/gateway/${params.id}`, null)
}

export const setGetewayStstus = async (params: Request.SetGetewayStstus) => {
  return put(`payment/gateway/${params.id}/edit`, { enable: params.enable })
}
