import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

import { get, post, put, deleteData } from "@/utils/request"
import { format } from "date-fns"

export const getFreeRound = (params: Request.GetFreeRound) => {
  const payload = {
    begin_date: params.begin_date,
    currency_id: params.currency_id,
    end_date: params.end_date,
    game_code: params.game_code,
    member_account: params.member_account,
    offset: params.offset,
    product_code: params.product_code,
    size: params.size,
    status: params.status
  }

  return get<Response.GetFreeRound>("/free_round/list", payload, {
    name: "getFreeRound"
  })
}

export const getFreeRoundStatus = () => {
  return get<Response.GetFreeRoundStatus>(
    "/free_round/status",
    {},
    {
      name: "getFreeRoundStatus"
    }
  )
}

export const getFreeRoundProduct = (currency_id: number, product_code: number) => {
  return get<Response.GetFreeRoundProduct>(
    "/free_round/product",
    { currency_id, product_code },
    {
      name: "getFreeRoundProduct"
    }
  )
}

export const deleteFreeRound = (bonus_code: string) => {
  console.log(bonus_code)
  return post(
    `free_round/cancel`,
    {
      bonus_code: bonus_code
    },
    {
      name: "deleteFreeRound"
    }
  )
}

export const getFreeRoundGamesBetScales = (params : Request.GetFreeRoundGamesBetScales) => {
  return get<Response.GetFreeRoundGamesBetScales>(
    "/free_round/games_bet_scales",
    { product_code: params.product_code, game_code: params.game_code, currency_id: params.currency_id, channel_code: params.channel_code },
    {
      name: "getFreeRoundProduct"
    }
  )
}

export const addFreeRound = (params: Request.AddFreeRound) =>
  post("/free_round", params, {
    name: "addFreeRound"
  })

export const getFreeRoundChannelCode = (integration_id: number) => {
  return get<Response.GetFreeRoundChannelCode>(
    "/free_round/channel_code",
    {},
    {
      name: "getFreeRoundChannelCode"
    }
  )
}
