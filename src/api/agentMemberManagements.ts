import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

import { ERROR_CODE } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/agentMemberCommissionSetting"
import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"

/*列表*/

const getCommissionAccount = (account: string) => {}

export const getAgentMemberCommissionSettingList = (params: Request.GetAgentMemberCommissionSetting) => {
  //如果搜尋欄位帳號有輸入文字
  if (params.memberAccount !== undefined) {
    getCommissionAccount(params.memberAccount)
    return
  }

  const payload = {
    name: params.commission_name,
    //account: params.memberAccount,
    enabled: params.enable
    /* offset: params.offset,
    size: params.size*/
  }

  return get<Response.GetAgentMemberCommissionSetting>("/member/commissions", payload, {
    name: "getAgentMemberCommissionSettingList"
  })
}
/**列表-0級會員詳細*/
export const getAgentMemberCommissionSettingListDetail = (params: { id: number }) => {
  return get<Response.GetAgentMemberCommissionSetting>(
    `/member/commission/detail/${params.id}`,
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
    `/member/detail/${params.commission_id}/${params.account}`,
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
  return post<Response.GetPromotionDetail>(`member/commission`, params, { name: "addAgentMemberCommissionSetting" })
}

/*編輯*/
export const getAgentMemberCommissionSettingDetail = async (id: number) => {
  return get<Response.GetPromotionDetail>(`member/commission/settings/${id}`, null, {
    name: "getAgentMemberCommissionSettingDetail"
  })
}
/*更新*/
export const updateAgentMemberCommissionSetting = async (params: Request.UpdateAgentCommissionItem) => {
  return put(`member/commission/settings/${params.id}`, params, { name: "updateAgentMemberCommissionSetting" })
}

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
  let fakeList = fakeData.AgentMemberCommissionReport

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReport> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    total: {
      total_MYR: 16666,
      total_USD: 16666,
      total_THB: 16666,
      total_BRL: 16666,
      total_VND: 16666,
      total_RMB: 16666,
      total_JPN: 16666,
      total_PHP: 16666
    }
  }

  fakeRes.data = fakeList

  return await fakeRes
  // 真實 api
  // let payload = {
  //   name: params.commissionName,
  //   member_account: params.memberAccount
  // }
  // return get<Response.GetAgentMemberCommissionReport>("/commission/statements", payload, {
  //   name: "GetAgentMemberCommissionDetailList"
  // })
}
// 會員代理明細 0級
export const GetAgentMemberCommissionDetailDetail = async (params: Request.GetAgentMemberCommissionDetailDetail) => {
  let fakeList = [
    {
      id: 1,
      name: "niubi",
      account: "abcd1234",
      billing_date: "2024-05-13",
      next_level_count: 1,
      amounts: [
        {
          currency_id: 1,
          limit: 105,
          amount: 999
        },
        {
          currency_id: 2,
          limit: 5,
          amount: 999
        },
        {
          currency_id: 4,
          limit: 5,
          amount: 888
        },
        {
          currency_id: 8,
          limit: 5,
          amount: 888
        }
      ]
    },
    {
      id: 2,
      name: "andt",
      account: "abcd12348888",
      billing_date: "2024-05-13",
      next_level_count: 1,
      amounts: [
        {
          currency_id: 1,
          limit: 25,
          amount: 20000
        }
      ]
    }
  ]
  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReport> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    total: {
      total_MYR: 16666,
      total_USD: 16666,
      total_THB: 16666,
      total_BRL: 16666,
      total_VND: 16666,
      total_RMB: 16666,
      total_JPN: 16666,
      total_PHP: 16666
    }
  }

  fakeRes.data = fakeList

  return await fakeRes
  // 真實 api 目前先使用上面假資料做之後下級代理串接
  // return get<Response.GetAgentMemberCommissionReport>(
  //   `/commission/statements/detail/${params.id}`,
  //   {},
  //   {
  //     name: "GetAgentMemberCommissionDetailDetail"
  //   }
  // )
}

export const GetAgentMemberCommissionReport = async (params: Request.GetAgentMemberCommissionReport) => {
  let fakeList = fakeData.AgentMemberCommissionReport

  const fakeRes: Response.BaseResponse<Response.GetAgentMemberCommissionReport> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    total: {
      total_MYR: 16666,
      total_USD: 16666,
      total_THB: 16666,
      total_BRL: 16666,
      total_VND: 16666,
      total_RMB: 16666,
      total_JPN: 16666,
      total_PHP: 16666
    }
  }

  fakeRes.data = fakeList

  return await fakeRes
}
