import { defineStore } from "pinia"
import { availableLanguages } from "../i18n/language-utils"
import { getAccountAdminDetail, getAdminAccountPermission, getAdminAccountPermissionDetail } from "@/api/adminAccount"
import { useRoute, useRouter } from "vue-router"
import { routes } from "../router/routes"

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
  state: (): { permissionList: PermissionList } => ({
    permissionList: {}
  }),
  actions: {
    async fetchPermissionList() {
      const data = await getInitialPermission()
      if (data) {
        this.permissionList = data
      } else {
        this.permissionList = {}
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
    if (sessionStorage.getItem("userID")) {
      const id = sessionStorage.getItem("userID")
      const detailResponse = await getAccountAdminDetail({ id })

      if (detailResponse) {
        const role_id = detailResponse.data.role_id
        const permissionResponse = await getAdminAccountPermissionDetail({ id: role_id })
        const permissionList = {}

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

        console.log(permissionList)
        return permissionList
      } else {
        return {}
      }
    }
  } catch (error) {
    return {}
  }
}
