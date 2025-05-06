import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { SETTLEMENT_CYCLE } from "@/utils/constants"
import { get, post, put, deleteData } from "@/utils/request"
import { useCommon } from "@/hook/useCommon"

const { genTimeFormat } = useCommon()

export const getAIVoiceBotList = async (params: Request.GetAIVoiceBotList) => {
  console.log(params.enable)
  console.log(genTimeFormat(Number(params.start), "yyyy-MM-dd'T'HH:mm:ss'Z", false))
  const payload = {
    // 2006-01-02T15:04:05Z07:00
    start_time: genTimeFormat(Number(params.start), "yyyy-MM-dd'T'HH:mm:ss'Z", false),
    end_time: genTimeFormat(Number(params.end), "yyyy-MM-dd'T'HH:mm:ss'Z", false),
    intend_status: params.intendStatus,
    status: params.enable ? 1 : 0,
    offset: params.offset,
    size: params.size
  }
  if (typeof params.enable === "undefined") {
    delete payload.status
  }
  return get<Response.GetAIVoiceBotList>("/ai_voice_bot/list", payload, {
    name: "getAIVoiceBotList",
    usePlatform: true
  })
}

export const getVoiceBotList = async () => {
  return get<Response.GetVoiceBotList>(
    "/ai_voice_bot/voice_bot",
    {},
    {
      name: "getVoiceBotList",
      usePlatform: true
    }
  )
}

export const dialOut = async (params: Request.DialOut) => {
  let payload = {
    voice_type: params.voice_type,
    to_number: params.to_number
  }

  return await post(`/ai_voice_bot/dial_out`, payload, {
    name: "dialOut",
    usePlatform: true
  })
}

