import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, post, put, deleteData } from "@/utils/request"

export const getAnnouncementList = async (params: Request.GetAnnouncementList) => {
  const payload = {
    type: params.announcementType,
    target: params.displayObjectType,
    start_date: params.start,
    end_date: params.end,
    title: params.keyword,
    enabled: params.enable,
    offset: params.offset,
    size: params.size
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
export const addAnnouncementDetail = async (params: Request.GetAnnouncementList) => {
  return await post<Response.GetAnnouncementList>(`/announcement`, params, {
    name: "updateAnnouncementDetail"
  })
}

export const updateAnnouncementDetail = async (params: Request.GetAnnouncementList) => {
  return await put<Response.GetAnnouncementList>(`/announcement/${params.id}`, params, {
    name: "updateAnnouncementDetail"
  })
}

export const getAnnouncementSequence = async (params: Request.GetAnnouncementList) => {
  return await put<Response.GetAnnouncementList>(`/announcement/sequence`, params, {
    name: "getAnnouncementSequence"
  })
}
export const deleteAnnouncementDetail = async (params: Request.GetAnnouncementList) => {
  return await deleteData<Response.GetAnnouncementList>(
    `/announcement/${params.id}`,
    {},
    {
      name: "deleteAnnouncementDetail"
    }
  )
}
