import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, put } from "@/utils/request"

// 遊戲入口設置
export const getGameList = async (params?: Request.GetGameList) => {
  const payload: Request.GetGameList = {
    id: params?.gameName,
    offset: params?.offset,
    size: params?.size,
    product_id: params?.code,
    code: params?.keyword,
    game_type: params?.game_type
  }
  return get<Response.BaseList<Response.GameList>>("/game/list", payload)
}

export const setGameStstus = async (params: Request.SetGameStatus) => {
  return put("/game/status", params)
}
