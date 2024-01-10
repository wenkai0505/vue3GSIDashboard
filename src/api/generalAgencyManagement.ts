
import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getGeneralAgencyManagementList = async (params: Request.GetGeneralAgencyManagementList) => {
  console.log("get member list payload:")
  console.log(params)

  const { id, page, perPage } = params


  let fakeList: Response.GetGeneralAgencyManagementList = [
    {
      id: 10,
      master_agent_ID: 'A168',
      master_agent_account: "a16888",
      master_agent_name: "一路發集團",
      contact: 'Mike',
      created_on: 1693295184381,
      active: 0
    },
    {
      id: 11,
      master_agent_ID: 'B666',
      master_agent_account: "b66666",
      master_agent_name: "666集團",
      contact: 'Jack',
      created_on: 1693295184381,
      active: 0
    },
    {
      id: 12,
      master_agent_ID: 'C888',
      master_agent_account: "c88888",
      master_agent_name: "888集團",
      contact: 'Andy',
      created_on: 1693295184381,
      active: 0
    },
    {
      id: 13,
      master_agent_ID: 'F771',
      master_agent_account: "f77111",
      master_agent_name: "奇異集團",
      contact: 'Jones',
      created_on: 1693295184381,
      active: 0
    },
    {
      id: 14,
      master_agent_ID: 'A250',
      master_agent_account: "a25000",
      master_agent_name: "賓士集團",
      contact: 'Kevin',
      created_on: 1693295184381,
      active: 0
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetGeneralAgencyManagementList> = {
    code: 0,
    message: "",
    data: [],
    pagination: {
      size: perPage,
      offset: page,
      total: 0
    }
  }

  const startCount = (page - 1) * perPage
  const endCount = page * perPage

  if (id) {
    fakeList = fakeList.filter((item) => item.id.includes(id))
  }

  fakeRes.pagination!.total = fakeList.length

  fakeRes.data = fakeList.slice(startCount, endCount)
  return await fakeRes
}