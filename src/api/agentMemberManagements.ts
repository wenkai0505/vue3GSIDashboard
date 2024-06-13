import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { useCommon } from "@/hook/useCommon"
import { ERROR_CODE } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/agentMemberCommissionSetting"
import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"
import { useRouter } from "vue-router"
import { ref } from "vue"

const getCommissionAccount = (account: string) => {
  const res = get<{ commission_id: number; name: string }>(`/commissions/settings/${account}/detail`, null, {
    name: "getCommissionAccount"
  })
  const router = useRouter()
  const commission_id = ref(0)
  const commission_name = ref("")
  if (res.commission_id) {
    commission_id.value = res.commission_id
    commission_name.value = res.name
  }
  router.push({
    name: "AgentMemberCommissionSettingLevel0Detail",
    params: {
      commission_id: commission_id.value
    },
    query: {
      commission_name: commission_name.value
    }
  })
}
/*列表*/
export const getAgentMemberCommissionSettingList = (params: Request.GetAgentMemberCommissionSetting) => {
  //如果搜尋欄位帳號有輸入文字
  if (params.memberAccount !== undefined) {
    getCommissionAccount(params.memberAccount)
    return
  }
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
export const getAgentMemberCommissionSettingListSubordinateDetail = (params: {
  commission_id: number
  account: string
}) => {
  return get<Response.GetAgentMemberCommissionSetting>(
    `/commissions/settings/detail/${params.commission_id}/${params.account}`,
    {},
    {
      name: "getAgentMemberCommissionSettingListSubordinateDetail"
    }
  )
}

/*列表假資料*/
export const getAgentMemberCommissionSettingListFake = async (params: Request.GetAgentMemberCommissionSetting) => {
  const { commission_name, offset, size } = params
  console.log(params)
  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionSetting> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [
      {
        id: 1,
        commission_name: "5月份會員傭金",
        settle_cycle: "月結算 每月01日",
        enable: 0,
        zero_level_count: 10
      }
    ],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  fakeRes.pagination!.total = 1

  return await fakeRes
}

/*列表-0級會員詳細  假資料ˋ*/
export const getAgentMemberCommissionSettingListDetailFake = async (
  params: Request.GetAgentMemberCommissionSetting
) => {
  const { offset, size } = params

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionSetting> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: {
      members: [
        {
          member_id: 1,
          account: "aaa",
          path: "/abc",
          next_level_count: 2
        }
      ],
      currency_limit: [
        {
          currency_id: 1,
          limit: 20
        }
      ]
    }
  }

  return await fakeRes
}

/*列表-下級會員詳細  假資料ˋ*/
export const getAgentMemberCommissionSettingListSubordinateDetailFake = async (params: {
  id: number
  account: string
}) => {
  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionSetting> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: {
      list: [
        {
          member_id: 1,
          account: "abc",
          path: "/abcd1234",
          next_level_count: 20,
          currency_limit: [
            {
              currency_id: 1,
              limit: 25
            },
            {
              currency_id: 2,
              limit: 30
            }
          ]
        }
      ]
    }
  }

  return await fakeRes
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
export const updateAgentMemberCommissionSetting = async (params: Request.UpdateAgentCommissionItem) => {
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
    code: ERROR_CODE.Enums.Success,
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
    code: ERROR_CODE.Enums.Success,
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
    code: ERROR_CODE.Enums.Success,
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
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem : undefined
  }

  return await fakeRes
}

// 會員代理明細列表
export const GetAgentMemberCommissionDetailList = async (params: Request.GetAgentMemberCommissionDetailDetail) => {
  const payload = {
    name: params.commissionName,
    start_date: params.start,
    end_date: params.end,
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
  return get<Response.AgentMemberCommissionDetail>(`/commissions/statements/${params.account}`, payload, {
    name: "GetAgentMemberCommissionSearchDetailList"
  })
}

// 會員代理明細 0級
export const GetAgentMemberCommissionDetailDetail = async (params: Request.GetAgentMemberCommissionDetailDetail) => {
  return get<Response.AgentMemberCommissionDetail>(
    `/commissions/statements/${params.commission_id}/detail/${params.statement_id}`,
    {},
    {
      name: "GetAgentMemberCommissionDetailDetail"
    }
  )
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

// 會員代理報表列表
export const GetAgentMemberCommissionReport = async (params: Request.GetAgentMemberCommissionReport) => {
  const { genTimeFormat } = useCommon()
  const payload = {
    name: params.commissionName,
    currency_id: params.currency,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }
  return get<Response.GetAgentMemberCommissionReport>("/commissions/report/list", payload, {
    name: "GetAgentMemberCommissionReport"
  })
}

// 會員代理報表列表帳號查詢
export const GetAgentMemberCommissionReportSearchDetail = async (params: Request.GetAgentMemberCommissionReport) => {
  const { genTimeFormat } = useCommon()
  let payload = {
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    currency_id: params.currency_id
  }
  return get<Response.GetAgentMemberCommissionReport>(`/commissions/report/list/${params.account}`, payload, {
    name: "GetAgentMemberCommissionReportSearchDetail"
  })
}

// 會員代理報表 0級
export const GetAgentMemberCommissioReportDetail = async (params: Request.GetAgentMemberCommissionReport) => {
  return get<Response.GetAgentMemberCommissionReport>(
    `/commissions/report/list/${params.commission_id}/root/${params.currency_id}/${params.date}`,
    {},
    {
      name: "GetAgentMemberCommissioReportDetail"
    }
  )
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
