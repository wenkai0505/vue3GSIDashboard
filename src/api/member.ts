import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import {
  STATUS,
  MEMBER_LEVEL,
  MEMBER_LEVEL_MODIFY_TYPE,
  REWARD_TYPE,
  QUOTA_TYPE,
  QUOTA_MODIFY_REASON,
  MEMBER_TAG_TYPE,
  CURRENCY_TYPE,
  GIFT_TYPE,
  REWARD_STATUS,
  COMMISSION_GROUP,
  SITE_MESSAGE_TYPE
} from "@/utils/constants"

import { ERROR_CODE } from "@/utils/constants"
import * as fakeData from "@/api/fakeData/member"

export const getMemberList = async (params: Request.GetMemberList) => {
  console.log("get member list payload:")
  console.log(params)

  const { member_account, offset, size } = params

  let fakeList = fakeData.memberList

  const fakeRes: Response.BaseResponse<Response.GetMemberList> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: [],
    pagination: {
      size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    }
  }

  const startCount = (fakeRes.pagination.offset - 1) * size
  const endCount = fakeRes.pagination.offset * size

  if (member_account) {
    fakeList = fakeList.filter((item) => item.account.includes(member_account))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes

  // return AdminRequest({
  //   url: "/v1/credit-requisitions",
  //   method: "get",
  //   params: filterParams
  // })
}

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

export const getMemberLevelModify = async (params: Request.GetMemberLevelModify) => {
  const { member_account, status, offset, size } = params

  let fakeList: Response.GetMemberLevelModify = [
    {
      id: 10,
      member_account: "Jack001",
      recommender: "apple001",
      member_level: MEMBER_LEVEL.Enums.Normal,
      birthday: "07-28",
      member_tag: 3,
      member_status: 1
    },
    {
      id: 11,
      member_account: "mick01",
      recommender: "apple001",
      member_level: MEMBER_LEVEL.Enums.Diamond,
      birthday: "07-28",
      member_tag: 0,
      member_status: 1
    },
    {
      id: 12,
      member_account: "andy001",
      recommender: "apple001",
      member_level: MEMBER_LEVEL.Enums.Gold,
      birthday: "07-28",
      member_tag: 1,
      member_status: 1
    },
    {
      id: 13,
      member_account: "ccaaf001",
      recommender: "apple001",
      member_level: MEMBER_LEVEL.Enums.Platinum,
      birthday: "07-28",
      member_tag: 5,
      member_status: 1
    },
    {
      id: 14,
      member_account: "nash854554",
      recommender: "apple001",
      member_level: MEMBER_LEVEL.Enums.Normal,
      birthday: "07-28",
      member_tag: 6,
      member_status: 2
    },
    {
      id: 15,
      member_account: "kobe666",
      recommender: "apple001",
      member_level: MEMBER_LEVEL.Enums.Normal,
      birthday: "07-28",
      member_tag: 2,
      member_status: 2
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberLevelModify> = {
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

  if (status) {
    fakeList = fakeList.filter((item) => item.member_status === status)
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getMemberLevelHistory = async (params: Request.GetMemberLevelHistory) => {
  const { offset, size } = params

  const fakeList: Response.GetMemberLevelHistory = [
    {
      id: 10,
      modify_date: 1692417720000,
      operator: "apple001",
      member_level: 1,
      modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Single,
      modify_reason: "客服調整"
    },
    {
      id: 11,
      modify_date: 1692417720000,
      operator: "apple001",
      member_level: 1,
      modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.FileImport,
      modify_reason: "客服調整"
    },
    {
      id: 12,
      modify_date: 1692417720000,
      operator: "apple001",
      member_level: 1,
      modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.FileImport,
      modify_reason: "客服調整"
    },
    {
      id: 13,
      modify_date: 1692417720000,
      operator: "apple001",
      member_level: 1,
      modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Multi,
      modify_reason: "客服調整"
    },
    {
      id: 14,
      modify_date: 1692417720000,
      operator: "apple001",
      member_level: 1,
      modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Multi,
      modify_reason: "客服調整"
    },
    {
      id: 15,
      modify_date: 1692417720000,
      operator: "apple001",
      member_level: 1,
      modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Multi,
      modify_reason: "客服調整"
    },
    {
      id: 16,
      modify_date: 1692417720000,
      operator: "apple001",
      member_level: 1,
      modify_type: MEMBER_LEVEL_MODIFY_TYPE.Enums.Multi,
      modify_reason: "客服調整"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberLevelHistory> = {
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

export const getMemberLevelHistoryDetails = async (params: Request.GetMemberLevelHistoryDetails) => {
  const { offset, size } = params

  const fakeList: Response.GetMemberLevelHistoryDetails = [
    {
      id: 1,
      member_account: "Jack001",
      recommender: "apple001",
      member_origin_level: MEMBER_LEVEL.Enums.Silver,
      member_level: MEMBER_LEVEL.Enums.Gold,
      birthday: 775353600000,
      member_tag: 3,
      status: true
    },
    {
      id: 2,
      member_account: "mick01",
      recommender: "apple001",
      member_origin_level: MEMBER_LEVEL.Enums.Initial,
      member_level: MEMBER_LEVEL.Enums.Silver,
      birthday: 482889600000,
      member_tag: 0,
      status: false
    },
    {
      id: 3,
      member_account: "andy001",
      recommender: "apple001",
      member_origin_level: MEMBER_LEVEL.Enums.Diamond,
      member_level: MEMBER_LEVEL.Enums.Platinum,
      birthday: 966384000000,
      member_tag: 0,
      status: true
    },
    {
      id: 4,
      member_account: "ccaaf001",
      recommender: "apple001",
      member_origin_level: MEMBER_LEVEL.Enums.Diamond,
      member_level: MEMBER_LEVEL.Enums.Platinum,
      birthday: 966384000000,
      member_tag: 2,
      status: true
    },
    {
      id: 5,
      member_account: "nash854554",
      recommender: "apple001",
      member_origin_level: MEMBER_LEVEL.Enums.Diamond,
      member_level: MEMBER_LEVEL.Enums.Platinum,
      birthday: 966384000000,
      member_tag: 1,
      status: false
    },
    {
      id: 6,
      member_account: "kobe666",
      recommender: "apple001",
      member_origin_level: MEMBER_LEVEL.Enums.Diamond,
      member_level: MEMBER_LEVEL.Enums.Platinum,
      birthday: 966384000000,
      member_tag: 4,
      status: true
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberLevelHistoryDetails> = {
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

export const getMemberQuota = async (params: Request.GetMemberQuota) => {
  const { offset, size } = params

  const fakeList: Response.GetMemberQuota = [
    {
      id: 10,
      order_number: "2023080810052",
      update_time: 1685548800000,
      member_account: "Jack001",
      modify_type: QUOTA_TYPE.Enums.ManualDeposit,
      currency: "USD",
      modify_reason: QUOTA_MODIFY_REASON.Enums.AbnormalCompensation,
      modify_amount: 1200,
      check_amount: 1200,
      operator: "客服A",
      remark: "進電反應額度異常"
    },
    {
      id: 11,
      order_number: "2023080810053",
      update_time: 1685548800000,
      member_account: "mick01",
      modify_type: QUOTA_TYPE.Enums.ManualDeposit,
      currency: "PHP",
      modify_reason: QUOTA_MODIFY_REASON.Enums.Promotion,
      modify_amount: 1200,
      check_amount: 1200,
      operator: "客服A",
      remark: "進電反應額度異常"
    },
    {
      id: 12,
      order_number: "2023080810054",
      update_time: 1685548800000,
      member_account: "andy001",
      modify_type: QUOTA_TYPE.Enums.ManualDeposit,
      currency: "CNY",
      modify_reason: QUOTA_MODIFY_REASON.Enums.Rebate,
      modify_amount: 1200,
      check_amount: 1200,
      operator: "客服A",
      remark: "進電反應額度異常"
    },
    {
      id: 13,
      order_number: "2023080810055",
      update_time: 1685548800000,
      member_account: "ccaaf001",
      modify_type: QUOTA_TYPE.Enums.ManualWithdraw,
      currency: "MYR",
      modify_reason: QUOTA_MODIFY_REASON.Enums.AbnormalCompensation,
      modify_amount: 1200,
      check_amount: 1200,
      operator: "客服A",
      remark: "進電反應額度異常"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberQuota> = {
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

export const getMemberTagList = async (params: Request.GetMemberTagList) => {
  const { offset, size } = params

  const fakeList: Response.GetMemberTagList = [
    {
      id: 1,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Deposit,
      name: "禁止入款",
      status: STATUS.Enums.Enable,
      remark: "系統預設"
    },
    {
      id: 2,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Withdraw,
      name: "禁止出款",
      status: STATUS.Enums.Disable,
      remark: "系統預設"
    },
    {
      id: 3,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Promotion,
      name: "禁止派發優惠",
      status: STATUS.Enums.Enable,
      remark: "系統預設"
    },
    {
      id: 4,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Betting,
      name: "疑似惡意玩家",
      status: STATUS.Enums.Enable,
      remark: "系統預設"
    },
    {
      id: 5,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Other,
      name: "自訂內容",
      status: STATUS.Enums.Disable,
      remark: "自訂內容"
    },
    {
      id: 6,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Other,
      name: "自訂內容",
      status: STATUS.Enums.Enable,
      remark: "自訂內容"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberTagList> = {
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

export const getMemberTagDetail = async (params: Request.GetMemberDetail) => {
  const { id } = params

  const fakeList: Response.GetMemberTagList = [
    {
      id: 1,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Deposit,
      name: "禁止入款",
      status: STATUS.Enums.Enable,
      remark: "系統預設"
    },
    {
      id: 2,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Withdraw,
      name: "禁止出款",
      status: STATUS.Enums.Disable,
      remark: "系統預設"
    },
    {
      id: 3,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Promotion,
      name: "禁止派發優惠",
      status: STATUS.Enums.Enable,
      remark: "系統預設"
    },
    {
      id: 4,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Betting,
      name: "疑似惡意玩家",
      status: STATUS.Enums.Enable,
      remark: "系統預設"
    },
    {
      id: 5,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Other,
      name: "自訂內容",
      status: STATUS.Enums.Disable,
      remark: "自訂內容"
    },
    {
      id: 6,
      member_tag_type: MEMBER_TAG_TYPE.Enums.Other,
      name: "自訂內容",
      status: STATUS.Enums.Enable,
      remark: "自訂內容"
    }
  ]
  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.GetMemberTagList> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem : undefined
  }

  return await fakeRes
}

export const getMemberDetail = async (params: Request.GetMemberDetail) => {
  const { id } = params

  const fakeList = fakeData.memberInformation
  const selectItem = fakeList.filter((item) => item.id === id)

  const fakeRes: Response.BaseResponse<Response.GetMemberInformation> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem : undefined
  }

  return await fakeRes
}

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

export const getBankSettingList = async (params: Request.GetBankSettingItem) => {
  const fakeList: Response.GetBankSettingList = [
    {
      id: 1,
      bank: "Paypro",
      card_number: "005121-0054-11233-22",
      currency: CURRENCY_TYPE.Enums.USD,
      account_name: "Lin OOO",
      created_on: 1685548800000,
      frequently_used_accounts: "- - -"
    },
    {
      id: 2,
      bank: "Paypro",
      card_number: "005121-0054-11233-22",
      currency: CURRENCY_TYPE.Enums.USD,
      account_name: "Lin OOO",
      created_on: 1685548800000,
      frequently_used_accounts: "- - -"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetBankSettingList> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}

export const getElectronicWalletList = async (params: Request.GetElectronicWalletItem) => {
  const fakeList: Response.GetElectronicWalletList = [
    {
      id: 1,
      payment_provider: "Paypro",
      wallet_address: "JipaXjfpqAJipaXjfpqAJipaXjfpqA",
      currency: CURRENCY_TYPE.Enums.MYR,
      verify_information: "依電子錢包規格而定",
      created_on: 1685548800000,
      frequently_used_accounts: "- - -"
    },
    {
      id: 4,
      payment_provider: "Paypro",
      wallet_address: "JipaXjfpqAJipaXjfpqAJipaXjfpqA",
      currency: CURRENCY_TYPE.Enums.SGD,
      verify_information: "依電子錢包規格而定",
      created_on: 1685548800000,
      frequently_used_accounts: "- - -"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetElectronicWalletList> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}

export const getVirtualCurrencyList = async (params: Request.GetVirtualCurrencyItem) => {
  const fakeList: Response.GetVirtualCurrencyList = [
    {
      id: 1,
      withdrawal_wallet: "Paypro",
      wallet_address: "JipaXjfpqAJipaXjfpqAJipaXjfpqA",
      currency: CURRENCY_TYPE.Enums.IDR,
      verify_information: "依電子錢包規格而定",
      created_on: 1685548800000,
      frequently_used_accounts: "- - -"
    },
    {
      id: 2,
      withdrawal_wallet: "Paypro",
      wallet_address: "JipaXjfpqAJipaXjfpqAJipaXjfpqA",
      currency: CURRENCY_TYPE.Enums.TWD,
      verify_information: "依電子錢包規格而定",
      created_on: 1685548800000,
      frequently_used_accounts: "- - -"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetVirtualCurrencyList> = {
    code: ERROR_CODE.Enums.Success,
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
}

export const getMemberTransactionReport = async (params: Request.GetMemberTransactionReport) => {
  const { id, offset, size, total_deposit_amount, total_withdrawal_amount } = params

  let fakeList: Response.GetMemberTransactionReport = [
    {
      id: 10,
      deposit_and_withdrawal_number: "B2023082800001",
      application_time: 1693295184381,
      currency: "USD",
      motion: 1,
      payment_provider: "Bigpayz Internet Banking",
      fund_method: 1,
      withdrawal_amounts: "--",
      total_deposits: "300.64",
      approval_time: 1693295184381,
      auditors: "Mike",
      deposit_amount: 0,
      withdrawal_amount: 0,
      total_amount: 300.64
    },
    {
      id: 11,
      deposit_and_withdrawal_number: "B2023082800001",
      application_time: 1693295184381,
      currency: "USD",
      motion: 1,
      payment_provider: "A+pay",
      fund_method: 2,
      withdrawal_amounts: "--",
      total_deposits: "685.00",
      approval_time: 1693295184381,
      auditors: "自動審核",
      deposit_amount: 0,
      withdrawal_amount: 0,
      total_amount: 685.0
    },
    {
      id: 12,
      deposit_and_withdrawal_number: "B2023082800001",
      application_time: 1693295184381,
      currency: "USD",
      motion: 1,
      payment_provider: "Help2Pay",
      fund_method: 3,
      withdrawal_amounts: "--",
      total_deposits: "685.00",
      approval_time: 1693295184381,
      auditors: "Andy",
      deposit_amount: 0,
      withdrawal_amount: 0,
      total_amount: 655.0
    },
    {
      id: 13,
      deposit_and_withdrawal_number: "B2023082800001",
      application_time: 1693295184381,
      currency: "USD",
      motion: 2,
      payment_provider: "GSPAY",
      fund_method: 1,
      withdrawal_amounts: "300.64",
      total_deposits: "--",
      approval_time: 1693295184381,
      auditors: "Jones",
      deposit_amount: 0,
      withdrawal_amount: 300.64,
      total_amount: 10
    },
    {
      id: 14,
      deposit_and_withdrawal_number: "B2023082800001",
      application_time: 1693295184381,
      currency: "USD",
      motion: 2,
      payment_provider: "GSPAY THB",
      fund_method: 3,
      withdrawal_amounts: "300.64",
      total_deposits: "--",
      approval_time: 1693295184381,
      auditors: "自動審核",
      deposit_amount: 0,
      withdrawal_amount: 300.64,
      total_amount: 10
    },
    {
      id: 15,
      deposit_and_withdrawal_number: "B2023082800001",
      application_time: 1693295184381,
      currency: "USD",
      motion: 2,
      payment_provider: "Tongspay USDT",
      fund_method: 3,
      withdrawal_amounts: "300.64",
      total_deposits: "--",
      approval_time: 1693295184381,
      auditors: "自動審核",
      deposit_amount: 0,
      withdrawal_amount: 300.64,
      total_amount: 10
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
      total_deposit_amount: 901.92,
      total_withdrawal_amount: 1670.64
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
