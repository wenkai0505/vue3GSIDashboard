import { REWARD_TYPE } from "@/utils/constants"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, post, put } from "@/utils/request"

// CommissionDetail
export const getCommissionDetailList = async (params: Request.GetCommissionDetailList) => {
  const payload = {
    group_name: params.group_name,
    currency_id: params.currency,
    start_date: params.start,
    end_date: params.end,
    dispatch_type: params.rewardType,
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetCommissionDetailList>("/rebate/event/list", payload, {
    name: "getCommissionDetailList"
  })
}

export const getCommssionDetailDetail = async (params: any) => {
  const payload = {
    group_name: params.group_name,
    currency_id: params.currency,
    start_date: params.start,
    end_date: params.end,
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetCommissionDetailList>(`/rebate/event/${params.id}/entry/list`, payload, {
    name: "getCommssionDetailDetail"
  })
}

// 全部派發
export const postCommssionDetailDistributeAll = async (params: Request.postCommssionDistributeAll) => {
  const payload = {
    currency_id: params.currency_id,
    dispatch_type: Number(params.dispatch_type)
  }
  return post(`/rebate/event/${params.id}/dispatch/batch`, payload, {
    name: "postCommssionDetailDistributeAll"
  })
}

// 強制派發
export const postCommssionDetailMandatoryDistribution = async (params: Request.postCommssionMandatoryDistribution) => {
  return post(
    `/rebate/event/${params.event_id}/entry/${params.entry_id}`,
    {},
    {
      name: "postCommssionDetailMandatoryDistribution"
    }
  )
}

// CommissionSetting
export const getCommssionSettingList = async (params: Request.GetCommissionSettingList) => {
  const payload = {
    group_name: params.groupName,
    start_date: params.start,
    end_date: params.end,
    dispatch_type: params.rewardType,
    enable: params.enable,
    lang: params.lang,
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetCommissionSettingList>("/rebate/group/list", payload, {
    name: "GetCommissionSettingList"
  })
}

export const getCommssionSettingSingleList = async (params: Request.GetCommissionSettingList) => {
  return await get<Response.GetCommissionSettingList>(
    `/rebate/group/${params.id}`,
    {},
    {
      name: "getCommssionSettingSingleList"
    }
  )
}

export const updateCommssionSetting = async (params: Request.GetCommissionSettingList) => {
  return await put<Response.GetCommissionSettingList>(
    `/rebate/group/${params.id}`,
    {},
    {
      name: "updateCommssionSetting"
    }
  )
}

export const getCommssionList = async (params: any) => {
  console.log("get commission list payload:")
  console.log(params)

  const { member_account, offset, size } = params

  let fakeList: any = [
    {
      id: 10,
      group_name: "群组1",
      settle_cycle_start: 1685548800000,
      settle_cycle_end: 0,
      commission_group: "黃金VIP",
      reward_count: 1036,
      birthday_count: 132,
      block_count: 7,
      distribute_type: REWARD_TYPE.Enums.Auto
    },
    {
      id: 10,
      group_name: "群组2",
      settle_cycle_start: 1685548800000,
      settle_cycle_end: 0,
      commission_group: "黃金VIP",
      reward_count: 1036,
      birthday_count: 132,
      block_count: 7,
      distribute_type: REWARD_TYPE.Enums.Auto
    },
    {
      id: 10,
      group_name: "群组3",
      settle_cycle_start: 1685548800000,
      settle_cycle_end: 0,
      commission_group: "黃金VIP",
      reward_count: 1036,
      birthday_count: 132,
      block_count: 7,
      distribute_type: REWARD_TYPE.Enums.Auto
    }
  ]

  const fakeRes: any = {
    code: 0,
    message: "",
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
    fakeList = fakeList.filter((item: any) => item.account.includes(member_account))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
export const getCommssionDetail = async (params: any) => {
  const { member_account, offset, size } = params

  let fakeList: any = [
    {
      id: 10,
      member_account: "会员1",
      currency: "MYR",
      validate_bet: 1685548800000,
      ratio: 0,
      commission_amount: 1036,
      block_send_tag: 132,
      dispatch_date: "2023-08-02 13:55:12",
      status: "Active"
    }
  ]

  const fakeRes: any = {
    code: 0,
    message: "",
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
    fakeList = fakeList.filter((item: any) => item.account.includes(member_account))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getCommssionDetailList = async (params: any) => {
  const { member_account, offset, size } = params

  let fakeList: any = {
    // {
    //   id: 1, // unique identifier for the row
    //   PHP: 123.45,
    //   KVND: 678.9,
    //   SGD: 234.56,
    //   MYR: 345.67,
    //   CNY: 456.78,
    //   THB: 567.89,
    //   USD: 678.9,
    //   IDR: 789.01
    // }
    distribution_threshold: [
      {
        currency_id: 2,
        threshold: "1000.0020"
      },
      {
        currency_id: 4,
        threshold: "1000.0020"
      },
      {
        currency_id: 6,
        threshold: "1000.0020"
      }
    ],
    dispatch_amount_limit: [
      {
        currency_id: 2,
        amount: "1000.0020"
      },
      {
        currency_id: 4,
        amount: "1000.0020"
      }
    ],
    level_ids: [1, 12],
    label_ids: [1, 10],
    rebate_rate_config: [
      {
        game_type: 1,
        product_id: 1,
        currency_id: 2,
        rate: "0.01"
      },
      {
        game_type: 1,
        product_id: 1,
        currency_id: 4,
        rate: "0.02"
      },
      {
        game_type: 1,
        product_id: 2,
        currency_id: 2,
        rate: "0.03"
      },
      {
        game_type: 1,
        product_id: 2,
        currency_id: 4,
        rate: "0.04"
      },
      {
        game_type: 2,
        product_id: 1,
        currency_id: 2,
        rate: "0.05"
      },
      {
        game_type: 2,
        product_id: 1,
        currency_id: 4,
        rate: "0.06"
      }
    ]
  }

  const fakeRes: any = {
    code: 0,
    message: "",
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
    fakeList = fakeList.filter((item: any) => item.account.includes(member_account))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList
  return await fakeRes
}
