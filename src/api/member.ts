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
  MEMBER_TAG_TYPE
} from "@/utils/constants"

export const getMemberList = async (params: Request.GetMemberList) => {
  console.log("get member list payload:")
  console.log(params)

  const { member_account, page, perPage } = params

  let fakeList: Response.GetMemberList = [
    {
      id: 10,
      account: "s0293",
      recommender: "efnf",
      member_level: 1,
      member_tag: 5,
      enable_or_disable: 1,
      last_login_time: 1693295184381,
      registration_time: 1693295184381,
      account_frozen: false
    },
    {
      id: 12,
      account: "s0293",
      recommender: "jhow",
      member_level: 1,
      member_tag: 4,
      enable_or_disable: 1,
      last_login_time: 1694431921753,
      registration_time: 1694431921753,
      account_frozen: true
    },
    {
      id: 13,
      account: "s0350",
      recommender: "efnf",
      member_level: 1,
      member_tag: 2,
      enable_or_disable: 0,
      last_login_time: 1694664563769,
      registration_time: 1694664563769,
      account_frozen: false
    },
    {
      id: 14,
      account: "CMS",
      recommender: "test",
      member_level: 1,
      member_tag: 1,
      enable_or_disable: 0,
      last_login_time: 1694877581363,
      registration_time: 1694877581363,
      account_frozen: false
    },
    {
      id: 15,
      account: "CMS1",
      recommender: "test",
      member_level: 1,
      member_tag: 1,
      enable_or_disable: 1,
      last_login_time: 1694877821327,
      registration_time: 1694877821327,
      account_frozen: false
    },
    {
      id: 16,
      account: "CMS2",
      recommender: "test",
      member_level: 1,
      member_tag: 2,
      enable_or_disable: 1,
      last_login_time: 1694877889263,
      registration_time: 1694877889263,
      account_frozen: false
    },
    {
      id: 17,
      account: "CMS3",
      recommender: "test",
      member_level: 1,
      member_tag: 1,
      enable_or_disable: 1,
      last_login_time: 1694878037101,
      registration_time: 1694878037101,
      account_frozen: true
    },
    {
      id: 18,
      account: "s0351",
      recommender: "efnf",
      member_level: 1,
      member_tag: 2,
      enable_or_disable: 1,
      last_login_time: 1695042264655,
      registration_time: 1695042264655,
      account_frozen: false
    },
    {
      id: 19,
      account: "s0352",
      recommender: "efnf",
      member_level: 1,
      member_tag: 2,
      enable_or_disable: 1,
      last_login_time: 1695043219136,
      registration_time: 1695043219136,
      account_frozen: false
    },
    {
      id: 20,
      account: "s0355",
      recommender: "efnf",
      member_level: 1,
      member_tag: 1,
      enable_or_disable: 1,
      last_login_time: 1695043325175,
      registration_time: 1695043325175,
      account_frozen: false
    },
    {
      id: 21,
      account: "s0250",
      recommender: "efnf",
      member_level: 1,
      member_tag: 1,
      enable_or_disable: 1,
      last_login_time: 1695107290236,
      registration_time: 1695107290236,
      account_frozen: true
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberList> = {
    code: 0,
    message: "",
    data: [],
    pagination: {
      size: perPage,
      offset: page,
      total: 0
    }
  }

  const startCount = (page - 1) * perPage
  const endCount = page * perPage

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
  const { page, perPage } = params

  const fakeList: Response.GetMemberLevelSetings = [
    {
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
    code: 0,
    message: "",
    data: fakeList,
    pagination: {
      size: perPage,
      offset: page,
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
  const { member_account, page, perPage } = params

  let fakeList: Response.GetMemberLevelModify = [
    {
      id: 10,
      member_account: "Jack001",
      recommender: "apple001",
      member_level: 0,
      birthday: "07-28",
      member_tag: 3,
      member_status: 1
    },
    {
      id: 11,
      member_account: "mick01",
      recommender: "apple001",
      member_level: 0,
      birthday: "07-28",
      member_tag: 0,
      member_status: 1
    },
    {
      id: 12,
      member_account: "andy001",
      recommender: "apple001",
      member_level: 0,
      birthday: "07-28",
      member_tag: 1,
      member_status: 1
    },
    {
      id: 13,
      member_account: "ccaaf001",
      recommender: "apple001",
      member_level: 0,
      birthday: "07-28",
      member_tag: 5,
      member_status: 1
    },
    {
      id: 14,
      member_account: "nash854554",
      recommender: "apple001",
      member_level: 0,
      birthday: "07-28",
      member_tag: 6,
      member_status: 0
    },
    {
      id: 15,
      member_account: "kobe666",
      recommender: "apple001",
      member_level: 0,
      birthday: "07-28",
      member_tag: 2,
      member_status: 0
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberLevelModify> = {
    code: 0,
    message: "",
    data: [],
    pagination: {
      size: perPage,
      offset: page,
      total: 0
    }
  }

  const startCount = (page - 1) * perPage
  const endCount = page * perPage

  if (member_account) {
    fakeList = fakeList.filter((item) => item.member_account.includes(member_account))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getMemberLevelHistory = async (params: Request.GetMemberLevelHistory) => {
  const { page, perPage } = params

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
    code: 0,
    message: "",
    data: [],
    pagination: {
      size: perPage,
      offset: page,
      total: 0
    }
  }

  const startCount = (page - 1) * perPage
  const endCount = page * perPage

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getMemberLevelRewardDetail = async (params: Request.GetMemberLevelRewardDetail) => {
  const { page, perPage } = params

  const fakeList: Response.GetMemberLevelRewardDetail = [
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

  const fakeRes: Response.BaseResponse<Response.GetMemberLevelRewardDetail> = {
    code: 0,
    message: "",
    data: [],
    pagination: {
      size: perPage,
      offset: page,
      total: 0
    }
  }

  const startCount = (page - 1) * perPage
  const endCount = page * perPage

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getMemberQuota = async (params: Request.GetMemberQuota) => {
  const { page, perPage } = params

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
    code: 0,
    message: "",
    data: [],
    pagination: {
      size: perPage,
      offset: page,
      total: 0
    }
  }

  const startCount = (page - 1) * perPage
  const endCount = page * perPage

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getMemberTagList = async (params: Request.GetMemberTagList) => {
  const { page, perPage } = params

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
    code: 0,
    message: "",
    data: [],
    pagination: {
      size: perPage,
      offset: page,
      total: 0
    }
  }

  const startCount = (page - 1) * perPage
  const endCount = page * perPage

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
