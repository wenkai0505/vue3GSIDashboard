import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put, post } from "@/utils/request"
import { SERVICE_TYPE } from "@/utils/constants"
import { useEnv } from "@/hook/useEnv"

const { isAdminMode, isGeneralAgentMode } = useEnv()

export const getGatewayList = async (params: Request.GetGatewayList) => {
  const payload: Request.GetGatewayList = {
    name: params.name,
    type: params.type,
    currency: params.currency,
    enable: params.enable,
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

  if (isAdminMode) {
    payload.master_id = params.adminAgentAccount
  }
  if (isGeneralAgentMode) {
    payload.agent_id = params.agentAccount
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

export const setGatewayAgentIds = async (params: Request.SetGatewayMasterIds) => {
  return put(`payment/gateway/${params.id}/agent/edit`, params)
}

export const uploadPaymentImage = async (params: Request.UploadPaymentImage) => {
  return post<Response.PaymentImage>("payment/upload/image", params, { useFormData: true })
}

export const addGatewayItem = async (params: Request.GatewayItemDetail) => {
  return post("payment/gateway", params)
}

export const setAgentGatewayInfo = async (params: Request.SetAgentGatewayInfo) => {
  return put(`payment/gateway/${params.id}/edit`, params)
}

export const setGatewayConfig = async (params: Request.GatewayConfig) => {
  return put(`payment/gateway/${params.id}/edit/config`, params)
}

export const setGatewayBank = async (params: Request.GatewayBankInfo) => {
  return put(`payment/gateway/${params.id}/edit/bank`, params)
}

export const getPaymentImage = async (id: number) => {
  return get(`payment/image/${id}`, null, { name: "getPaymentImage", responseType: "blob" })
}
