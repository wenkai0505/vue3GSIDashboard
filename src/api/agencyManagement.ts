import AdminRequest from "../utils/adminRequest"
import type * as Request from "@/api/request.type"
import type * as Response from "@/api/response.type"

export const getAgencyManagementList = async (params: Request.GetAgencyManagementList) => {
  console.log("get member list payload:")
  console.log(params)

  const { id, page, perPage } = params

  let fakeList: Response.GetAgencyManagementList = [
    {
      id: 10,
      agent_ID: "n001",
      agent_account: "n0012023",
      agent_name: "澳門銀河娛樂城",
      contact_person: "Mike",
      created_on: 1693295184381,
      frontend_URL: "www.16888.com",
      site_operation: 0,
      enable_or_disable: 0,
      verify_binding: 1
    },
    {
      id: 11,
      agent_ID: "n002",
      agent_account: "n0012023",
      agent_name: "輝煌娛樂城",
      contact_person: "Jack",
      created_on: 1693295184381,
      frontend_URL: "www.16888.com",
      site_operation: 0,
      enable_or_disable: 0,
      verify_binding: 1
    },
    {
      id: 12,
      agent_ID: "n003",
      agent_account: "n0012023",
      agent_name: "亞博娛樂城",
      contact_person: "Andy",
      created_on: 1693295184381,
      frontend_URL: "www.16888.com",
      site_operation: 0,
      enable_or_disable: 0,
      verify_binding: 0
    },
    {
      id: 13,
      agent_ID: "n004",
      agent_account: "n0012023",
      agent_name: "米勒娛樂城",
      contact_person: "Jones",
      created_on: 1693295184381,
      frontend_URL: "www.16888.com",
      site_operation: 0,
      enable_or_disable: 0,
      verify_binding: 0
    },
    {
      id: 14,
      agent_ID: "n005",
      agent_account: "n0012023",
      agent_name: "新葡京娛樂城",
      contact_person: "Kevin",
      created_on: 1693295184381,
      frontend_URL: "www.16888.com",
      site_operation: 0,
      enable_or_disable: 0,
      verify_binding: 0
    }
  ]

  const fakeRes: Response.BaseResponse<Response.GetAgencyManagementList> = {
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
