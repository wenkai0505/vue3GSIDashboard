import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { SETTLEMENT_CYCLE } from "@/utils/constants"
import { get, post, put, deleteData } from "@/utils/request"
import { useCommon } from "@/hook/useCommon"

const { genTimeFormat } = useCommon()

export const getAIVoiceBotList = async (params: Request.GetAIVoiceBotList) => {
  console.log(params.enable)
  const payload = {
    start_time: genTimeFormat(Number(params.start), "yyyy-MM-dd HH:mm:ss", false),
    end_time: genTimeFormat(Number(params.end), "yyyy-MM-dd HH:mm:ss", false),
    intend_status: params.intendStatus,
    status: params.enable ? 1 : 0,
    offset: params.offset,
    size: params.size
  }
  if (typeof params.enable === "undefined") {
    delete payload.status
  }
  return get<Response.GetAIVoiceBotList>("", payload, {
    name: "getAIVoiceBotList",
    fixedApiPath: "/platform/v1/agent/ai_voice_bot/list"
  })
}

export const getVoiceBotList = async () => {
  return get<Response.GetVoiceBotList>("", {}, {
    name: "getVoiceBotList",
    fixedApiPath: "/platform/v1/agent/ai_voice_bot/voice_bot"
  })
}