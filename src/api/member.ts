import type * as Request from "@/api/request.type"
import * as Response from "@/api/response.type"
import {
  COMMISSION_GROUP,
  CURRENCY_TYPE,
  GIFT_TYPE,
  MEMBER_LEVEL,
  MEMBER_LEVEL_MODIFY_TYPE,
  REWARD_STATUS,
  REWARD_TYPE,
  SITE_MESSAGE_TYPE
} from "@/utils/constants"

import * as fakeData from "@/api/fakeData/member"
import { ERROR_CODE } from "@/utils/constants"
import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"
import { useCommon } from "@/hook/useCommon"

export const getMemberList = (params: Request.GetMemberList) => {
  const payload = {
    account: params.memberAccount,
    enabled: params.enable,
    block: params.frozenStatus,
    ref_account: params.recommender,
    label: params.memberTag,
    offset: params.offset,
    size: params.size
  }
  return get<Response.GetMemberList>("/member/list", payload, {
    name: "getMemberList",
    needToken: true
  })
}
export const getMemberDetail = (params: Request.GetMemberDetail) =>
  get<Response.GetMemberList & { member_level: number }>(
    "/member/" + params.id + "/info",
    {},
    {
      name: "getMemberDetail"
    }
  )

export const updateMemberInfo = (params: Request.GetMemberDetail) =>
  put<Response.GetMemberList>("/member", params, {
    name: "updateMemberInfo",

    needToken: true
  })

export const addMemberAccount = (params: Request.GetMemberDetail) => {
  return post<Response.GetMemberList>("/member", params, {
    name: "addMemberAccount"
  })
}

export const getPaymentTypeList = (params: Request.GetMemberDetail) =>
  get<Response.GetMemberList>(
    "/member/" + params.id + "/info",
    {},
    {
      name: "getPaymentTypeList"
    }
  )

export const getGatewayList = (params: Request.GetMemberDetail) =>
  get<Response.GetMemberList>(
    "/member/" + params.id + "/info",
    {},
    {
      name: "getGatewayList"
    }
  )

export const getMemberLevelSettings = async (params: Request.GetMemberLevelSettings) => {
  const { offset, size } = params

  const fakeList: Response.GetMemberLevelSetings = [
    {
      id: 1,
      type: MEMBER_LEVEL.Enums.Initial,
      level_name: "一般會員",
      validate_bet: 0,
      deposit_amount: 0,
      level_up_reward: 0,
      birthday_reward: 0,
      withdraw_limit_min: 1000,
      withdraw_limit_max: 100000,
      withdraw_count: 5,
      remark: "預設層級"
    },
    {
      id: 2,
      type: MEMBER_LEVEL.Enums.Black,
      level_name: "黑名單會員",
      validate_bet: 0,
      deposit_amount: 0,
      level_up_reward: 0,
      birthday_reward: 0,
      withdraw_limit_min: 0,
      withdraw_limit_max: 0,
      withdraw_count: 0,
      remark: "blacklist"
    },
    {
      id: 3,
      type: MEMBER_LEVEL.Enums.Normal,
      level_name: "青銅VIP",
      validate_bet: 100000,
      deposit_amount: 50000,
      level_up_reward: 100,
      birthday_reward: 100,
      withdraw_limit_min: 1000,
      withdraw_limit_max: 100000,
      withdraw_count: 5,
      remark: "vip_0"
    },
    {
      id: 4,
      type: MEMBER_LEVEL.Enums.Normal,
      level_name: "白銀VIP",
      validate_bet: 200000,
      deposit_amount: 100000,
      level_up_reward: 1000,
      birthday_reward: 100,
      withdraw_limit_min: 1000,
      withdraw_limit_max: 100000,
      withdraw_count: 5,
      remark: "vip_1"
    },
    {
      id: 5,
      type: MEMBER_LEVEL.Enums.Normal,
      level_name: "黃金VIP",
      validate_bet: 400000,
      deposit_amount: 200000,
      level_up_reward: 10000,
      birthday_reward: 100,
      withdraw_limit_min: 1000,
      withdraw_limit_max: 100000,
      withdraw_count: 5,
      remark: "vip_2"
    },
    {
      id: 6,
      type: MEMBER_LEVEL.Enums.Normal,
      level_name: "白金VIP",
      validate_bet: 800000,
      deposit_amount: 400000,
      level_up_reward: 25000,
      birthday_reward: 1000,
      withdraw_limit_min: 1000,
      withdraw_limit_max: 100000,
      withdraw_count: 5,
      remark: "vip_3"
    },
    {
      id: 7,
      type: MEMBER_LEVEL.Enums.Normal,
      level_name: "鑽石VIP",
      validate_bet: 1600000,
      deposit_amount: 800000,
      level_up_reward: 50000,
      birthday_reward: 1000,
      withdraw_limit_min: 1000,
      withdraw_limit_max: 100000,
      withdraw_count: 5,
      remark: "vip_4"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberLevelSetings> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: fakeList,
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: fakeList.length
    }
  }

  return await fakeRes

  // return AdminRequest({
  //   url: "/v1/credit-requisitions",
  //   method: "get",
  //   params: filterParams
  // })
}

// export const getMemberLevelList = () =>
//   get<Response.GetMemberLevelList>("/member/levels", undefined, {
//     name: "getMemberLevelList"
//   })

// export const getMemberLevelModify = async (params: Request.GetMemberLevelModify) => {
//   const { member_account, status, offset, size } = params

//   let fakeList: Response.GetMemberLevelModify = [
//     {
//       id: 10,
//       member_account: "Jack001",
//       recommender: "apple001",
//       member_level: MEMBER_LEVEL.Enums.Normal,
//       birthday: "07-28",
//       member_tag: 3,
//       member_status: 1
//     },
//     {
//       id: 11,
//       member_account: "mick01",
//       recommender: "apple001",
//       member_level: MEMBER_LEVEL.Enums.Diamond,
//       birthday: "07-28",
//       member_tag: 0,
//       member_status: 1
//     },
//     {
//       id: 12,
//       member_account: "andy001",
//       recommender: "apple001",
//       member_level: MEMBER_LEVEL.Enums.Gold,
//       birthday: "07-28",
//       member_tag: 1,
//       member_status: 1
//     },
//     {
//       id: 13,
//       member_account: "ccaaf001",
//       recommender: "apple001",
//       member_level: MEMBER_LEVEL.Enums.Platinum,
//       birthday: "07-28",
//       member_tag: 5,
//       member_status: 1
//     },
//     {
//       id: 14,
//       member_account: "nash854554",
//       recommender: "apple001",
//       member_level: MEMBER_LEVEL.Enums.Normal,
//       birthday: "07-28",
//       member_tag: 6,
//       member_status: 2
//     },
//     {
//       id: 15,
//       member_account: "kobe666",
//       recommender: "apple001",
//       member_level: MEMBER_LEVEL.Enums.Normal,
//       birthday: "07-28",
//       member_tag: 2,
//       member_status: 2
//     }
//   ]

//   const fakeRes: Response.BaseResponse<Response.GetMemberLevelModify> = {
//     code: ERROR_CODE.Enums.Success,
//     msg: "",
//     data: [],
//     pagination: {
//       size: size,
//       offset: offset === 0 ? 1 : offset,
//       total: 0
//     }
//   }

//   const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
//   const endCount = (fakeRes.pagination?.offset ?? 1) * size

//   if (member_account) {
//     fakeList = fakeList.filter((item) => item.member_account.includes(member_account))
//   }

//   if (status) {
//     fakeList = fakeList.filter((item) => item.member_status === status)
//   }

//   fakeRes.pagination!.total = fakeList.length

//   fakeRes.data = fakeList.slice(startCount, endCount)
//   return await fakeRes
// }

export const getMemberLevelModify = (params: Request.GetMemberLevelModify) => {
  const payload = {
    account: params.memberAccount,
    ref_account: params.recommender,
    // 暂时先不设置会员层级搜索条件（由于会员层级选项有问题）
    // member_level: params.memberLevel,
    label: params.memberTag,
    enabled: params.member_status
  }
  return get<Response.GetMemberLevelModify>("/member/level/member", payload, {
    name: "getMemberLevelModify"
  })
}

// export const getMemberLevelHistory = async (params: Request.GetMemberLevelHistory) => {
//   const { offset, size } = params

//   const fakeList: Response.GetMemberLevelHistory = [
//     {
//       id: 10,
//       modify_date: 1692417720000,
//       operator: "apple001",
//       member_level: 1,
//       modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Single,
//       modify_reason: "客服調整"
//     },
//     {
//       id: 11,
//       modify_date: 1692417720000,
//       operator: "apple001",
//       member_level: 1,
//       modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.FileImport,
//       modify_reason: "客服調整"
//     },
//     {
//       id: 12,
//       modify_date: 1692417720000,
//       operator: "apple001",
//       member_level: 1,
//       modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.FileImport,
//       modify_reason: "客服調整"
//     },
//     {
//       id: 13,
//       modify_date: 1692417720000,
//       operator: "apple001",
//       member_level: 1,
//       modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Multi,
//       modify_reason: "客服調整"
//     },
//     {
//       id: 14,
//       modify_date: 1692417720000,
//       operator: "apple001",
//       member_level: 1,
//       modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Multi,
//       modify_reason: "客服調整"
//     },
//     {
//       id: 15,
//       modify_date: 1692417720000,
//       operator: "apple001",
//       member_level: 1,
//       modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Multi,
//       modify_reason: "客服調整"
//     },
//     {
//       id: 16,
//       modify_date: 1692417720000,
//       operator: "apple001",
//       member_level: 1,
//       modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Multi,
//       modify_reason: "客服調整"
//     }
//   ]

//   const fakeRes: Response.BaseResponse<Response.GetMemberLevelHistory> = {
//     code: ERROR_CODE.Enums.Success,
//     msg: "",
//     data: [],
//     pagination: {
//       size: size === undefined ? 1 : size,
//       offset: offset === undefined || offset === 0 ? 1 : offset,
//       total: 0
//     }
//   }

//   const startCount = (((fakeRes.pagination?.offset ?? 0) || 0) - 1) * (size === undefined ? 1 : size)
//   const endCount = ((fakeRes.pagination?.offset ?? 0) || 0) * (size === undefined ? 1 : size)

//   fakeRes.pagination!.total = fakeList.length

//   fakeRes.data = fakeList.slice(startCount, endCount)
//   return await fakeRes
// }

export const getMemberLevelHistory = async (params: Request.GetMemberLevelHistory) => {
  const payload = {
    account: params.memberAccount
    // 暂时先不设置会员层级搜索条件（由于会员层级选项有问题）
    // member_level: params.memberLevel,
  }
  return get<Response.GetMemberLevelHistory>("/member/change_level_log", payload, {
    name: "getMemberLevelHistory"
  })
}

// export const getMemberLevelHistoryDetails = async (params: Request.GetMemberLevelHistoryDetails) => {
//   const { offset, size } = params

//   const fakeList: Response.GetMemberLevelHistoryDetails = [
//     {
//       id: 1,
//       member_account: "Jack001",
//       recommender: "apple001",
//       member_origin_level: MEMBER_LEVEL.Enums.Silver,
//       member_level: MEMBER_LEVEL.Enums.Gold,
//       birthday: 775353600000,
//       member_tag: 3,
//       status: true
//     },
//     {
//       id: 2,
//       member_account: "mick01",
//       recommender: "apple001",
//       member_origin_level: MEMBER_LEVEL.Enums.Initial,
//       member_level: MEMBER_LEVEL.Enums.Silver,
//       birthday: 482889600000,
//       member_tag: 0,
//       status: false
//     },
//     {
//       id: 3,
//       member_account: "andy001",
//       recommender: "apple001",
//       member_origin_level: MEMBER_LEVEL.Enums.Diamond,
//       member_level: MEMBER_LEVEL.Enums.Platinum,
//       birthday: 966384000000,
//       member_tag: 0,
//       status: true
//     },
//     {
//       id: 4,
//       member_account: "ccaaf001",
//       recommender: "apple001",
//       member_origin_level: MEMBER_LEVEL.Enums.Diamond,
//       member_level: MEMBER_LEVEL.Enums.Platinum,
//       birthday: 966384000000,
//       member_tag: 2,
//       status: true
//     },
//     {
//       id: 5,
//       member_account: "nash854554",
//       recommender: "apple001",
//       member_origin_level: MEMBER_LEVEL.Enums.Diamond,
//       member_level: MEMBER_LEVEL.Enums.Platinum,
//       birthday: 966384000000,
//       member_tag: 1,
//       status: false
//     },
//     {
//       id: 6,
//       member_account: "kobe666",
//       recommender: "apple001",
//       member_origin_level: MEMBER_LEVEL.Enums.Diamond,
//       member_level: MEMBER_LEVEL.Enums.Platinum,
//       birthday: 966384000000,
//       member_tag: 4,
//       status: true
//     }
//   ]

//   const fakeRes: Response.BaseResponse<Response.GetMemberLevelHistoryDetails> = {
//     code: ERROR_CODE.Enums.Success,
//     msg: "",
//     data: [],
//     pagination: {
//       size: size,
//       offset: offset === 0 ? 1 : offset,
//       total: 0
//     }
//   }

//   const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
//   const endCount = (fakeRes.pagination?.offset ?? 1) * size

//   fakeRes.pagination!.total = fakeList.length

//   fakeRes.data = fakeList.slice(startCount, endCount)
//   return await fakeRes
// }

export const getMemberLevelHistoryDetails = async (params: Request.GetMemberLevelHistoryDetails) => {
  return get<Response.GetPromotionList & { audit_rate: number; currency_id: number; reward: []; details: [] }>(
    `/promotions/${params.id}`,
    {},
    {
      name: "getPromotionDetail"
    }
  )
}

export const getMemberLevelRewardList = async (params: Request.GetMemberLevelRewardList) => {
  const { offset, size } = params

  const fakeList: Response.GetMemberLevelRewardList = [
    {
      id: 10,
      settle_cycle_start: 1685548800000,
      settle_cycle_end: 0,
      level_name: "黃金VIP",
      level_up_count: 1036,
      birthday_count: 132,
      block_count: 7,
      distribute_type: REWARD_TYPE.Enums.Auto
    },
    {
      id: 11,
      settle_cycle_start: 1692316800000,
      settle_cycle_end: 0,
      level_name: "黃金VIP",
      level_up_count: 1036,
      birthday_count: 132,
      block_count: 7,
      distribute_type: REWARD_TYPE.Enums.Auto
    },
    {
      id: 12,
      settle_cycle_start: 1692230400000,
      settle_cycle_end: 1692287999000,
      level_name: "黃金VIP",
      level_up_count: 1036,
      birthday_count: 132,
      block_count: 7,
      distribute_type: REWARD_TYPE.Enums.Auto
    },
    {
      id: 13,
      settle_cycle_start: 1692374400000,
      settle_cycle_end: 1692460799000,
      level_name: "一般會員",
      level_up_count: 1036,
      birthday_count: 132,
      block_count: 7,
      distribute_type: REWARD_TYPE.Enums.Manual
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberLevelRewardList> = {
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

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getMemberLevelRewardDetails = async (params: Request.GetMemberLevelRewardDetails) => {
  const { offset, size } = params

  const fakeList: Response.GetMemberLevelRewardDetails = [
    {
      id: 3,
      member_account: "Jack001",
      member_level: MEMBER_LEVEL.Enums.Gold,
      gift_type: GIFT_TYPE.Enums.LevelUp,
      currency: CURRENCY_TYPE.Enums.MYR,
      amount: 40,
      block_tags_num: 0,
      status: REWARD_STATUS.Enums.Done
    },
    {
      id: 4,
      member_account: "mick01",
      member_level: MEMBER_LEVEL.Enums.Gold,
      gift_type: GIFT_TYPE.Enums.LevelUp,
      currency: CURRENCY_TYPE.Enums.USD,
      amount: 40,
      block_tags_num: 0,
      status: REWARD_STATUS.Enums.Done
    },
    {
      id: 5,
      member_account: "andy001",
      member_level: MEMBER_LEVEL.Enums.Gold,
      gift_type: GIFT_TYPE.Enums.LevelUp,
      currency: CURRENCY_TYPE.Enums.TWD,
      amount: 40,
      block_tags_num: 0,
      status: REWARD_STATUS.Enums.Done
    },
    {
      id: 5,
      member_account: "ccaaf001",
      member_level: MEMBER_LEVEL.Enums.Gold,
      gift_type: GIFT_TYPE.Enums.Birthday,
      currency: CURRENCY_TYPE.Enums.MYR,
      amount: 40,
      block_tags_num: 0,
      status: REWARD_STATUS.Enums.Done
    },
    {
      id: 6,
      member_account: "nash854554",
      member_level: MEMBER_LEVEL.Enums.Gold,
      gift_type: GIFT_TYPE.Enums.Birthday,
      currency: CURRENCY_TYPE.Enums.USD,
      amount: 40,
      block_tags_num: 6,
      status: REWARD_STATUS.Enums.Pending
    },
    {
      id: 7,
      member_account: "kobe666",
      member_level: MEMBER_LEVEL.Enums.Gold,
      gift_type: GIFT_TYPE.Enums.Birthday,
      currency: CURRENCY_TYPE.Enums.TWD,
      amount: 40,
      block_tags_num: 2,
      status: REWARD_STATUS.Enums.Pending
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberLevelRewardDetails> = {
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

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

//會員額度調整

export const getMemberQuotaList = (params: Request.MemberQuotaList) => {
  const payload = {
    account: params.memberAccount,
    type: params.quotaType,
    reason_id: params.quotaModifyReason,
    currency_id: params.currency,
    trans_code: params.orderNumber,
    start: format(Number(params.start), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    end: format(Number(params.end), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    offset: params.offset,
    size: params.size
  }

  return get<Response.GetMemberQuota>("/member_adjustment/list", payload, {
    name: "getMemberQuotaList",
    needToken: true
  })
}

export const getQuotaExport = async (params: Request.MemberQuotaList) => {
  const payload = {
    account: params.memberAccount,
    type: params.quotaType,
    reason_id: params.quotaModifyReason,
    currency_id: params.currency,
    trans_code: params.orderNumber,
    start: format(Number(params.start), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    end: format(Number(params.end), "yyyy-MM-dd'T'HH:mm:ss'Z'"),
    offset: params.offset,
    size: params.size
  }
  const response = await get<any>("/member_adjustment/export", payload, {
    name: "getQuotaExport",
    responseType: "blob"
  })
  return response
}

export type GetMemberSearch = {
  account?: string
  offset: number
  size: number
}
export const getMemberQuotaMemberSearch = (params: GetMemberSearch) =>
  get<GetMemberSearch & { list: object[] }>("/member_adjustment/member/account/search", params, {
    name: "getMemberQuotaMemberSearch",
    needToken: true
  })
export type GetMemberBalance = {
  member_id?: number
  currency_id: number
}
export const getMemberQuotaBalance = (params: GetMemberBalance) =>
  get<Response.GetMemberQuota & { balance: number }>("/member_adjustment/balance", params, {
    name: "getMemberQuotaBalance",
    needToken: true
  })

export const getMemberQuotaReason = () =>
  get<Response.GetMemberQuota>(
    "/member_adjustment/reasons",
    {},
    {
      name: "getMemberQuotaReason",
      needToken: true
    }
  )
export type quotaDeposit = {
  member_id: number
  currency_id: number
  reason_id: number
  amount: number
  //promotion_id: number
  remark: string
}
export const MemberQuotaDeposit = (params: quotaDeposit) =>
  post<Response.EditQuota>("/member_adjustment/deposit", params, {
    name: "memberQuotaDeposit",
    needToken: true
  })
export const MemberQuotaWithdraw = (params: quotaDeposit) =>
  post<Response.EditQuota>("/member_adjustment/withdraw", params, {
    name: "memberQuotaWithdraw",
    needToken: true
  })
export type GetPromotionList = {
  currency: number
  enable: boolean
}

export const getPromotionList = async (params: GetPromotionList) => {
  const payload = {
    currency_id: params.currency
    //enable: params.enable
  }
  return get<Response.BaseList<Response.GetPromotionList>>("promotions/list", payload, { name: "getPromotionList" })
}
export type GetPromotionDetail = {
  id: number
}
export const getPromotionDetail = async (params: GetPromotionDetail) => {
  return get<Response.GetPromotionList & { audit_rate: number; currency_id: number; reward: []; details: [] }>(
    `/promotions/${params.id}`,
    {},
    {
      name: "getPromotionDetail"
    }
  )
}

//會員額度調整 end

//會員標籤管理

export const getMemberTags = (params: Request.GetMemberTagList) => {
  const payload = {
    type: params.memberTagType,
    enabled: params.enable,
    title: params.name,
    offset: params.offset,
    size: params.size
  }
  return get<Response.BaseList<Response.MemberTags[]>>("/label/list", payload, {
    name: "getMemberTags"
  })
}
export const getMemberTagList = (params: Request.GetMemberTagList) => {
  const payload = {
    type: params.memberTagType,
    enabled: params.enable,
    title: params.name,
    offset: params.offset,
    size: params.size
  }
  return get<Response.MemberTagItem>("/label/list", payload, {
    name: "getAdminAccount"
  })
}
export const updateMemberTagStatue = (params: Request.GetMemberTagList) =>
  put<Response.GetMemberTagList>(`/label/${params.id}/enabled`, params, {
    name: "updateMemberTagStatue"
  })

export const deleteMemberTag = (params: Request.GetMemberTagList) =>
  deleteData<Response.GetMemberTagList>(
    `/label/${params.id}`,
    {},
    {
      name: "deleteMemberTag"
    }
  )

export const addMemberTag = (params: Request.GetMemberTagDetail) => {
  const payload = {
    type: params.memberTagType,
    enabled: params.enableStatus,
    name: params.name,
    remark: params.remark
  }
  return post<Response.GetMemberTagList>("/label", payload, {
    name: "addMemberTag"
  })
}
export const updateMemberTag = (params: Request.GetMemberTagDetail) => {
  const payload = {
    type: params.memberTagType,
    enabled: params.enableStatus,
    name: params.name,
    remark: params.remark
  }
  return put<Response.GetMemberTagList>(`/label/${params.id}`, payload, {
    name: "updateMemberTag"
  })
}
export const getMemberTagDetail = (params: Request.GetMemberTagList) => {
  return get<Response.GetMemberTagList>(
    `/label/${params.id}`,
    {},
    {
      name: "getMemberTagDetail"
    }
  )
}
//會員標籤 end
export const getMemberLevel = async (params: Request.GetMemberDetail) => {
  const { id } = params

  const fakeList = fakeData.memberLevel
  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.GetMemberLevel> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem : undefined
  }

  return await fakeRes
}

// 會員資訊-取款設定
export const getWithdrawSettingList = async (params: Request.GetBankSettingItem) => {
  return await get<Response.GetBetReportList>(`/withdraw/member/${params.id}/bank_card`, {
    name: "getWithdrawSettingList"
  })
}

export const getMemberTransactionReport = async (params: Request.GetMemberTransactionReport) => {
  interface TransactionPayload {
    currency_id: number
    payment_type: number
    action_type: number
    code: number
    offset: number
    size: number
    start_date?: string
    end_date?: string
    updated_start?: string
    updated_end?: string
  }
  const payload: TransactionPayload = {
    currency_id: params.currency,
    payment_type: params.paymentType,
    action_type: params.tradingActionType,
    code: params.transactionNumber,
    offset: params.offset,
    size: params.size
  }

  if (params.dateType === 1) {
    payload.start_date = format(Number(params.start), "yyyy-MM-dd'T'HH:mm:ss'Z'")
    payload.end_date = format(Number(params.end), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  } else {
    payload.updated_start = format(Number(params.start), "yyyy-MM-dd'T'HH:mm:ss'Z'")
    payload.updated_end = format(Number(params.end), "yyyy-MM-dd'T'HH:mm:ss'Z'")
  }

  return get<Response.GetMemberTransactionReport>("/member/" + params.id + "/transaction/list", payload, {
    name: "EditTransactionReport"
  })
}

export const getMemberLevelDetail = async (params: Request.GetMemberLevelDetail) => {
  const { id } = params

  const fakeRes: Response.BaseResponse<Response.GetMemberLevelDetail> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: fakeData.memberLevelDetail
  }

  return await fakeRes
}

export const getMemberBettingReport = async (params: Request.GetMemberBettingReport) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetMemberBettingReport = [
    {
      id: 10,
      bet_number: "202308125213501011",
      bet_date: 1693295184381,
      settlement_date: 1693295184381,
      status: 2,
      currency: "USD",
      product: "WOW",
      game: "狂暴野牛",
      bet_amount: 27126985.64,
      validate_bet: 24774521.54,
      winlose: 2352464.1,
      winrate_count: "9.49%",
      event_amount: 0.0
    },
    {
      id: 11,
      bet_number: "202308125213501011",
      bet_date: 1693295184381,
      settlement_date: 1693295184381,
      status: 2,
      currency: "USD",
      product: "WOW",
      game: "狂暴野牛",
      bet_amount: 27126985.64,
      validate_bet: 24774521.54,
      winlose: 2352464.1,
      winrate_count: "9.49%",
      event_amount: 0
    },
    {
      id: 12,
      bet_number: "202308125213501011",
      bet_date: 1693295184381,
      settlement_date: 1693295184381,
      status: 2,
      currency: "USD",
      product: "WOW",
      game: "狂暴野牛",
      bet_amount: 27126985.64,
      validate_bet: 24774521.54,
      winlose: 2352464.1,
      winrate_count: "9.49%",
      event_amount: 0
    },
    {
      id: 13,
      bet_number: "202308125213501011",
      bet_date: 1693295184381,
      settlement_date: 1693295184381,
      status: 2,
      currency: "USD",
      product: "WOW",
      game: "奧林匹斯之鍊",
      bet_amount: 27126985.64,
      validate_bet: 24774521.54,
      winlose: 2352464.1,
      winrate_count: "9.49%",
      event_amount: 0
    },
    {
      id: 12,
      bet_number: "202308125213501011",
      bet_date: 1693295184381,
      settlement_date: 1693295184381,
      status: 1,
      currency: "USD",
      product: "WOW",
      game: "急速賽車",
      bet_amount: 27126985.64,
      validate_bet: 24774521.54,
      winlose: 2352464.1,
      winrate_count: "9.49%",
      event_amount: 0
    },
    {
      id: 13,
      bet_number: "202308125213501011",
      bet_date: 1693295184381,
      settlement_date: 1693295184381,
      status: 1,
      currency: "USD",
      product: "電子錢包",
      game: "三國志15",
      bet_amount: 27126985.64,
      validate_bet: 24774521.54,
      winlose: 2352464.1,
      winrate_count: "9.49%",
      event_amount: 0
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberTransactionReport> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {
      total_deposit_amount: 162761913.84,
      total_bet_amount: 162761913.84,
      total_validate_bet: 148647129.24,
      total_winlose: 14114784.6,
      total_winrate_count: 9.49,
      total_bonus: 0.0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (id) {
    fakeList = fakeList.filter((item) => item.id === parseInt(id.toString()))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getMemberRemarkList = async (params: Request.GetMemberRemarkList) => {
  const fakeList: Response.GetMemberRemarkList = [
    {
      id: 1,
      content: "親愛的 jack001 您好，您2023-01-01共獲得佣金 USD 12,222，已派發至您的錢包，祝您遊戲愉快，謝謝",
      creation_date: 1685548800000,
      add_personnel: "管理者A"
    },
    {
      id: 2,
      content: "親愛的 jack002 您好，您2023-01-01共獲得佣金 USD 12,222，已派發至您的錢包，祝您遊戲愉快，謝謝",
      creation_date: 1685548800000,
      add_personnel: "管理者B"
    },
    {
      id: 3,
      content: "親愛的 jack003 您好，您2023-01-01共獲得佣金 USD 12,222，已派發至您的錢包，祝您遊戲愉快，謝謝",
      creation_date: 1685548800000,
      add_personnel: "管理者B"
    },
    {
      id: 4,
      content: "親愛的 jack004 您好，您2023-01-01共獲得佣金 USD 12,222，已派發至您的錢包，祝您遊戲愉快，謝謝",
      creation_date: 1685548800000,
      add_personnel: "管理者B"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberRemarkList> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}

export const getMemberOperationReportList = async (params: Request.GetMemberOperationReportList) => {
  const fakeList: Response.GetMemberOperationReportList = [
    {
      id: 1,
      project: "會員中心",
      motion: "管理中心",
      content: "刪除 取款銀行卡，[OOO銀行][65565-85411-021211]",
      creation_date: 1685548800000,
      ip: "180.111.52.2 (美國)",
      device: "Windows / Chrome"
    },
    {
      id: 2,
      project: "會員中心",
      motion: "管理中心",
      content: "刪除 取款銀行卡，[OOO銀行][65565-85411-021211]",
      creation_date: 1685548800000,
      ip: "180.111.52.2 (美國)",
      device: "Windows / Chrome"
    },
    {
      id: 3,
      project: "會員中心",
      motion: "管理中心",
      content: "刪除 取款銀行卡，[OOO銀行][65565-85411-021211]",
      creation_date: 1685548800000,
      ip: "180.111.52.2 (美國)",
      device: "Windows / Chrome"
    },
    {
      id: 4,
      project: "會員中心",
      motion: "管理中心",
      content: "刪除 取款銀行卡，[OOO銀行][65565-85411-021211]",
      creation_date: 1685548800000,
      ip: "180.111.52.2 (美國)",
      device: "Windows / Chrome"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberOperationReportList> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}

export const getMemberCommisionReportList = async (params: Request.GetMemberCommisionReport) => {
  const { id, offset, size } = params

  let fakeList: Response.GetMemberCommisionReport = [
    {
      id: 1,
      settlement_date: 1693295184381,
      commission_group: COMMISSION_GROUP.Enums.Default,
      settle_cycle: "每日結算",
      currency: CURRENCY_TYPE.Enums.TWD,
      product_type: 1,
      effective_sales_volume: 13579,
      ratio: 1,
      commission_amount: 13579,
      reward_type: 1,
      dispatch_date: 1693295184381,
      status: REWARD_STATUS.Enums.Done,
      member_tag: "佣金黑名單"
    },
    {
      id: 2,
      settlement_date: 1693295184381,
      commission_group: COMMISSION_GROUP.Enums.Default,
      settle_cycle: "每日結算",
      currency: CURRENCY_TYPE.Enums.USD,
      product_type: 1,
      effective_sales_volume: 13579,
      ratio: 1,
      commission_amount: 13579,
      reward_type: 1,
      dispatch_date: 1693295184381,
      status: REWARD_STATUS.Enums.Done,
      member_tag: ""
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberCommisionReport> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {
      total_ratio_amount: 2,
      total_commission_amount: 27158
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (id) {
    fakeList = fakeList.filter((item) => item.id === parseInt(id.toString()))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getMemberCommisionReportDetail = async (params: Request.GetMemberCommisionReportDetail) => {
  const { id, offset, size } = params

  let fakeList: Response.GetMemberCommisionReportDetail = [
    {
      id: 1,
      bet_number: "202308125213501011",
      bet_date: 1693295184381,
      settlement_date: 1693295184381,
      status: 2,
      currency: CURRENCY_TYPE.Enums.TWD,
      product: "WOW",
      game: "狂暴野牛",
      bet_amount: 13579,
      validate_bet: 13579,
      winlose: 13579,
      winrate_count: "9.49%",
      event_amount: 0.0
    },
    {
      id: 2,
      bet_number: "202308125213501011",
      bet_date: 1693295184381,
      settlement_date: 1693295184381,
      status: 2,
      currency: CURRENCY_TYPE.Enums.USD,
      product: "WOW",
      game: "狂暴野牛",
      bet_amount: 13579,
      validate_bet: 13579,
      winlose: 13579,
      winrate_count: "9.49%",
      event_amount: 0
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberCommisionReportDetail> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {
      total_deposit_amount: 13579,
      total_bet_amount: 13579,
      total_validate_bet: 13579,
      total_winlose: 13579,
      total_winrate_count: 9.49,
      total_bonus: 0.0
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size
  if (id) {
    fakeList = fakeList.filter((item) => item.id === parseInt(id.toString()))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getMemberPrivateMessage = async (params: Request.GetMemberPrivateMessage) => {
  const fakeList: Response.GetMemberPrivateMessage = [
    {
      id: 1,
      sequence: 1,
      type: SITE_MESSAGE_TYPE.Enums.DiscountNotification,
      title: "2023-01-01佣金派發通知",
      content: "親愛的 jack001 您好，您2023-01-01共獲得佣金 USD 12,222，已派發至您的錢包，祝您遊戲愉快，謝謝",
      send_time: 1685548800000,
      status: "已讀"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberPrivateMessage> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}
