import axios, { AxiosInstance, AxiosRequestConfig } from "axios"
import { useRouterStore } from "src/stores/routerStore"
// import { ComponentInternalInstance, getCurrentInstance } from 'vue';
// import { Modal } from 'view-ui-plus';
import type { BaseResponse } from "@/api/response.type"
import needMockApi from "src/api/mock.api.list"
import { useEnv } from "src/hook/useEnv"
import { useTimeZoneStore } from "@/stores/timezoneStore"
import Vrouter from "../router" // 直接從路由引入路由對象
import { ERROR_CODE } from "@/utils/constants"

// 目前後端資料格式尚未修正為BaseResponse格式, 所以先開後門允許string
interface Error<T> {
  message: string
  status: number
  data: BaseResponse<T> | string
}

let responseErrorData: Error<object>

// const modalOut = () => {
//   (Modal as any).confirm({
//     title: '系统忙碌，請重新登入',
//     onOk: () => {
//       sessionStorage.removeItem('publicToken');
//       sessionStorage.removeItem('userData');
//       location.reload();
//     },
//   });
// };

let { envData, isAgentMode } = useEnv()
const timezoneStroe = useTimeZoneStore()

const { VITE_APP_BASE_API, VITE_APP_BASE_API_PATH, VITE_IS_MOCK, VITE_APP_MOCK_BASE_API_PATH } = envData()
const instance: AxiosInstance = axios.create({
  baseURL: `${VITE_APP_BASE_API}`,
  timeout: 10000,
  headers: {
    "Content-type": "application/json"
  }
})

// 使用Vue.config.globalProperties實例上的方法在proxy裡面可以找到
// 因此可以解決this.$Message 諸如此類問題
// const { proxy } = getCurrentInstance() as ComponentInternalInstance

instance.interceptors.request.use(
  (config) => {
    if (VITE_IS_MOCK && config.name && ~needMockApi.indexOf(config.name)) {
      config.baseURL = `http://${VITE_APP_MOCK_BASE_API_PATH}${config.fixedApiPath || VITE_APP_BASE_API_PATH}`
    } else {
      config.baseURL += `${config.fixedApiPath || VITE_APP_BASE_API_PATH}`
    }

    const { useFormData = false } = config
    if (useFormData) {
      config.headers["Content-Type"] = "multipart/form-data"
    }

    const { needToken = true } = config
    if (needToken) {
      const auth = `Bearer ${sessionStorage.getItem("publicToken")}`
      config.headers.Authorization = auth
    }

    const { needTimeZone = true } = config
    if (!needTimeZone || !isAgentMode) {
      return config
    }

    if (config.method === "get") {
      if (config.params instanceof URLSearchParams) {
        config.params.append("report_timezone_type", `${timezoneStroe.timeZone}`)
      } else {
        config.params = { ...config.params, report_timezone_type: timezoneStroe.timeZone }
      }
    } else {
      config.data = { ...config.data, report_timezone_type: timezoneStroe.timeZone }
    }

    return config
  },
  (error) => Promise.reject(error)
)

instance.interceptors.response.use(
  (response) => {
    const { status: httpStatusCode, data: httpResponseData } = response

    if (!httpResponseData) {
      return Promise.resolve({
        status: false,
        code: ERROR_CODE.Enums.SERVER_EXCEPTION,
        msg: "response is empty.",
        data: null
      })
    }

    if (httpStatusCode !== 200) {
      const { error } = httpResponseData
      const errorCode = error?.code ?? 0
      const errorMessage = error?.message ?? ""

      return Promise.resolve({
        status: false,
        code: errorCode,
        msg: errorMessage,
        data: error
      })
    }

    const { code, msg, data } = httpResponseData

    return Promise.resolve({
      status: code === ERROR_CODE.Enums.SUCCESS,
      msg,
      code,
      data: data || null
    })
  },
  (error: any) => {
    const { status, data } = error.response

    if (data) {
      const { code, msg } = data

      return Promise.resolve({
        status: false,
        msg,
        code,
        data: data || null
      })
    }

    return Promise.resolve({
      status: false,
      msg: error?.response?.data?.msg || error?.message,
      code: error?.response?.data?.code || error?.code || ERROR_CODE.Enums.SERVER_EXCEPTION,
      data: error?.response?.data || error
    })
  }
)
export const get = async function <T>(url: string, params: any, config?: AxiosRequestConfig): Promise<BaseResponse<T>> {
  return instance.get(url, { ...config, params })
}

export const post = async function <T>(url: string, data: any, config?: AxiosRequestConfig): Promise<BaseResponse<T>> {
  return instance.post(url, data, config)
}
export const put = async function <T>(url: string, data: any, config?: AxiosRequestConfig): Promise<BaseResponse<T>> {
  return instance.put(url, data, config)
}

export const deleteData = async function <T>(
  url: string,
  data: any,
  config?: AxiosRequestConfig
): Promise<BaseResponse<T>> {
  return instance.delete(url, data)
}

export default instance
