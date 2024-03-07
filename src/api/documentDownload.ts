import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getdocumentDownloadList = async (params: Request.GetdocumentDownloadList) => {
  console.log("get member list payload:")
  console.log(params)

  const { id, offset, size } = params

  let fakeList: Response.GetdocumentDownloadList = [
    {
      id: 10,
      type: 1,
      display_target: "前端曝光",
      title: "開站相關開站相關開站相關",
      announcement_time: 1693295184381,
      enable_or_disable: 1,
      actions: 0,
      download_list: [
        {
          title: "download1",
          link: ""
        }
      ]
    },
    {
      id: 12,
      type: 2,
      display_target: "全代理",
      title: "總代申請總代申請總代申請",
      announcement_time: 1693295184281,
      enable_or_disable: 1,
      actions: 0,
      download_list: [
        {
          title: "download1",
          link: ""
        }
      ]
    },
    {
      id: 15,
      type: 3,
      display_target: "全代理",
      title: "技術教學技術教學技術教學",
      announcement_time: 1673295184281,
      enable_or_disable: 1,
      actions: 0,
      download_list: [
        {
          title: "download1",
          link: ""
        }
      ]
    },
    {
      id: 18,
      type: 4,
      display_target: "指定總代",
      title: "客服指導客服指導客服指導",
      announcement_time: 1677295184281,
      enable_or_disable: 1,
      actions: 0,
      download_list: [
        {
          title: "download1",
          link: ""
        }
      ]
    },
    {
      id: 20,
      type: 5,
      display_target: "指定總代",
      title: "API文件相關API文件相關",
      announcement_time: 1677295184281,
      enable_or_disable: 1,
      actions: 0,
      download_list: [
        {
          title: "download1",
          link: ""
        }
      ]
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetdocumentDownloadList> = {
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
