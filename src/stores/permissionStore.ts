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
      this.permissionList = await getInitialPermission()
    }
  },
  getters: {
    permission: (state): any => {
      return state.permissionList
    },
    getView: (state) => (targetPermissions: string[]) => {
      // console.log(state.permissionList)
      let mainRouteChildren = routes[0].children
      let result = []
      const matchedRoutes = []

      mainRouteChildren.forEach((route) => {
        if (route.children) {
          route.children.forEach((child) => {
            if (
              child.meta &&
              child.meta.permission &&
              targetPermissions.some((permission) => child.meta.permission.includes(permission))
            ) {
              matchedRoutes.push({ permission: child.meta.permission, name: child.name })
            }
          })
        }
      })
      console.log(matchedRoutes)
      return matchedRoutes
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
      //console.log(permissionList)
      return permissionList
    }
  }
}
