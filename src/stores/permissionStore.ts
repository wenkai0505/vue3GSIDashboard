import { defineStore } from "pinia"
import { availableLanguages } from "../i18n/language-utils"
import { getAccountAdminDetail, getAdminAccountPermission, getAdminAccountPermissionDetail } from "@/api/adminAccount"
import { useRouter } from "vue-router"

interface SubPermission {
  id: number
  name: string
  layer: number
  actions: {
    edit?: boolean
    view?: boolean
    export?: boolean
  }
}

interface Permission {
  id: number
  name: string
  layer: number
  sub_permission: SubPermission[]
}

type PermissionActions = {
  label: string
  id: number
  edit: boolean
  view: boolean
  export: boolean
}

type PermissionList = {
  [key: string]: PermissionActions[]
}

export const usePermissionStore = defineStore({
  id: "permission",
  state: (): { permissionList: PermissionList; fetchingPermission: boolean } => ({
    permissionList: {},
    fetchingPermission: false
  }),
  actions: {
    async fetchPermissionList() {
      if (this.fetchingPermission) {
        // 如果已經在取得權限列表，就不要再重複呼叫了
        return
      }

      // 設置為正在取得權限列表
      this.fetchingPermission = true

      try {
        const data = await getInitialPermission()
        if (data) {
          this.permissionList = data
        } else {
          this.permissionList = {}
        }
      } finally {
        // 無論成功或失敗，都要重置為未在取得權限列表的狀態
        this.fetchingPermission = false
      }
    },
    async ensurePermissionList() {
      if (Object.keys(this.permissionList).length === 0) {
        await this.fetchPermissionList()
      }
      return this.permissionList
    }
  },
  getters: {
    permission: (state): any => {
      return state.permissionList
    }
  }
})

async function getInitialPermission() {
  try {
    const userId = sessionStorage.getItem("userID")

    if (userId) {
      const uid = parseInt(userId)
      const detailResponse = await getAccountAdminDetail({ id: uid })

      if (detailResponse) {
        const router = useRouter()

        if (detailResponse.data.is_ban || !detailResponse.data.enabled) {
          sessionStorage.removeItem("publicToken")
        }
        const role_id =
          typeof detailResponse.data.role_id === "string"
            ? parseInt(detailResponse.data.role_id)
            : detailResponse.data.role_id
        const permissionResponse = await getAdminAccountPermissionDetail({ id: role_id })
        const permissionList: PermissionList = {}
        permissionResponse.data.parent_permission.forEach((permission: Permission) => {
          permissionList[permission.id] = permission.sub_permission.map((sub) => ({
            label: sub.name,
            id: sub.id,
            edit: sub.actions.edit ?? true,
            view: sub.actions.view ?? true,
            export: sub.actions.export ?? true
          }))
        })
        sessionStorage.setItem("permission", JSON.stringify(permissionList))

        //console.log(permissionList)
        return permissionList
      } else {
        return {}
      }
    }
  } catch (error) {
    return {}
  }
}
