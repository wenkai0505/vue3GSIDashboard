import * as fakeData from "@/api/fakeData/dayReportDetail"
import { get } from "@/utils/request"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { ERROR_CODE, CURRENCY_TYPE } from "@/utils/constants"
import { useCommon } from "@/hook/useCommon"
import { format } from "date-fns"

// CashReport Level One
export const getCashReportList = async (params: Request.GetCashReportList) => {
  const { genTimeFormat } = useCommon()
  const payload = {
    master_id: params.adminAgentAccount,
    currency_id: params.currency,
    agent_id: params.agentAccount,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  return await get<Response.GetCashReportItem>("/cash/report/list", payload, {
    name: "getCashReportList"
  })
}

// CashReport Level One Report Export
export const getCashReportExport = async (params: Request.GetCashReportList) => {
  const { genTimeFormat } = useCommon()
  const payload = {
    agent_id: params.agentAccount,
    currency_id: params.currency,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }
  const response = await get<any>("/cash/report/list/export", payload, {
    name: "getCashReportExport",
    responseType: "blob"
  })
  return response
}

// CashReport Level Two
// generalAgent
export const getGeneralAgentCashReportDetail = async (params: Request.GetCashReportDetail) => {
  const payload = {
    date: params.date,
    currency_id: params.currencyId,
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetCashReportItem>("/cash/report/agent/list", payload, {
    name: "getGeneralAgentCashReportDetail"
  })
}
// agent
export const getAgentCashReportDetail = async (params: Request.GetCashReportDetail) => {
  const payload = {
    date: params.date,
    currency_id: params.currencyId,
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetCashReportItem>("/cash/report/member/list", payload, {
    name: "getAgentCashReportDetail"
  })
}

// admin
export const getAdminCashReportDetail = async (params: Request.GetCashReportDetail) => {
  const payload = {
    date: params.date,
    currency_id: params.currencyId,
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetCashReportItem>("/cash/report/master/list", payload, {
    name: "getAdminCashReportDetail"
  })
}

// CashReport Level Two Report Export
// generalAgent
export const getGeneralAgentCashReportAgentExport = async (params: Request.GetCashReportDetail) => {
  const payload = {
    date: params.date,
    currency_id: params.currencyId,
    offset: params.offset,
    size: params.size
  }
  const response = await get<any>("/cash/report/list/export", payload, {
    name: "getGeneralAgentCashReportAgentExport",
    responseType: "blob"
  })
  return response
}
// agent
export const getAgentCashReportAgentExport = async (params: Request.GetCashReportDetail) => {
  const payload = {
    date: params.date,
    currency_id: params.currencyId,
    offset: params.offset,
    size: params.size
  }
  const response = await get<any>("/cash/report/member/list/export", payload, {
    name: "getAgentCashReportAgentExport",
    responseType: "blob"
  })
  return response
}

// CashReport Level Three
// agent
export const getAgentCashReportAgentMemberDetail = async (params: Request.GetCashReportDetail) => {
  return await get<Response.GetAgentCashReportAgentMemberItem>(`/member/${params.memberId}/transaction/list`, {})
}

// export const getDepositReportList = async (params: Request.GetDepositReportList) => {
// const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

// let fakeList: Response.GetDepositReportList = [
//   {
//     id: 10,
//     deposit_number: "B2023082800001",
//     agent_account: "a001",
//     agent_name: "澳門銀河娛樂城",
//     member_account: "Jack001",
//     submit_date: "2024-03-26T07:35:34Z",
//     currency: "USD",
//     payment_gateway_name: "Bigpayz Internet Banking",
//     payment_type: 1,
//     amount: "300",
//     deduction_fee: "3",
//     promotion_amount: "300",
//     audit_amount: "0",
//     actual_amount: "594",
//     status: 1,
//     verified_date: "2024-04-01T07:21:52Z"
//   },
//   {
//     id: 12,
//     deposit_number: "B2023082800002",
//     agent_account: "a001",
//     agent_name: "澳門銀河娛樂城",
//     member_account: "Jack001",
//     submit_date: "2024-03-26T07:35:34Z",
//     currency: "USD",
//     payment_gateway_name: "Bigpayz Internet Banking",
//     payment_type: 1,
//     amount: "10000",
//     deduction_fee: "100",
//     promotion_amount: "5000",
//     audit_amount: "0",
//     actual_amount: "14900",
//     status: 1,
//     verified_date: "2024-04-01T07:21:52Z"
//   },
//   {
//     id: 10,
//     deposit_number: "B2023082800003",
//     agent_account: "a001",
//     agent_name: "澳門銀河娛樂城",
//     member_account: "Jack001",
//     submit_date: "2024-03-26T07:35:34Z",
//     currency: "USD",
//     payment_gateway_name: "Bigpayz Internet Banking",
//     payment_type: 2,
//     amount: "500",
//     deduction_fee: "5",
//     promotion_amount: "0",
//     audit_amount: "0",
//     actual_amount: "495",
//     status: 2,
//     verified_date: "2024-04-01T07:21:52Z"
//   },
//   {
//     id: 10,
//     deposit_number: "B2023082800004",
//     agent_account: "a001",
//     agent_name: "澳門銀河娛樂城",
//     member_account: "Jack001",
//     submit_date: "2024-03-26T07:35:34Z",
//     currency: "USD",
//     payment_gateway_name: "Bigpayz Internet Banking",
//     payment_type: 3,
//     amount: "1000",
//     deduction_fee: "10",
//     promotion_amount: "0",
//     audit_amount: "0",
//     actual_amount: "990",
//     status: 3,
//     verified_date: "2024-04-01T07:21:52Z"
//   }
// ]

// const fakeRes: Response.BaseResponse<Response.GetDepositReportList> = {
//   code: 0,
//   msg: "",
//   data: [],
//   pagination: {
//     size: size,
//     offset: offset === 0 ? 1 : offset,
//     total: 0
//   },
//   total: {
//     total_deposit: total_deposit,
//     total_withdrawal_amount: total_withdrawal_amount,
//     total_entry_exit: total_entry_exit
//   }
// }

// const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
// const endCount = (fakeRes.pagination?.offset ?? 1) * size

// fakeRes.pagination!.total = fakeList.length

// fakeRes.data = fakeList.slice(startCount, endCount)
// return await fakeRes
// }

export const getDepositReportList = async (params: Request.GetDepositReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    id: params.depositNumber,
    currency_id: params.currency,
    member_account: params.memberAccount,
    status: params.saveStatus,
    date_type: params.dateType + 1,
    start_date: genTimeFormat(params.start),
    end_date: genTimeFormat(params.end)
  }

  return await get<Response.GetDepositReportList>("/deposit_entry/history/list", payload, {
    name: "getDepositReportList"
  })
}

export const getWithdrawalReportList = async (params: Request.GetWithdrawalReportList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetWithdrawalReportList = [
    {
      id: 10,
      withdrawal_number: "B2023082800001",
      master_agent_account: "a168",
      master_agent_name: "168集團",
      agent_account: "a001",
      agent_name: "澳門銀河娛樂城",
      member_account: "Jack001",
      submit_date: "2024-03-26T07:35:34Z",
      currency: "USD",
      payment_gateway_name: "Bigpayz Internet Banking",
      payment_type: 3,
      amount: "300",
      deduction_fee: "5",
      promotion_amount: "0",
      actual_amount: "295",
      status: 1,
      verified_date: "2024-03-26T07:35:34Z"
    },
    {
      id: 12,
      withdrawal_number: "B2023082800001",
      master_agent_account: "a168",
      master_agent_name: "168集團",
      agent_account: "a001",
      agent_name: "澳門銀河娛樂城",
      member_account: "Jack001",
      submit_date: "2024-03-26T07:35:34Z",
      currency: "USD",
      payment_gateway_name: "Bigpayz Internet Banking",
      payment_type: 2,
      amount: "515",
      deduction_fee: "15",
      promotion_amount: "0",
      actual_amount: "500",
      status: 2,
      verified_date: "2024-03-26T07:35:34Z"
    },
    {
      id: 12,
      withdrawal_number: "B2023082800001",
      master_agent_account: "a168",
      master_agent_name: "168集團",
      agent_account: "a001",
      agent_name: "澳門銀河娛樂城",
      member_account: "Jack001",
      submit_date: "2024-03-26T07:35:34Z",
      currency: "USD",
      payment_gateway_name: "Bigpayz Internet Banking",
      payment_type: 2,
      amount: "100",
      deduction_fee: "0",
      promotion_amount: "0",
      actual_amount: "100",
      status: 3,
      verified_date: "2024-03-26T07:35:34Z"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetWithdrawalReportList> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {
      total_deposit: total_deposit,
      total_withdrawal_amount: total_withdrawal_amount,
      total_entry_exit: total_entry_exit
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

// ProductBetReport Level One
export const getProductBetReportList = async (params: Request.GetProductBetReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    master_id: params.adminAgentAccount,
    currency_id: params.currency,
    game_type: params.code,
    product_code: params.game_type,
    agent_id: params.agentAccount,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  return await get<Response.GetProductBetReportList>("/product/report/list", payload, {
    name: "getProductBetReportList"
  })
}

// ProductBetReport Level One Report Export
export const getProductBetReportExport = async (params: Request.GetProductBetReportList) => {
  const { genTimeFormat } = useCommon()
  const payload = {
    agent_id: params.agentAccount,
    currency_id: params.currency,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }
  const response = await get<any>("/product/report/list/export", payload, {
    name: "getProductBetReportExport",
    responseType: "blob"
  })
  return response
}

export const getProductBetReportAgentDetail = async (params: Request.GetProductBetReportList) => {
  const { moneyFormat } = useCommon()
  const payload = {
    product_code: params.id,
    currency_id: params.currency_id,
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetProductBetReportList>("/product/report/member/list", payload, {
    name: "getProductBetReportAgentDetail"
  })
}

export const getProductBetReportGeneralAgentDetail = async (params: Request.GetProductBetReportList) => {
  const payload = {
    product_id: params.product_id,
    currency_id: params.currency_id
  }
  return await get<Response.GetProductBetReportList>("/agent/report/list", payload, {
    name: "getProductBetReportGeneralAgentDetail"
  })
}
export const getBetReportList = async (params: Request.GetBetReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    currency_id: params.currency,
    product_code: params.product_code,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  return await get<Response.GetBetReportList>("/bet/report/list", payload, {
    name: "getBetReportList"
  })
}

export const getBetReportDetail = async (params: Request.GetBetReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    currency_id: params.currency,
    product_code: params.product_code,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  return await get<Response.GetProductBetReportDetail>("/product/report/member/list", payload, {
    name: "getBetReportDetail"
  })
}

export const getBetReportProductDetail = async (params: Request.GetBetReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    currency_id: params.currency,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  return await get<Response.GetBetReportProductDetail>("/product/report/list", payload, {
    name: "getBetReportProductDetail"
  })
}

export const getMemberBetReportDetail = async (params: Request.GetMemberBetReportDetail) => {
  const { genTimeFormat, moneyFormat } = useCommon()

  const payload = {
    currency_id: params.currency,
    product_code: params.product_code,
    member_id: params.member_id,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd HH:mm:ss"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd HH:mm:ss"),
    settled_start: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd HH:mm:ss"),
    settled_end: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd HH:mm:ss"),
    code: params.betNumber,
    game_type: params.code,
    offset: params.offset,
    size: params.size
  }
  if (params.dateType === 1) {
    payload.start_date = format(Number(params.start), "yyyy-MM-dd'T'HH:mm:ss'Z'")
    payload.end_date = format(Number(params.end), "yyyy-MM-dd'T'HH:mm:ss'Z'")
    delete payload.settled_start
    delete payload.settled_end
  } else {
    payload.settled_start = format(Number(params.start), "yyyy-MM-dd'T'HH:mm:ss'Z'")
    payload.settled_end = format(Number(params.end), "yyyy-MM-dd'T'HH:mm:ss'Z'")
    delete payload.start_date
    delete payload.end_date
  }

  return await get<Response.GetMemberBetReportDetail>(`/member/${params.member_id}/wager/list`, payload, {
    name: "getMemberBetReportDetail"
  })
}
// masterAgentBetReportList
export const getMasterAgentBetReportList = async (params: Request.MasterAgentBetReportList) => {
  const { genTimeFormat } = useCommon()

  let payload = {
    master_id: params.adminAgentAccount,
    currency_id: params.currency,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    game_type: params.code,
    product_code: params.game_type,
    offset: params.offset,
    size: params.size
  }
  return get<Response.GetMasterAgentBetReportList>("/master/report/list", payload, {
    name: "getMasterAgentBetReportList"
  })
}

// agentBetReport
export const getAgentBetReportList = async (params: Request.GetAgentBetReportList) => {
  const { genTimeFormat } = useCommon()

  let payload = {
    agent_id: params.agentAccount,
    currency_id: params.currency,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    game_type: params.code,
    product_code: params.game_type,
    offset: params.offset,
    size: params.size
  }
  return get<Response.GetAgentBetReportList>("/agent/report/list", payload, {
    name: "getAgentBetReportList"
  })
}

export const getBetRecordList = async (params: Request.GetBetRecordList) => {
  const { genTimeFormat } = useCommon()

  let payload = {
    currency_id: params.currency,
    code: params.orderNumber,
    member_account: params.memberAccount,
    game_type: params.code,
    product_id: params.game_type,
    date_type: params.dateType,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  return get<Response.GetBetRecordList>("/wager/list", payload, {
    name: "getBetRecordList"
  })
}

// UserReport Level One
export const getUserReportList = async (params: Request.GetUserReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    master_id: params.adminAgentAccount,
    agent_id: params.agentAccount,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  return await get<Response.GetUserReportItem>("/traffic/report/list", payload, {
    name: "getUserReportList"
  })
}

// UserReport Level One Report Export
export const getUserReportExport = async (params: Request.GetUserReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    agent_id: params.agentAccount,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }
  const response = await get<any>("/traffic/report/list/export", payload, {
    name: "getUserReportExport",
    responseType: "blob"
  })
  return response
}

// UserReport Level Two
// GeneralAgentDetail
export const getUserReportGeneralAgentList = async (params: Request.GetUserReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    date: genTimeFormat(params.date as any, "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  return await get<Response.GetUserReportItem>("/traffic/report/agent/list", payload, {
    name: "getUserReportGeneralAgentList"
  })
}

// UserReport Level Two Report Export
export const getUserReportGeneralAgentExport = async (params: Request.GetUserReportGeneralAgentExport) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    date: genTimeFormat(params.date as any, "yyyy-MM-dd")
  }

  const response = await get<Response.GetUserReportItem>("/traffic/report/agent/list/export", payload, {
    name: "getUserReportGeneralAgentExport",
    responseType: "blob"
  })
  return response
}

// UserReport Level Two
// admin
export const getUserReportAdminList = async (params: Request.GetUserReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    date: genTimeFormat(params.date as any, "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetUserReportItem>("/traffic/report/master/list", payload, {
    name: "getUserReportAdminList"
  })
}

// agent
export const getUserReportAgentList = async (params: Request.GetUserReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    date: genTimeFormat(params.date as any, "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetUserReportItem>("/cash/report", payload, {
    name: "getUserReportAgentList"
  })
}

export const getDayReportList = async (params: Request.GetDayReportList) => {
  const { id, date, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetDayReportList = [
    {
      id: 10,
      date: 1693495184381,
      active_player: "252,123",
      new_rigister: "685"
    },
    {
      id: 11,
      date: 1693495184381,
      active_player: "244",
      new_rigister: "456"
    },
    {
      id: 12,
      date: 1642495184381,
      active_player: "252,123",
      new_rigister: "685.00"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetDayReportList> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {
      total_deposit: total_deposit,
      total_withdrawal_amount: total_withdrawal_amount,
      total_entry_exit: total_entry_exit
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getAccountFlowList = async (params: Request.GetAccountFlowList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    member_account: params.memberAccount,
    currency_id: params.currency,
    wallet_trans_type_id: params.accountFlowType,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd HH:mm:ss"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd HH:mm:ss"),
    offset: params.offset,
    size: params.size
  }
  return await get<Response.GetAccountFlowList>("/wallet_trans/list", payload, {
    name: "getAccountFlowList"
  })
}

export const getDayReportDateDetail = async (params: Request.GetDayReportDetail) => {
  const { offset, size } = params

  const fakeList = fakeData.dayReportDateDetail

  const fakeRes: Response.BaseResponse<Response.GetDayReportDateDetailList> = {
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

export const getDayReportRegistDetail = async (params: Request.GetDayReportDetail) => {
  const { offset, size } = params

  const fakeList = fakeData.dayReportRegistDetail

  const fakeRes: Response.BaseResponse<Response.GetDayReportRegistDetailList> = {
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
