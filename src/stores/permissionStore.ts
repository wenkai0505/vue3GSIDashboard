import { defineStore } from "pinia"
import { availableLanguages } from "../i18n/language-utils"
import { getAccountAdminDetail, getAdminAccountPermission, getAdminAccountPermissionDetail } from "@/api/adminAccount"
import { useRoute, useRouter } from "vue-router"
import { routes } from "../router/routes"

export const usePermissionStore = defineStore({
  id: "permission",
  state: () => ({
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
    }
  },
  getters: {
    permission: (state): any => {
      return state.permissionList
    },
    checkEdit: (state) => (routeObj: string[]) => {
      for (let category in state.permissionList) {
        const entries = state.permissionList[category]
        if (Array.isArray(entries)) {
          for (let entry of entries) {
            if (routeObj.includes(entry.label) && entry.edit === true) {
              return true
            }
          }
        }
      }
      //如果權限表沒有就直接false
      return false
    },
    checkExport: (state) => (routeObj: string[]) => {
      for (let category in state.permissionList) {
        const entries = state.permissionList[category]
        if (Array.isArray(entries)) {
          for (let entry of entries) {
            if (routeObj.includes(entry.label) && entry.export === true) {
              return true
            }
          }
        }
      }
      //如果權限表沒有就直接false
      return false
    }
  }
})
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
  edit: boolean
  view: boolean
  export: boolean
}

type PermissionList = {
  [key: string]: PermissionActions[]
}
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
          permissionList[permission.name] = permission.sub_permission.map((sub) => ({
            label: sub.name,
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
