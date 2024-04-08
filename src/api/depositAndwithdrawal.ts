import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, post, put, deleteData } from "@/utils/request"
import { useCommon } from "@/hook/useCommon"
import { ERROR_CODE } from "@/utils/constants"

export const getDepositList = (params: Request.GetDepositAndWithdrawalList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    id: params.depositNumber,
    member_account: params.memberAccount,
    payment_type: params.paymentType,
    payment_gateway_id: params.payer,
    level_id: params.tierWhenDepositing,
    currency_id: params.currency,
    is_first: (params.firstDeposit === 1) as boolean,
    status: params.saveStatus,
    operator: params.operator,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd HH:mm:ss"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd HH:mm:ss"),
    date_type: [],
    offset: params.offset,
    size: params.size
  }
  if (params.firstDeposit) {
    payload.is_first = params.firstDeposit === 1 ? true : false
  }
  payload.date_type = (params.dateType === 0 ? ["1"] : ["2"]) as never[]

  return get<Response.GetDepositAndWithdrawalList>("/deposit_entry/list", payload, {
    name: "getDepositList"
  })
}
/*
export const getDepositDetail = (params: Request.GetDepositAndWithdrawalDetail) =>
  get<Response.GetDepositAndWithdrawalList>(
    `/deposit_entry/${params.id}`,
    {},
    {
      name: "getDepositDetail"
    }
  )*/

//假資料
export const getDepositDetail = async (params: Request.GetDepositAndWithdrawalDetail) => {
  let fakeList: Response.DepositAndWithdrawalDetailItem = [
    {
      id: 51,
      member_id: 8,
      level_id: 2,
      payment_type: 2,
      payment_gateway_name: "gspay",
      currency: "MYR",
      amount: 10.01,
      deduction_fee: 0.01,
      promotion_amount: 0,
      audit_amount: 0,
      actual_amount: 10,
      is_first: true,
      status: 1,
      verified_date: "0001-01-01T00:00:00Z",
      submit_date: "2024-03-27T12:10:05Z",
      operator: "system",
      trans_code: "a7f9ac77-db13-4887-b"
    }
  ]

  const selectItem = fakeList
  const fakeRes: Response.BaseResponse<Response.DepositAndWithdrawalDetailItem> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem[0] : undefined
  }

  return await fakeRes
}

export const getDepositListFake = async (params: Request.GetDepositAndWithdrawalList) => {
  const { member_account, offset, size } = params

  let fakeList: Response.GetDepositAndWithdrawalList = [
    {
      id: 1,
      member_id: 8,
      member_account: "test999",
      member_name: "John Doe",
      level_id: 2,
      level_name: "",
      payment_gateway_name: "bank transfer demo2",
      payment_type: "1",
      currency: "USD",
      amount: 10.01,
      deduction_fee: 0.01,
      promotion_amount: 0,
      audit_amount: 0,
      actual_amount: 10,
      is_first: false,
      status: 1,
      submit_date: "2024-03-26T07:35:34Z",
      verified_date: "2024-04-01T07:21:52Z",
      operator: "system",
      label_count: 0
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetDepositAndWithdrawalList> = {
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

  // return AdminRequest({
  //   url: "/v1/credit-requisitions",
  //   method: "get",
  //   params: filterParams
  // })
}

/*
export const getWithdrawDetail = (params: Request.GetDepositAndWithdrawalDetail) =>
  get<Response.GetDepositAndWithdrawalList>(
    `/withdraw_entry/${params.id}`,
    {},
    {
      name: "getWithdrawDetail"
    }
  )*/

//假資料
export const getWithdrawDetail = async (params: Request.GetDepositAndWithdrawalDetail) => {
  let fakeList: Response.DepositAndWithdrawalDetailItem = [
    {
      id: 51,
      member_id: 8,
      level_id: 2,
      payment_type: 2,
      payment_gateway_name: "gspay",
      currency: "MYR",
      amount: 10.01,
      deduction_fee: 0.01,
      promotion_amount: 0,
      audit_amount: 0,
      actual_amount: 10,
      is_first: true,
      status: 1,
      verified_date: "0001-01-01T00:00:00Z",
      submit_date: "2024-03-27T12:10:05Z",
      operator: "system",
      trans_code: "a7f9ac77-db13-4887-b"
    }
  ]

  const selectItem = fakeList
  const fakeRes: Response.BaseResponse<Response.DepositAndWithdrawalDetailItem> = {
    code: selectItem.length ? ERROR_CODE.Enums.Success : ERROR_CODE.Enums.Member_Detail_Not_Exist,
    msg: selectItem.length ? "" : "member not exist",
    data: selectItem.length ? selectItem[0] : undefined
  }

  return await fakeRes
}
export const getWithdrawsList = (params: Request.GetDepositAndWithdrawalList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    id: params.depositNumber,
    member_account: params.memberAccount,
    payment_type: params.paymentType,
    payment_gateway_id: params.payer,
    level_id: params.tierWhenDepositing,
    currency_id: params.currency,
    is_first: (params.firstDeposit === 1) as boolean,
    status: params.saveStatus,
    operator: params.operator,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd HH:mm:ss"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd HH:mm:ss"),
    date_type: [],
    offset: params.offset,
    size: params.size
  }
  if (params.firstDeposit) {
    payload.is_first = params.firstDeposit === 1 ? true : false
  }
  payload.date_type = (params.dateType === 0 ? ["1"] : ["2"]) as never[]

  return get<Response.GetDepositAndWithdrawalList>("/withdraw_entry/list", payload, {
    name: "getWithdrawsList"
  })
}
export const getWithdrawsitListFake = async (params: Request.GetDepositAndWithdrawalList) => {
  const { member_account, offset, size } = params

  let fakeList: Response.GetDepositAndWithdrawalList = [
    {
      id: 1,
      member_id: 8,
      member_account: "test999",
      member_name: "John Doe",
      level_id: 2,
      level_name: "",
      payment_gateway_name: "bank transfer demo2",
      payment_type: "1",
      currency: "USD",
      amount: 10.01,
      deduction_fee: 0.01,
      promotion_amount: 0,
      audit_amount: 0,
      actual_amount: 10,
      is_first: false,
      status: 1,
      submit_date: "2024-03-26T07:35:34Z",
      verified_date: "2024-04-01T07:21:52Z",
      operator: "system",
      label_count: 0
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetDepositAndWithdrawalList> = {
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

  // return AdminRequest({
  //   url: "/v1/credit-requisitions",
  //   method: "get",
  //   params: filterParams
  // })
}

export const depositConfirm = (params: Request.GetDepositAndWithdrawalDetail) =>
  put<Response.GetMemberTagList>(`/deposit_entry/${params.id}/confirm`, params, {
    name: "depositConfirm"
  })
export const depositReject = (params: Request.GetDepositAndWithdrawalDetail) =>
  put<Response.GetMemberTagList>(`/deposit_entry/${params.id}/reject`, params, {
    name: "depositReject"
  })

export const withdrawConfirm = (params: Request.GetDepositAndWithdrawalDetail) =>
  put<Response.GetMemberTagList>(`/deposit_entry/${params.id}/confirm`, params, {
    name: "withdrawConfirm"
  })
export const withdrawReject = (params: Request.GetDepositAndWithdrawalDetail) =>
  put<Response.GetMemberTagList>(`/deposit_entry/${params.id}/reject`, params, {
    name: "withdrawReject"
  })

export const getRemarkList = () => {
  return get<Response.GetDepositAndWithdrawalList>(
    "/remark/list",
    {},
    {
      name: "getRemarkList"
    }
  )
}
