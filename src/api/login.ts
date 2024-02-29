import { post } from "@/utils/request"

export type LoginData = {
  username: string
  password: string
}

export type LoginRes = {
  agentID: number
  roleID: number
  userID: number
  accessToken: string
}
export const login = (params: LoginData) => post<LoginRes>("/v1/system/user/login", params)
