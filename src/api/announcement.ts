import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, post, put, deleteData } from "@/utils/request"
import { useCommon } from "@/hook/useCommon"
import { format } from "date-fns"

export const getAnnouncementList = async (params: Request.GetAnnouncementList) => {
  const { genTimeFormat } = useCommon()

  const payload = {
    type: params.announcementType,
    target: params.displayObjectType,
    start_date: genTimeFormat(parseInt(params.start as any), "yyyy-MM-dd"),
    end_date: genTimeFormat(parseInt(params.end as any), "yyyy-MM-dd"),
    title: params.keyword,
    enabled: params.enable
  }
  return await get<Response.GetAnnouncementList>("/announcement/list", payload, {
    name: "getAnnouncementList"
  })
}

export const getAnnouncementDetail = async (params: Request.GetAnnouncementList) => {
  return await get<Response.GetAnnouncementList>(
    `/announcement/${params.id}/info`,
    {},
    {
      name: "getAnnouncementDetail"
    }
  )
}
// 公告管理总理列表
export const getAnnouncementMasterList = async () => {
  return await get<Response.GetAnnouncementList>(
    "/announcement/master",
    {},
    {
      name: "getAnnouncementMasterList"
    }
  )
}
// 公告管理代理列表
export const getAnnouncementAgentList = async () => {
  return await get<Response.GetAnnouncementList>(
    "/announcement/agent",
    {},
    {
      name: "getAnnouncementAgentList"
    }
  )
}
export const addAnnouncementDetail = async (params: Request.GetAnnouncementDeatil) => {
  let payload = {
    desc: params.desc,
    enabled: params.enabled,
    file: params.file,
    announcement_type: params.type,
    target: params.target,
    target_audience: params.agent_name_group,
    title: params.title,
    announcement_start_time:
      params.announcement_start_time !== undefined
        ? format(params.announcement_start_time, "yyyy-MM-dd'T'HH:mm:ss'Z'")
        : undefined,
    announcement_end_time:
      params.announcement_end_time !== undefined
        ? format(params.announcement_end_time, "yyyy-MM-dd'T'HH:mm:ss'Z'")
        : undefined
  }

  return await post<Response.GetAnnouncementList>(`/announcement`, payload, {
    useFormData: true,
    name: "addAnnouncementDetail"
  })
}

export const updateAnnouncementDetail = async (params: Request.GetAnnouncementDeatil) => {
  let payload = {
    desc: params.desc,
    enabled: params.enabled,
    file: params.file,
    announcement_type: params.type,
    target: params.target,
    target_audience: params.agent_name_group,
    title: params.title,
    announcement_start_time:
      params.announcement_start_time !== undefined
        ? format(params.announcement_start_time, "yyyy-MM-dd'T'HH:mm:ss'Z'")
        : undefined,
    announcement_end_time:
      params.announcement_end_time !== undefined
        ? format(params.announcement_end_time, "yyyy-MM-dd'T'HH:mm:ss'Z'")
        : undefined
  }

  return await put<Response.GetAnnouncementList>(`/announcement/${params.id}`, payload, {
    name: "updateAnnouncementDetail"
  })
}

export const getAnnouncementSequence = async (params: Request.GetAnnouncementList) => {
  return await put<Response.GetAnnouncementList>(`/announcement/sequence`, params, {
    name: "getAnnouncementSequence"
  })
}
export const deleteAnnouncementDetail = async (params: Request.GetAnnouncementDeatil) => {
  return await deleteData<Response.GetAnnouncementList>(
    `/announcement/${params.id}`,
    {},
    {
      name: "deleteAnnouncementDetail"
    }
  )
}

export const getMemberAnnouncementList = async (params: Request.GetMemberAnnouncementList) => {
  const fakeList: Response.GetMemberLevelSetings = [
    {
      id: 3,
      announcement_type: 1,
      title: "青銅VIP",
      desc: 100000,
      time: 50000
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetMemberAnnouncementList> = {
    code: 0,
    msg: "",
    data: fakeList,
    pagination: {}
  }

  return await fakeRes
  // 目前尚未有 api 先用上面資料
  // const payload = {
  //   type: params.announcementType,
  //   target: params.displayObjectType,
  //   start_date: params.start,
  //   end_date: params.end,
  //   title: params.keyword,
  //   offset: params.offset,
  //   size: params.size
  // }
  // return await get<Response.GetMemberAnnouncementList>("/announcement/member/list", payload, {
  //   name: "getMemberAnnouncementList"
  // })
}
