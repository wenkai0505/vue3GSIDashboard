import { get } from "@/utils/request"
import * as Request from "@/api/request.type"
import * as Response from "@/api/response.type"

export const getCurrencyList = () =>
  get<Response.GetCurrencyList>("/payment/currency", undefined, {
    name: "getCurrencyList"
  })

export const getAdminAccountPermission = (params: Request.GetAdminAccountPermission) =>
  get<Response.GetAdminAccountPermission & { list: [] }>("/permission/role/list", undefined, {
    name: "getAdminAccountPermission",
    needToken: true
  })

// admin
export const getAdminAgentList = () =>
  get<Response.BaseList<Response.GetAdminAgentList>>("/master/list", undefined, {
    name: "getAdminAgentList"
  })

// generalAgent
export const getGeneralAgentList = () =>
  get<Response.BaseList<Response.GetGeneralAgentList>>("/agent/list", undefined, {
    name: "getGeneralAgentList"
  })

export const getPaymentTypeList = () =>
  get<Response.GetPaymentTypeList>("payment/type", undefined, {
    name: "getPaymentTypeList"
  })

// export const getDashboard = (params: Request.GetDashboard) =>
//   get<Response.GetCurrencyList>("/dashboard", params, {
//     name: "getDashboard"
//   })

export const getDashboard = (params: Request.GetDashboard) => ({
  code: 0,
  msg: "success",
  data: {
    chart: [
      {
        date: "2024-03-18",
        bet_amount: "33",
        profit: "22",
        profit_rate: "66.66666667"
      },
      {
        date: "2024-03-17",
        bet_amount: "111111",
        profit: "-11111",
        profit_rate: "-9.99991"
      },
      {
        date: "2024-03-15",
        bet_amount: "333",
        profit: "222",
        profit_rate: "66.66666667"
      }
    ],
    traffic_data: [
      {
        agent_id: 0,
        agent_code: "",
        agent_title: "",
        view_count: 0,
        login_count: 0,
        bet_count: 6
      }
    ],
    cash_data: [
      {
        agent_id: 0,
        agent_code: "",
        agent_title: "",
        deposit: "0",
        profit: "0"
      }
    ],
    product_data: [
      {
        product_id: 2,
        product_title: "",
        player_count: 5,
        valid_bet_amount: "33",
        profit: "22"
      }
    ]
  }
})
