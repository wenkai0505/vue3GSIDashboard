import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"
import { get, post, put, deleteData } from "@/utils/request"

export const getdocumentDownloadList = async (params: Request.GetdocumentDownloadList) => {
  console.log("get member list payload:")
  console.log(params)

  const { id, offset, size } = params

  let fakeList: Response.GetdocumentDownloadList = [
    {
      id: 5,
      agent_id: 1,
      title: ' "Sample  Title"',
      file_name: "",
      file_start_time: "2024-03-11T14:00:00Z",
      file_end_time: "2024-03-16T15:00:00Z",
      file_type: 1,
      file_path: "http://localhost:9999/uploads/577D82FC-F708-4E7D-8FAB-DBF787ADDCE1.jpg",
      file_list: ["577D82FC-F708-4E7D-8FAB-DBF787ADDCE1.jpg"],
      sequence: 5,
      enabled: true
    },
    {
      id: 5,
      agent_id: 1,
      title: ' "Sample  Title"',
      file_name: "",
      file_start_time: "2024-03-11T14:00:00Z",
      file_end_time: "2024-03-16T15:00:00Z",
      file_type: 1,
      file_path: "http://localhost:9999/uploads/577D82FC-F708-4E7D-8FAB-DBF787ADDCE1.jpg",
      file_list: ["577D82FC-F708-4E7D-8FAB-DBF787ADDCE1.jpg"],
      sequence: 5,
      enabled: true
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

// export const getDocumentDownloadList = async (params: Request.GetdocumentDownloadList) => {
//   console.log(params, "params")
//   const payload = {
//     type: params.documentType,
//     title: params.keyword,
//     offset: params.offset,
//     size: params.size
//   }
//   return await get<Response.GetdocumentDownloadList>("/announcement/list", payload, {
//     name: "getDocumentDownloadList"
//   })
// }

// 总理列表
export const getDocumentDownloadMasterList = async () => {
  return await get<Response.GetdocumentDownloadList>(
    "/file/master",
    {},
    {
      name: "getDocumentDownloadMasterList"
    }
  )
}
// 代理列表
export const getDocumentDownloadAgentList = async () => {
  return await get<Response.GetdocumentDownloadList>(
    "/file/agent",
    {},
    {
      name: "getDocumentDownloadAgentList"
    }
  )
}
