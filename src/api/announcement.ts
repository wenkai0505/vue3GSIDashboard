import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, post, put, deleteData } from "@/utils/request"
import { ANNOUNCEMENT_TYPE, ANNOUNCEMENT_OBJECT, ERROR_CODE } from "@/utils/constants"

export const getAnnouncementList = async (params: Request.GetAnnouncementList) => {
  const { id, offset, size } = params

  let fakeList: Response.GetAnnouncementList = [
    {
      id: 10,
      type: ANNOUNCEMENT_TYPE.Enums.EventNews,
      object: ANNOUNCEMENT_OBJECT.Enums.DesignatedAgent,
      title: "08/22 WOW Gaming上線[OOOO]",
      desc: "08/22 WOW Gaming上線[OOOO]08/22 OW Gaming上線[OOOOW GaminWOW",
      time: 1693295184381,
      enable_disable: 0,
      announcement_object: [],
      agent_name_group1: [],
      agent_name_group2: [],
      agent_name_group3: [],
      img_url: "",
      announcement_start_time: "2024-01-15T23:04:05+08:00",
      announcement_end_time: "2024-01-15T23:04:05+08:00",
      object: 1,
      sequence: 2
    },
    {
      id: 11,
      type: ANNOUNCEMENT_TYPE.Enums.EventNews,
      object: ANNOUNCEMENT_OBJECT.Enums.FullAgent,
      title: "WOW Gaming活動通知",
      desc: "WOW Gaming活動通知WOW Gaming活動Gaming活動通知Gaming活動通知Ga通知",
      time: 1693295184381,
      enable_disable: 0,
      announcement_object: [],
      agent_name_group1: [],
      agent_name_group2: [],
      agent_name_group3: [],
      img_url: "",
      announcement_start_time: "2024-01-15T23:04:05+08:00",
      announcement_end_time: "2024-01-15T23:04:05+08:00",
      object: 1,
      sequence: 3
    },
    {
      id: 12,
      type: ANNOUNCEMENT_TYPE.Enums.EventNews,
      object: ANNOUNCEMENT_OBJECT.Enums.FullAgent,
      title: "站點[OOOO]網址即將過期",
      desc: "站點[OOOO]網址即將過期站點[OOOO]網址站點[OOOO]網址即將站點[OOO即將過期",
      time: 1693295184381,
      enable_disable: 0,
      announcement_object: [],
      agent_name_group1: [],
      agent_name_group2: [],
      agent_name_group3: [],
      img_url: "",
      announcement_start_time: "2024-01-15T23:04:05+08:00",
      announcement_end_time: "2024-01-15T23:04:05+08:00",
      object: 1,
      sequence: 5
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetAnnouncementList> = {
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

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}
// export const getAnnouncementDetail = async (params: Request.GetAnnouncementList) => {
//   const { id, offset, size } = params

//   let fakeList: Response.GetAnnouncementList = {
//     title: "New Announcement",
//     desc: "Description of the announcement",
//     announcement_start_time: "2024-01-01T23:04:05+08:00",
//     announcement_end_time: "2024-01-15T23:04:05+08:00",
//     announcement_type: 2,
//     target_front_end: null,
//     target_agent: [1, 2, 3],
//     enabled: true,
//     file_path: ""
//   }

//   fakeRes.data = fakeList
//   return await fakeRes
// }

// export const getAnnouncementList = async (params: Request.GetAnnouncementList) => {
//   const payload = {
//     type: params.announcementType,
//     start_date: params.start,
//     end_date: params.end,
//     title: params.keyword,
//     offset: params.offset,
//     size: params.size
//   }
//   return await get<Response.GetAnnouncementList>("/announcement/list", payload, {
//     name: "getAnnouncementList"
//   })
// }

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
  // const { id, offset, size } = params

  let fakeList: Response.GetAnnouncementList = {
    list: [
      {
        id: 1,
        parent_id: 0,
        agent_code: "SPAM",
        title: ""
      },
      {
        id: 34,
        parent_id: 1,
        agent_code: "as21",
        title: "Mr."
      },
      {
        id: 36,
        parent_id: 1,
        agent_code: "as22",
        title: "Mr."
      },
      {
        id: 35,
        parent_id: 2,
        agent_code: "as21",
        title: "Mr."
      },
      {
        id: 37,
        parent_id: 2,
        agent_code: "as22",
        title: "Mr."
      },
      {
        id: 11,
        parent_id: 3,
        agent_code: "as21",
        title: "Mr.sss"
      },
      {
        id: 12,
        parent_id: 3,
        agent_code: "as22",
        title: "Mr.sss"
      }
    ]
  }

  const fakeRes: Response.BaseResponse<Response.GetAnnouncementList> = {
    code: 0,
    msg: "",
    data: []
  }

  fakeRes.data = fakeList
  return await fakeRes
  // return await get<Response.GetAnnouncementList>(
  //   "/announcement/agent",
  //   {},
  //   {
  //     name: "getAnnouncementAgentList"
  //   }
  // )
}

export const updateAnnouncementDetail = async (params: Request.GetAnnouncementList) => {
  return await put<Response.GetAnnouncementList>(`/announcement/${params.id}`, params, {
    name: "updateAnnouncementDetail"
  })
}

export const getAnnouncementSequence = async (params: Request.GetAnnouncementList) => {
  return await put<Response.GetAnnouncementList>(`/announcement/sequence`, params, {
    name: "getAnnouncementDetail"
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
