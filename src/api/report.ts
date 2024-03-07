import * as fakeData from "@/api/fakeData/dayReportDetail"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { ERROR_CODE, CURRENCY_TYPE } from "@/utils/constants"
import { useCommon } from "@/hook/useCommon"

export const getCashReportList = async (params: Request.GetCashReportList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetCashReportList = [
    {
      id: 10,
      date: 1693295184381,
      currency: "USD",
      deposit_amount: 3725.64,
      withdrawal_amount: 2188.2,
      total_amount: 1537.44
    },
    {
      id: 12,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 305.64,
      total_amount: 384.36
    },
    {
      id: 14,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 300.64,
      total_amount: 384.36
    },
    {
      id: 15,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 300.64,
      total_amount: 384.36
    },
    {
      id: 17,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 300.64,
      total_amount: 384.36
    },
    {
      id: 20,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 300.64,
      total_amount: 384.36
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetCashReportList> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {
      total_deposit: 7150.64,
      total_withdrawal_amount: 3696.4,
      total_entry_exit: 3459.24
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
export const getCashReportDetail = async (params: Request.GetCashReportList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params
  let fakeList: Response.GetCashReportList = [
    {
      id: 10,
      date: 1693295184381,
      currency: "USD",
      deposit_amount: 3725.64,
      withdrawal_amount: 2188.2,
      total_amount: 1537.44,
      detail: [
        {
          agent_account: "a168",
          agent_name: "168集團",
          currency: "USD",
          deposit_amount: 2525.31,
          withdrawal_amount: 729.4,
          total_amount: 512.48
        },
        {
          agent_account: "a169",
          agent_name: "169集團",
          currency: "USD",
          deposit_amount: 1000.22,
          withdrawal_amount: 729.4,
          total_amount: 512.48
        },
        {
          agent_account: "a167",
          agent_name: "167集團",
          currency: "USD",
          deposit_amount: 200.11,
          withdrawal_amount: 729.4,
          total_amount: 512.48
        }
      ]
    },
    {
      id: 12,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 305.64,
      total_amount: 384.36,
      detail: [
        {
          agent_account: "a168",
          agent_name: "168集團",
          currency: "USD",
          deposit_amount: 685,
          withdrawal_amount: 305.64,
          total_amount: 384.36
        }
      ]
    },
    {
      id: 14,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 300.64,
      total_amount: 384.36,
      detail: [
        {
          agent_account: "a168",
          agent_name: "168集團",
          currency: "USD",
          deposit_amount: 342.5,
          withdrawal_amount: 150.32,
          total_amount: 192.18
        },
        {
          agent_account: "a169",
          agent_name: "169集團",
          currency: "USD",
          deposit_amount: 342.5,
          withdrawal_amount: 150.32,
          total_amount: 192.18
        }
      ]
    },
    {
      id: 15,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 300.64,
      total_amount: 384.36,
      detail: [
        {
          agent_account: "a168",
          agent_name: "168集團",
          currency: "USD",
          deposit_amount: 342.5,
          withdrawal_amount: 150.32,
          total_amount: 192.18
        },
        {
          agent_account: "a169",
          agent_name: "169集團",
          currency: "USD",
          deposit_amount: 342.5,
          withdrawal_amount: 150.32,
          total_amount: 192.18
        }
      ]
    },
    {
      id: 17,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 300.64,
      total_amount: 384.36,
      detail: [
        {
          agent_account: "a168",
          agent_name: "168集團",
          currency: "USD",
          deposit_amount: 685,
          withdrawal_amount: 300.64,
          total_amount: 384.36
        }
      ]
    },
    {
      id: 20,
      date: 1693495184381,
      currency: "USD",
      deposit_amount: 685,
      withdrawal_amount: 300.64,
      total_amount: 384.36,
      detail: [
        {
          agent_account: "a168",
          agent_name: "168集團",
          currency: "USD",
          deposit_amount: 685,
          withdrawal_amount: 300.64,
          total_amount: 384.36
        }
      ]
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetCashDetailList> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {}
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (id) {
    fakeList = fakeList.filter((item) => item.id === parseInt(id.toString()))
  }

  fakeRes.pagination!.total = fakeList.length

  if (fakeList.length > 0) {
    fakeRes.data = fakeList[0].detail?.slice(startCount, endCount)
    fakeRes.total = {
      total_deposit: fakeList[0].deposit_amount,
      total_withdrawal_amount: fakeList[0].withdrawal_amount,
      total_entry_exit: fakeList[0].total_amount
    }
    const { genTimeFormat } = useCommon()
    fakeRes.msg = genTimeFormat(fakeList[0].date, "yyyy-MM-dd") as string
  }

  return await fakeRes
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

export const getProductBetReportList = async (params: Request.GetProductBetReportList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetProductBetReportList = [
    {
      id: 10,
      product: "WOW",
      currency: "USD",
      bet_people_count: 623,
      order_amount: 2100,
      jackpot_amount: 400,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 2352464,
      winrate_count: "9.49%",
      event_amount: 13564
    },
    {
      id: 11,
      product: "All Bet",
      currency: "MYR",
      bet_people_count: 400,
      order_amount: 1000,
      jackpot_amount: 300,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 2352464,
      winrate_count: "9.49%",
      event_amount: 13564
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetProductBetReportList> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {
      total_bet_people_count: 1023,
      total_order_amount: 3100,
      total_jackpot_amount: 700
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getProductBetReportDetail = async (params: Request.GetProductBetReportList) => {
  const { id, offset, size } = params

  let fakeList: Response.GetProductBetReportList = [
    {
      id: 10,
      product: "WOW",
      currency: "USD",
      bet_people_count: 623,
      order_amount: 2100,
      jackpot_amount: 400,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 2352464,
      winrate_count: "9.49%",
      event_amount: 13564,
      detail: [
        {
          account: "n001",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 200,
          order_amount: 1000,
          jackpot_amount: 100,
          bet_amount: 9000,
          valid_bet_amount: 1357,
          winlose_amount: 2468,
          winrate_count: "9.49%",
          event_amount: 3000
        },
        {
          account: "n002",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 100,
          order_amount: 1500,
          jackpot_amount: 200,
          bet_amount: 6000,
          valid_bet_amount: 5000,
          winlose_amount: 3000,
          winrate_count: "9.49%",
          event_amount: 20000
        },
        {
          account: "n003",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 323,
          order_amount: 600,
          jackpot_amount: 100,
          bet_amount: 3000,
          valid_bet_amount: 5000,
          winlose_amount: 5000,
          winrate_count: "9.49%",
          event_amount: 35466
        }
      ]
    },
    {
      id: 11,
      product: "All Bet",
      currency: "MYR",
      bet_people_count: 400,
      order_amount: 1000,
      jackpot_amount: 300,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 2352464,
      winrate_count: "9.49%",
      event_amount: 13564,
      detail: [
        {
          account: "n001",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 200,
          order_amount: 1000,
          jackpot_amount: 100,
          bet_amount: 9000,
          valid_bet_amount: 1357,
          winlose_amount: 2468,
          winrate_count: "9.49%",
          event_amount: 3000
        },
        {
          account: "n002",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 100,
          order_amount: 1500,
          jackpot_amount: 200,
          bet_amount: 6000,
          valid_bet_amount: 5000,
          winlose_amount: 3000,
          winrate_count: "9.49%",
          event_amount: 20000
        },
        {
          account: "n003",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 323,
          order_amount: 600,
          jackpot_amount: 100,
          bet_amount: 3000,
          valid_bet_amount: 5000,
          winlose_amount: 5000,
          winrate_count: "9.49%",
          event_amount: 35466
        }
      ]
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetProductBetReportDetail> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {}
  }
  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (id) {
    fakeList = fakeList.filter((item) => item.id === parseInt(id.toString()))
  }

  fakeRes.pagination!.total = fakeList.length

  if (fakeList.length > 0) {
    fakeRes.data = fakeList[0].detail?.slice(startCount, endCount)
    fakeRes.total = {
      total_bet_people_count: 623,
      total_order_amount: 3100,
      total_jackpot_amount: 400
    }
  }

  return await fakeRes
}

export const getBetReportList = async (params: Request.GetBetReportList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetBetReportList = [
    {
      id: 10,
      currency: "USD",
      bet_people_count: 623,
      order_amount: 2100,
      jackpot_amount: 400,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 2352464,
      winrate_count: "9.49%",
      event_amount: 13564
    },
    {
      id: 11,
      currency: "MYR",
      bet_people_count: 400,
      order_amount: 1000,
      jackpot_amount: 300,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 2352464,
      winrate_count: "9.49%",
      event_amount: 13564
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetBetReportList> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {
      total_bet_people_count: 1023,
      total_order_amount: 3100,
      total_jackpot_amount: 700
    }
  }

  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}

export const getBetReportDetail = async (params: Request.GetBetReportList) => {
  const { id, offset, size } = params

  let fakeList: Response.GetBetReportList = [
    {
      id: 10,
      currency: "USD",
      bet_people_count: 623,
      order_amount: 2100,
      jackpot_amount: 400,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 2352464,
      winrate_count: "9.49%",
      event_amount: 13564,
      detail: [
        {
          account: "n001",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 200,
          order_amount: 1000,
          jackpot_amount: 100,
          bet_amount: 9000,
          valid_bet_amount: 1357,
          winlose_amount: 2468,
          winrate_count: "9.49%",
          event_amount: 3000
        },
        {
          account: "n002",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 100,
          order_amount: 1500,
          jackpot_amount: 200,
          bet_amount: 6000,
          valid_bet_amount: 5000,
          winlose_amount: 3000,
          winrate_count: "9.49%",
          event_amount: 20000
        },
        {
          account: "n003",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 323,
          order_amount: 600,
          jackpot_amount: 100,
          bet_amount: 3000,
          valid_bet_amount: 5000,
          winlose_amount: 5000,
          winrate_count: "9.49%",
          event_amount: 35466
        }
      ]
    },
    {
      id: 11,
      currency: "MYR",
      bet_people_count: 400,
      order_amount: 1000,
      jackpot_amount: 300,
      bet_amount: 27126985,
      valid_bet_amount: 2352464,
      winlose_amount: 2352464,
      winrate_count: "9.49%",
      event_amount: 13564,
      detail: [
        {
          account: "n001",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 200,
          order_amount: 1000,
          jackpot_amount: 100,
          bet_amount: 9000,
          valid_bet_amount: 1357,
          winlose_amount: 2468,
          winrate_count: "9.49%",
          event_amount: 3000
        },
        {
          account: "n002",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 100,
          order_amount: 1500,
          jackpot_amount: 200,
          bet_amount: 6000,
          valid_bet_amount: 5000,
          winlose_amount: 3000,
          winrate_count: "9.49%",
          event_amount: 20000
        },
        {
          account: "n003",
          agent_name: "澳門銀河娛樂城",
          bet_people_count: 323,
          order_amount: 600,
          jackpot_amount: 100,
          bet_amount: 3000,
          valid_bet_amount: 5000,
          winlose_amount: 5000,
          winrate_count: "9.49%",
          event_amount: 35466
        }
      ]
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetProductBetReportDetail> = {
    code: 0,
    msg: "",
    data: [],
    pagination: {
      size: size,
      offset: offset === 0 ? 1 : offset,
      total: 0
    },
    total: {}
  }
  const startCount = ((fakeRes.pagination?.offset ?? 1) - 1) * size
  const endCount = (fakeRes.pagination?.offset ?? 1) * size

  if (id) {
    fakeList = fakeList.filter((item) => item.id === parseInt(id.toString()))
  }

  fakeRes.pagination!.total = fakeList.length

  if (fakeList.length > 0) {
    fakeRes.data = fakeList[0].detail?.slice(startCount, endCount)
    fakeRes.total = {
      total_bet_people_count: 623,
      total_order_amount: 3100,
      total_jackpot_amount: 400
    }
  }

  return await fakeRes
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

export const getUserReportList = async (params: Request.GetUserReportList) => {
  const { id, offset, size, total_deposit, total_withdrawal_amount, total_entry_exit } = params

  let fakeList: Response.GetUserReportList = [
    {
      id: 10,
      date: 1693495184381,
      online_count: "252,123",
      register_count: "685.00",
      login_count: "300.00",
      pc_login_count: "300.00",
      android_login_count: "300.00",
      ios_login_count: "300.00",
      h5_login_count: "300.00"
    },
    {
      id: 11,
      date: 1693445184381,
      online_count: "252,123",
      register_count: "685.00",
      login_count: "300.00",
      pc_login_count: "300.00",
      android_login_count: "300.00",
      ios_login_count: "300.00",
      h5_login_count: "300.00"
    },
    {
      id: 12,
      date: 1642495184381,
      online_count: "252,123",
      register_count: "685.00",
      login_count: "300.00",
      pc_login_count: "300.00",
      android_login_count: "300.00",
      ios_login_count: "300.00",
      h5_login_count: "300.00"
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetUserReportList> = {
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
