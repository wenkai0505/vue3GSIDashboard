import { post } from "@/utils/request"

export interface loginData {
  username: string
  password: string
}

export interface loginRes {
  agentID: number
  roleID: number
  userID: number
  accessToken: string
}
export const login = (params: loginData) => post<loginRes>("/v1/system/user/login", params)
