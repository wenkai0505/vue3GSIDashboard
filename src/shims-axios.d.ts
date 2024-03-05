import { AxiosRequestConfig } from "axios"

declare module "axios" {
  export interface AxiosRequestConfig {
    /** api 名稱 */
    name?: string

    /**
     * 是否使用 form 表單
     *
     * 預設為 false
     */
    useFormData?: boolean

    /**
     * 是否需要帶 token
     *
     * 預設為 true
     */
    needToken?: boolean
  }
}
