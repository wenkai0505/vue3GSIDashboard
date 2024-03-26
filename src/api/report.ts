import * as fakeData from "@/api/fakeData/dayReportDetail"
import { get } from "@/utils/request"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { ERROR_CODE, CURRENCY_TYPE } from "@/utils/constants"
import { useCommon } from "@/hook/useCommon"

// CashReport Level One
export const getCashReportList = async (params: Request.GetCashReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    currency_id: params.currency,
    agent_id: params.agentAccount,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  const res = await get<Response.GetCashReportItem>("/cash/report/list", payload, {
    name: "getCashReportList"
  })

  const fakeRes: Response.BaseResponse<Response.GetCashReportItem> = {
    code: 0,
    msg: "",
    data: {
      list: res.data.list,
      pagination: res.data.pagination,
      sub_total: {
        bet_count: res.data.summary.page.deposit,
        bet_amount: res.data.summary.page.withdraw,
        profit: res.data.summary.page.profit
      },
      total: {
        bet_count: res.data.summary.total.deposit,
        bet_amount: res.data.summary.total.withdraw,
        profit: res.data.summary.total.profit
      }
    }
  }

  return fakeRes
}

// CashReport Level One Report Export
export const getCashReportExport = async (params: Request.GetCashReportList) => {
  const { genTimeFormat } = useCommon()
  const payload = {
    agent_id: params.agentAccount,
    currency_id: params.currency,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd")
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
    currency_id: params.currencyId
  }
  const res = await get<Response.GetCashReportItem>("/cash/report/agent/list", payload, {
    name: "getGeneralAgentCashReportDetail"
  })

  const fakeRes: Response.BaseResponse<Response.GetCashReportItem> = {
    code: 0,
    msg: "",
    data: {
      list: res.data.list,
      pagination: res.data.pagination,
      sub_total: {
        bet_count: res.data.summary.page.deposit,
        bet_amount: res.data.summary.page.withdraw,
        profit: res.data.summary.page.profit
      },
      total: {
        bet_count: res.data.summary.total.deposit,
        bet_amount: res.data.summary.total.withdraw,
        profit: res.data.summary.total.profit
      }
    }
  }

  return fakeRes
}
// agent
export const getAgentCashReportDetail = async (params: Request.GetCashReportDetail) => {
  const payload = {
    date: params.date,
    currency_id: params.currencyId
  }
  const res = await get<Response.GetCashReportItem>("/cash/report/member/list", payload, {
    name: "getAgentCashReportDetail"
  })

  const fakeRes: Response.BaseResponse<Response.GetCashReportItem> = {
    code: 0,
    msg: "",
    data: {
      list: res.data.list,
      pagination: res.data.pagination,
      sub_total: {
        bet_count: res.data.summary.page.deposit,
        bet_amount: res.data.summary.page.withdraw,
        profit: res.data.summary.page.profit
      },
      total: {
        bet_count: res.data.summary.total.deposit,
        bet_amount: res.data.summary.total.withdraw,
        profit: res.data.summary.total.profit
      }
    }
  }

  return fakeRes
}

// CashReport Level Two Report Export
// generalAgent
export const getGeneralAgentCashReportAgentExport = async (params: Request.GetCashReportDetail) => {
  const payload = {
    date: params.date,
    currency_id: params.currencyId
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
    currency_id: params.currencyId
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
  const res = await get<Response.GetAgentCashReportAgentMemberItem>(`/member/${params.memberId}/transaction/list`, {})

  const fakeRes: Response.BaseResponse<Response.GetAgentCashReportAgentMemberItem> = {
    code: 0,
    msg: "",
    data: {
      list: res.data.list,
      pagination: res.data.pagination,
      sub_total: {
        total_deposit: res.data.summary.page.total_deposit,
        total_withdraw: res.data.summary.page.total_withdraw
      },
      total: {
        total_deposit: res.data.summary.total.total_deposit,
        total_withdraw: res.data.summary.total.total_withdraw
      }
    }
  }
  return fakeRes
}

export const getDepositReportList = async (params: Request.GetDepositReportList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetDepositReportList = [
    {
      id: 10,
      deposit_number: "B2023082800001",
      agent_account: "a001",
      agent_name: "澳門銀河娛樂城",
      member_account: "Jack001",
      date: 1693295184381,
      currency: 0,
      payment_provider: "Bigpayz Internet Banking",
      fund_method: 0,
      deposit_amount: "300",
      deposit_currency: "5",
      expense_deductions: "10",
      discount: "1537.44",
      audit: "1537.44",
      actual_deposit: "1537.44",
      save_status: "1537.44",
      approval_time: 1693295184381
    },
    {
      id: 12,
      deposit_number: "B2023082800002",
      agent_account: "a001",
      agent_name: "澳門銀河娛樂城",
      member_account: "Jack001",
      date: 1693295184381,
      currency: 0,
      payment_provider: "A+pay",
      fund_method: 0,
      deposit_amount: "300",
      deposit_currency: "5",
      expense_deductions: "10",
      discount: "1537.44",
      audit: "1537.44",
      actual_deposit: "1537.44",
      save_status: "1537.44",
      approval_time: 1693295184381
    },
    {
      id: 10,
      deposit_number: "B2023082800003",
      agent_account: "a001",
      agent_name: "澳門銀河娛樂城",
      member_account: "Jack001",
      date: 1693295184381,
      currency: 0,
      payment_provider: "Help2Pay",
      fund_method: 1,
      deposit_amount: "300",
      deposit_currency: "5",
      expense_deductions: "10",
      discount: "1537.44",
      audit: "1537.44",
      actual_deposit: "1537.44",
      save_status: "1537.44",
      approval_time: 1693295184381
    },
    {
      id: 10,
      deposit_number: "B2023082800004",
      agent_account: "a001",
      agent_name: "澳門銀河娛樂城",
      member_account: "Jack001",
      date: 1693295184381,
      currency: 0,
      payment_provider: "Bigpayz Internet Banking",
      fund_method: 2,
      deposit_amount: "300",
      deposit_currency: "5",
      expense_deductions: "10",
      discount: "1537.44",
      audit: "1537.44",
      actual_deposit: "1537.44",
      save_status: "1537.44",
      approval_time: 1693295184381
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetDepositReportList> = {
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
      application_time: 1693295184381,
      currency: 0,
      payment_provider: "Bigpayz Internet Banking",
      fund_method: 0,
      withdrawal_currency: "300",
      deduct_amount: "5",
      discount: "10",
      actual_withdrawal: "305",
      save_withdrawal_status: "1537.44",
      approval_time: 1693295184381
    },
    {
      id: 12,
      withdrawal_number: "B2023082800001",
      master_agent_account: "a168",
      master_agent_name: "168集團",
      agent_account: "a001",
      agent_name: "澳門銀河娛樂城",
      member_account: "Jack001",
      application_time: 1693295184381,
      currency: 0,
      payment_provider: "Bigpayz Internet Banking",
      fund_method: 1,
      withdrawal_currency: "300",
      deduct_amount: "5",
      discount: "10",
      actual_withdrawal: "305",
      save_withdrawal_status: "1537.44",
      approval_time: 1693295184381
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
    currency_id: params.currency,
    agent_id: params.agentAccount,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  const res = await get<Response.GetProductBetReportList>("/product/report/list", payload, {
    name: "getProductBetReportList"
  })

  const fakeRes: Response.BaseResponse<Response.GetProductBetReportList> = {
    code: 0,
    msg: "",
    data: {
      list: res.data.list,
      pagination: res.data.pagination,
      sub_total: {
        player_count: res.data.summary.page.player_count,
        bet_count: res.data.summary.page.bet_count,
        win_count: res.data.summary.page.win_count
      },
      total: {
        player_count: res.data.summary.total.player_count,
        bet_count: res.data.summary.total.bet_count,
        win_count: res.data.summary.total.win_count
      }
    }
  }

  return fakeRes
}

// ProductBetReport Level One Report Export
export const getProductBetReportExport = async (params: Request.GetProductBetReportList) => {
  const { genTimeFormat } = useCommon()
  const payload = {
    agent_id: params.agentAccount,
    currency_id: params.currency,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd")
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
    product_id: params.id,
    currency_id: params.currency_id
  }
  const res = await get<Response.GetProductBetReportList>("/product/report/member/list", payload, {
    name: "getProductBetReportAgentDetail"
  })

  const fakeRes: Response.BaseResponse<Response.GetProductBetReportList> = {
    code: 0,
    msg: "",
    data: {
      list: res.data.list,
      pagination: res.data.pagination,
      sub_total: {
        bet_count: res.data.summary.page.bet_count,
        win_count: res.data.summary.page.win_count,
        bet_amount: res.data.summary.page.bet_amount,
        valid_bet_amount: res.data.summary.page.valid_bet_amount,
        profit: res.data.summary.page.profit,
        profit_rate: moneyFormat(res.data.summary.page.profit_rate, 2),
        bonus: res.data.summary.page.bonus
      },
      total: {
        bet_count: res.data.summary.total.bet_count,
        win_count: res.data.summary.total.win_count,
        bet_amount: res.data.summary.total.bet_amount,
        valid_bet_amount: res.data.summary.page.valid_bet_amount,
        profit: res.data.summary.page.profit,
        profit_rate: moneyFormat(res.data.summary.page.profit_rate, 2),
        bonus: res.data.summary.page.bonus
      }
    }
  }

  return fakeRes
}

export const getProductBetReportGeneralAgentDetail = async (params: Request.GetProductBetReportList) => {
  const { moneyFormat } = useCommon()
  const payload = {
    product_id: params.id,
    currency_id: params.currency_id
  }
  const res = await get<Response.GetProductBetReportList>("/agent/report/list", payload, {
    name: "getProductBetReportGeneralAgentDetail"
  })

  const fakeRes: Response.BaseResponse<Response.GetProductBetReportList> = {
    code: 0,
    msg: "",
    data: {
      list: res.data.list,
      pagination: res.data.pagination,
      sub_total: {
        bet_count: res.data.summary.page.bet_count,
        win_count: res.data.summary.page.win_count,
        bet_amount: res.data.summary.page.bet_amount,
        valid_bet_amount: res.data.summary.page.valid_bet_amount,
        profit: res.data.summary.page.profit,
        profit_rate: moneyFormat(res.data.summary.page.profit_rate, 2),
        bonus: res.data.summary.page.bonus
      },
      total: {
        bet_count: res.data.summary.total.bet_count,
        win_count: res.data.summary.total.win_count,
        bet_amount: res.data.summary.total.bet_amount,
        valid_bet_amount: res.data.summary.page.valid_bet_amount,
        profit: res.data.summary.page.profit,
        profit_rate: moneyFormat(res.data.summary.page.profit_rate, 2),
        bonus: res.data.summary.page.bonus
      }
    }
  }

  return fakeRes
}
export const getBetReportList = async (params: Request.GetBetReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    currency_id: params.currency,
    product_id: params.product,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  const res = await get<Response.GetBetReportList>("/bet/report/list", payload, {
    name: "getBetReportList"
  })

  const fakeRes: Response.BaseResponse<Response.GetBetReportList> = {
    code: 0,
    msg: "",
    data: res.data,
    pagination: res.data.pagination,
    sub_total: {
      bet_count: res.data.summary.page.bet_count,
      bet_amount: res.data.summary.page.bet_amount,
      profit: res.data.summary.page.profit
    },
    total: {
      bet_count: res.data.summary.total.bet_count,
      bet_amount: res.data.summary.total.bet_amount,
      profit: res.data.summary.total.profit
    }
  }

  return fakeRes
}

export const getBetReportDetail = async (params: Request.GetBetReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    currency_id: params.currency,
    product_id: params.product,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  const res = await get<Response.GetProductBetReportDetail>("/product/report/member/list", payload, {
    name: "getBetReportDetail"
  })

  const fakeRes: Response.BaseResponse<Response.GetProductBetReportDetail> = {
    code: 0,
    msg: "",
    data: res.data,
    pagination: res.data.pagination,
    sub_total: {
      bet_count: res.data.summary.page.bet_count,
      bet_amount: res.data.summary.page.bet_amount,
      profit: res.data.summary.page.profit
    },
    total: {
      bet_count: res.data.summary.total.bet_count,
      bet_amount: res.data.summary.total.bet_amount,
      profit: res.data.summary.total.profit
    }
  }

  return fakeRes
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

  const res = await get<Response.GetBetReportProductDetail>("/product/report/list", payload, {
    name: "getBetReportProductDetail"
  })

  const fakeRes: Response.BaseResponse<Response.GetBetReportProductDetail> = {
    code: 0,
    msg: "",
    data: res.data,
    pagination: res.data.pagination,
    sub_total: {
      bet_count: res.data.summary.page.bet_count,
      player_count: res.data.summary.page.player_count,
      win_count: res.data.summary.page.win_count
    },
    total: {
      bet_count: res.data.summary.total.bet_count,
      player_count: res.data.summary.total.player_count,
      win_count: res.data.summary.total.win_count
    }
  }

  return fakeRes
}

export const getMemberBetReportDetail = async (params: Request.GetMemberBetReportDetail) => {
  const { genTimeFormat, moneyFormat } = useCommon()

  const payload = {
    currency_id: params.currency,
    product_id: params.product,
    member_id: params.member_id,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd HH:mm:ss"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd HH:mm:ss"),
    offset: params.offset,
    size: params.size
  }

  const res = await get<Response.GetMemberBetReportDetail>(`/member/${params.member_id}/wager/list`, payload, {
    name: "getMemberBetReportDetail"
  })

  const fakeRes: Response.BaseResponse<Response.GetMemberBetReportDetail> = {
    code: 0,
    msg: "",
    data: res.data,
    pagination: res.data.pagination,
    sub_total: {
      bet_count: res.data.summary.page.bet_count,
      bet_amount: res.data.summary.page.bet_amount,
      profit: res.data.summary.page.profit,
      valid_bet_amount: res.data.summary.page.valid_bet_amount,
      profit_rate: moneyFormat(res.data.summary.page.profit_rate, 2),
      bonus: res.data.summary.page.bonus
    },
    total: {
      bet_count: res.data.summary.total.bet_count,
      bet_amount: res.data.summary.total.bet_amount,
      profit: res.data.summary.total.profit,
      valid_bet_amount: res.data.summary.total.valid_bet_amount,
      profit_rate: moneyFormat(res.data.summary.total.profit_rate, 2),
      bonus: res.data.summary.total.bonus
    }
  }

  return fakeRes
}

export const GetMasterAgentBetReportList = async (params: Request.MasterAgentBetReportList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetMasterAgentBetReportList = [
    {
      id: 10,
      master_agent_account: "n001",
      master_agent_name: "澳門銀河娛樂城",
      currency: CURRENCY_TYPE.Enums.USD,
      bet_people_count: 623,
      quantity_count: 1623,
      jackpot_count: 105,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 13579,
      winrate_count: "9.49%",
      event_amount: 8388
    },
    {
      id: 11,
      master_agent_account: "n002",
      master_agent_name: "輝煌娛樂城",
      currency: CURRENCY_TYPE.Enums.SGD,
      bet_people_count: 623,
      quantity_count: 1623,
      jackpot_count: 105,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 13579,
      winrate_count: "9.49%",
      event_amount: 8388
    },
    {
      id: 12,
      master_agent_account: "n003",
      master_agent_name: "亞博娛樂城",
      currency: CURRENCY_TYPE.Enums.MYR,
      bet_people_count: 623,
      quantity_count: 1623,
      jackpot_count: 105,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 13579,
      winrate_count: "9.49%",
      event_amount: 8388
    },
    {
      id: 13,
      master_agent_account: "n004",
      master_agent_name: "米勒娛樂城",
      currency: CURRENCY_TYPE.Enums.IDR,
      bet_people_count: 623,
      quantity_count: 1623,
      jackpot_count: 105,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 13579,
      winrate_count: "9.49%",
      event_amount: 8388
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMasterAgentBetReportList> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {
      total_bet_people_count: 2492,
      total_order_amount: 6492,
      total_jackpot_amount: 420
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getBetRecordList = async (params: Request.GetBetRecordList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetBetRecordList = [
    {
      id: 10,
      bet_number: "202308125213501011",
      member_account: "mike16888",
      bet_date: 1693495184381,
      end_date: 1693495184381,
      status: 0,
      currency: 0,
      product: "WOW",
      games: "狂暴野牛",
      bet_amount: "27,126,985.64",
      valid_bet_amount: "24,774,521.54",
      winrate_count: "2,352,464.10",
      winlose_amount: "9.49%",
      event_amount: "0.00"
    },
    {
      id: 11,
      bet_number: "202308125213501011",
      member_account: "mike16888",
      bet_date: 1693495184381,
      end_date: 1693495184381,
      status: 1,
      currency: 0,
      product: "WOW",
      games: "狂暴野牛",
      bet_amount: "27,126,985.64",
      valid_bet_amount: "24,774,521.54",
      winrate_count: "2,352,464.10",
      winlose_amount: "9.49%",
      event_amount: "0.00"
    },
    {
      id: 12,
      bet_number: "202308125213501011",
      member_account: "mike16888",
      bet_date: 1693495184381,
      end_date: 1693495184381,
      status: 0,
      currency: 0,
      product: "WOW",
      games: "奧林匹斯之鍊",
      bet_amount: "27,126,985.64",
      valid_bet_amount: "24,774,521.54",
      winrate_count: "2,352,464.10",
      winlose_amount: "9.49%",
      event_amount: "0.00"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetBetRecordList> = {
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

export const getAgentBetReportList = async (params: Request.GetAgentBetReportList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetAgentBetReportList = [
    {
      id: 10,
      bet_number: "202308125213501011",
      member_account: "mike16888",
      bet_date: 1693495184381,
      end_date: 1693495184381,
      status: 0,
      currency: 0,
      product: "WOW",
      games: "狂暴野牛",
      bet_amount: "27,126,985.64",
      valid_bet_amount: "24,774,521.54",
      winrate_count: "2,352,464.10",
      winlose_amount: "9.49%",
      event_amount: "0.00"
    },
    {
      id: 11,
      bet_number: "202308125213501011",
      member_account: "mike16888",
      bet_date: 1693495184381,
      end_date: 1693495184381,
      status: 1,
      currency: 0,
      product: "WOW",
      games: "狂暴野牛",
      bet_amount: "27,126,985.64",
      valid_bet_amount: "24,774,521.54",
      winrate_count: "2,352,464.10",
      winlose_amount: "9.49%",
      event_amount: "0.00"
    },
    {
      id: 12,
      bet_number: "202308125213501011",
      member_account: "mike16888",
      bet_date: 1693495184381,
      end_date: 1693495184381,
      status: 0,
      currency: 0,
      product: "WOW",
      games: "奧林匹斯之鍊",
      bet_amount: "27,126,985.64",
      valid_bet_amount: "24,774,521.54",
      winrate_count: "2,352,464.10",
      winlose_amount: "9.49%",
      event_amount: "0.00"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetBetRecordList> = {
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

// UserReport Level One
export const getUserReportList = async (params: Request.GetUserReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    agent_id: params.agentAccount,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    offset: params.offset,
    size: params.size
  }

  const res = await get<Response.GetUserReportItem>("/traffic/report/list", payload, {
    name: "getUserReportList"
  })

  const fakeRes: Response.BaseResponse<Response.GetUserReportItem> = {
    code: 0,
    msg: "",
    data: {
      list: res.data.list,
      pagination: res.data.pagination,
      sub_total: {
        view_count: res.data.summary.page.view_count,
        register_count: res.data.summary.page.register_count,
        login_count: res.data.summary.page.login_count,
        pc_login_count: res.data.summary.page.pc_login_count,
        android_login_count: res.data.summary.page.android_login_count,
        ios_login_count: res.data.summary.page.ios_login_count,
        h5_login_count: res.data.summary.page.h5_login_count
      },
      total: {
        view_count: res.data.summary.total.view_count,
        register_count: res.data.summary.total.register_count,
        login_count: res.data.summary.total.login_count,
        pc_login_count: res.data.summary.total.pc_login_count,
        android_login_count: res.data.summary.total.android_login_count,
        ios_login_count: res.data.summary.total.ios_login_count,
        h5_login_count: res.data.summary.total.h5_login_count
      }
    }
  }

  return fakeRes
}

// UserReport Level One Report Export
export const getUserReportExport = async (params: Request.GetUserReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    agent_id: params.agentAccount,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd")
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
    date: genTimeFormat(params.date as any, "yyyy-MM-dd")
  }

  const res = await get<Response.GetUserReportItem>("/traffic/report/agent/list", payload, {
    name: "getUserReportGeneralAgentList"
  })

  const fakeRes: Response.BaseResponse<Response.GetUserReportItem> = {
    code: 0,
    msg: "",
    data: {
      list: res.data.list,
      pagination: res.data.pagination,
      sub_total: {
        view_count: res.data.summary.page.view_count,
        register_count: res.data.summary.page.register_count,
        login_count: res.data.summary.page.login_count,
        pc_login_count: res.data.summary.page.pc_login_count,
        android_login_count: res.data.summary.page.android_login_count,
        ios_login_count: res.data.summary.page.ios_login_count,
        h5_login_count: res.data.summary.page.h5_login_count
      },
      total: {
        view_count: res.data.summary.total.view_count,
        register_count: res.data.summary.total.register_count,
        login_count: res.data.summary.total.login_count,
        pc_login_count: res.data.summary.total.pc_login_count,
        android_login_count: res.data.summary.total.android_login_count,
        ios_login_count: res.data.summary.total.ios_login_count,
        h5_login_count: res.data.summary.total.h5_login_count
      }
    }
  }

  return fakeRes
}

// UserReport Level Two Report Export
export const getUserReportGeneralAgentExport = async (params: Request.GetUserReportList) => {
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
    date: genTimeFormat(params.date as any, "yyyy-MM-dd")
  }
  return await get<Response.GetUserReportItem>("/traffic/report/master/list", payload, {
    name: "getUserReportAdminList"
  })
}

// agent
export const getUserReportAgentList = async (params: Request.GetUserReportList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    date: genTimeFormat(params.date as any, "yyyy-MM-dd")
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
  const { id, offset, size } = params

  let fakeList: Response.GetAccountFlowList = [
    {
      id: 10,
      member_account: "Steve",
      account_flow_type: "下注",
      account_flow_time: "2023-01-01 21:45:25",
      account_flow_number: "1123",
      account_flow_object: {
        label: "WOW-大紅包",
        key_number: 2132515881
      },
      account_flow_before_amount: "12,100",
      account_flow_after_amount: "12,100",
      amount: "19,100",
      ip: "192.168.1.1",
      currency: "CNY"
    },
    {
      id: 11,
      member_account: "Blues",
      account_flow_type: "存款",
      account_flow_time: "2023-01-01 21:45:25",
      account_flow_number: "1124",
      account_flow_object: {
        label: "WOW-大紅包",
        key_number: 2132515882
      },
      account_flow_before_amount: "17,100",
      account_flow_after_amount: "19,100",
      amount: "452,100",
      ip: "192.168.1.5",
      currency: "USD"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetAccountFlowList> = {
    code: 0,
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
