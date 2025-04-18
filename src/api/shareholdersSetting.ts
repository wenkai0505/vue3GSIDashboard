import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, post, put, deleteData } from "@/utils/request"
import { useCommon } from "@/hook/useCommon"

export const getShareholdersSetting = async () => {
  return get<Response.AddShareholderProxyItem>(`shareholders/settings`, null, { name: "getShareholdersSetting" })
}
export const getShareholdersLvSetting = async () => {
  return get<Response.GetPromotionDetail>(`shareholders/settings/levels`, null, { name: "getShareholdersLvSetting" })
}

export const updateShareholdersSetting = async (params: Request.AddShareholderProxyItem) => {
  return put(`shareholders/settings`, params, { name: "updateShareholdersSetting" })
}

export const getShareholdersAccountSetting = async (params?: Request.getShareholdersAccountSettings) => {
  const { genTimeFormat } = useCommon()
  const payload: Request.getShareholdersAccountSettings = {
    account: params?.account,
    tier: params?.tier,
    start_date: genTimeFormat(parseInt(params?.start as any), "yyyy-MM-dd HH:mm:ss", false),
    end_date: genTimeFormat(parseInt(params?.end as any), "yyyy-MM-dd HH:mm:ss", false),
    offset: params?.offset,
    size: params?.size
  }

  return get<Response.BaseList<Response.AddShareholderProxyItem>>("shareholders/members", payload, {
    name: "getShareholdersAccountSetting"
  })
}
export const updateShareholdersAccountSetting = async (params: Request.getShareholdersAccountSettings) => {
  return put(`shareholders/members/${params.member_id}`, params, { name: "updatePromotionItemStatus" })
}
