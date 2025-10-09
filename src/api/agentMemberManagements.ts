import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

import { ERROR_CODE } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/agentMemberCommissionSetting"
import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"
import { useRouter } from "vue-router"
import { ref } from "vue"
import { useCommon } from "@/hook/useCommon"
const { genTimeFormat } = useCommon()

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

/*未設定代理佣金成員列表*/
export const getMemberLevel0Search = () =>
  get<{ list: object[] }>("/commissions/no_event_members", null, {
    name: "getMemberLevel0Search"
  })

export const getAgentMemberCommissionReview = async (params: Request.GetAgentMemberCommissionReview) => {
  console.log("get member list payload:")
  console.log(params)

  const { name, offset, size } = params

  let fakeList = fakeData.AgentMemberCommissionReviewList

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReview> = {
    code: ERROR_CODE.Enums.SUCCESS,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (name) {
    fakeList = fakeList.filter((item) => item.name.includes(name))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAgentMemberCommissionReviewDetail = async (params: Request.GetAgentMemberCommissionReviewDetail) => {
  console.log("get member list payload: 111")
  console.log(params)
  let fakeList = fakeData.AgentMemberCommissionReviewDetail

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReviewDetail> = {
    code: ERROR_CODE.Enums.SUCCESS,
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}

export const getAgentRelationshipSetting = async (params: Request.GetAgentRelationshipSetting) => {
  const { member_account, offset, size } = params

  let fakeList = fakeData.AgentRelationshipSettingList
  const fakeRes: Response.BaseResponse<Response.GetAgentRelationshipChainSetting> = {
    code: ERROR_CODE.Enums.SUCCESS,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (member_account) {
    fakeList = fakeList.filter((item) => item.member_account.includes(member_account))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAgentRelationshipSettingDetail = async (params: Request.GetAgentRelationshipSetting) => {
  const { id } = params

  const fakeList = fakeData.AgentRelationshipSettingListDetail
  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.GetAgentRelationshipChainSettingDetail> = {
    code: selectItem.length ? ERROR_CODE.Enums.SUCCESS : ERROR_CODE.Enums.MEMBER_DETAIL_NOT_EXIST,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem : undefined
  }

  return await fakeRes
}

// 會員代理明細列表
export const GetAgentMemberCommissionDetailList = async (params: Request.GetAgentMemberCommissionDetailDetail) => {
  const payload = {
    name: params.commissionName,
    start_time: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd", false),
    end_time: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd", false),
    offset: params.offset,
    size: params.size
  }
  return get<Response.AgentMemberCommissionDetail>("/commissions/statements", payload, {
    name: "GetAgentMemberCommissionDetailList"
  })
}

// 會員代理佣金明細帳號查詢
export const GetAgentMemberCommissionSearchDetailList = async (
  params: Request.GetAgentMemberCommissionDetailDetail
) => {
  let payload = {
    start_date: params.start,
    end_date: params.end
  }
  return get<Response.AgentMemberCommissionDetail>(`/commission/statements/${params.account}`, payload, {
    name: "GetAgentMemberCommissionSearchDetailList"
  })
}

// 會員代理明細 0級
export const GetAgentMemberCommissionDetailDetail = async (params: Request.GetAgentMemberCommissionDetailDetail) => {
  return get<Response.AgentMemberCommissionDetail>(
    `/commissions/${params.commission_id}/statements/detail/${params.statement_id}`,
    {},
    {
      name: "GetAgentMemberCommissionDetailDetail"
    }
  )
}
// 會員代理明細-帳號搜尋
export const GetAgentMemberCommissionDetailDetailAccount = (params: {
  member_account: string
  start: number
  end: number
  name: string
}) => {
  const payload = {
    account: params.member_account,
    start_time: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd", false),
    end_time: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd", false),
    name: params.name
  }
  //如果列表搜尋帳號有輸入
  return get<Response.GetAgentMemberCommissionSetting>(`/commissions/statements/${params.member_account}`, payload, {
    name: "GetAgentMemberCommissionDetailDetailAccount"
  })
}

// 會員代理明細 N級
export const GetAgentMemberCommissionDetailNestedDetail = async (
  params: Request.GetAgentMemberCommissionDetailDetail
) => {
  return get<Response.AgentMemberCommissionDetail>(
    `/commissions/statements/detail/${params.statement_id}/${params.account}`,
    {},
    {
      name: "GetAgentMemberCommissionDetailNestedDetail"
    }
  )
}

// 會員代理-傭金報表列表
export const GetAgentMemberCommissionReport = async (params: Request.GetAgentMemberCommissionReport) => {
  const payload = {
    commission_name: params.commissionName,
    currency_ids: Array.isArray(params.currency) ? params.currency : [params.currency],
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd", false),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd", false),
    offset: params.offset,
    size: params.size
  }
  return get<Response.GetAgentMemberCommissionReport>(`/commissions/report`, payload, {
    name: "GetAgentMemberCommissionReport"
  })
}

// 會員代理-傭金報表列 第一層
export const GetAgentMemberCommissioReportDetail = async (params: Request.GetAgentMemberCommissionReport) => {
  const payload = {
    start_date: format(Number(params.start), "yyyy-MM-dd"),
    end_date: format(Number(params.end), "yyyy-MM-dd")
  }
  return get<Response.GetAgentMemberCommissionReport>(`/commissions/report/${params.commission_id}`, payload, {
    name: "GetAgentMemberCommissioReportDetail"
  })
}
// 會員代理-傭金報表列 N級
export const GetAgentMemberCommissioReportNestedDetail = async (
  params: Request.GetAgentMemberCommissionReportNested
) => {
  const payload = {
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd", false),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd", false),
    member_id: params.member_id
  }
  return get<Response.GetAgentMemberCommissionReport>(`/commissions/report/${params.commission_id}`, payload, {
    name: "GetAgentMemberCommissioReportNestedDetail"
  })
}

// 會員代理-傭金報表 帳號搜尋
export const GetAgentMemberCommissioReportDetailAccount = (params: {
  account: string
  start: string
  end: string
  currency: number
}) => {
  //如果列表搜尋帳號有輸入
  const payload = {
    account: params.account,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd", false),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd", false),
    currency_ids: [params.currency]
  }
  return get<Response.GetAgentMemberCommissionReport>(`/commissions/report/0`, payload, {
    name: "GetAgentMemberCommissioReportDetailAccount"
  })
}

// 會員代理報表 N級
export const GetAgentMemberCommissionReportNestedDetail = async (params: Request.GetAgentMemberCommissionReport) => {
  return get<Response.GetAgentMemberCommissionReport>(
    `/commissions/report/list/${params.commission_id}/${params.grand_parent_account}/${params.currency_id}/${params.date}`,
    {},
    {
      name: "GetAgentMemberCommissionReportNestedDetail"
    }
  )
}
