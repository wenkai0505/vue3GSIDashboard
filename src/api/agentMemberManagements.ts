
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

import { ERROR_CODE } from "@/utils/constants"
import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"

/*列表*/
export const getAgentMemberCommissionSettingList = (params: Request.GetAgentMemberCommissionSetting) => {
  console.log(params)
  const payload = {
    name: params.commissionName,
    //account: params.memberAccount,
    enabled: params.enable
    /* offset: params.offset,
    size: params.size*/
  }
  return get<Response.GetAgentMemberCommissionSetting>("commissions", payload, {
    name: "getAgentMemberCommissionSettingList"
  })
}
/**列表-0級會員詳細*/
export const getAgentMemberCommissionSettingListDetail = (id: number) => {
  return get<Response.GetAgentMemberCommissionSetting>(
    `/commissions/settings/detail/${id}`,
    {},
    {
      name: "getAgentMemberCommissionSettingList"
    }
  )
}
export const getAgentMemberCommissionSettingListDetailAccount = (id: string) => {
  //如果列表搜尋帳號有輸入
  return get<Response.GetAgentMemberCommissionSetting>(
    `/commissions/settings/account/${id}/detail`,
    {},
    {
      name: "getAgentMemberCommissionSettingListDetailAccount"
    }
  )
}
interface Member {
  member_id: number
  account: string
  next_level_count: number
  amounts: any[]
}

interface GetAgentMemberCommissionDetail {
  list: Member[]
}
export const getAgentMemberCommissionSettingListSubordinateDetail = (params: {
  commission_id: number
  account: string
}) => {
  return get<GetAgentMemberCommissionDetail>(
    `/commissions/settings/detail/${params.commission_id}/${params.account}`,
    {},
    {
      name: "getAgentMemberCommissionSettingListSubordinateDetail"
    }
  )
}

/*新增*/
export const addAgentMemberCommissionSetting = async (params: Request.UpdateAgentCommissionItem) => {
  return post<Response.GetPromotionDetail>(
    `commissions`,
    { ...params, enabled: true },
    { name: "addAgentMemberCommissionSetting" }
  )
}

/*編輯*/
export const getAgentMemberCommissionSettingDetail = async (id: number) => {
  return get<Response.GetPromotionDetail>(`commissions/settings/${id}`, null, {
    name: "getAgentMemberCommissionSettingDetail"
  })
}

/*更新*/
export const updateAgentMemberCommissionSetting = async (params: { id: number; enabled: boolean }) => {
  return put(`commissions/settings/${params.id}`, params, { name: "updateAgentMemberCommissionSetting" })
}

export const getMemberLevel0Search = () =>
  get<{ list: object[] }>("/commissions/no_event_members", null, {
    name: "getMemberLevel0Search"
  })
