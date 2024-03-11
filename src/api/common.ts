import { get } from "@/utils/request"
import * as Request from "@/api/request.type"
import * as Response from "@/api/response.type"

export const getCurrencyList = () =>
  get<Response.GetCurrencyList>("/payment/currency", undefined, {
    name: "getCurrencyList"
  })
