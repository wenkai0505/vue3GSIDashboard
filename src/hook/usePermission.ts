import { usePermissionStore } from "src/stores/permissionStore"
import { ref } from "vue"
import { useRoute } from "vue-router"

export function usePermission() {
  const route = useRoute()
  const permissionStore = usePermissionStore()
  const pId = route.meta.permission as number[]
  const pType = ["edit", "export"]
  const permission = ref<{ edit?: boolean; export?: boolean }>({})

  const result: { [key: string]: boolean } = {}
  for (let type of pType) {
    result[type] = false
  }
  const permissionList = permissionStore.permission

  for (let category in permissionList) {
    const entries = permissionList[category]
    if (Array.isArray(entries)) {
      for (let entry of entries) {
        if (pId?.includes(entry.id)) {
          for (let type of pType) {
            if (entry[type] === true) {
              result[type] = true
            }
          }
        }
      }
    }
  }
  //暫時
  permission.value = { edit: true, export: true }
  //permission.value = result
  console.log(result)

  return { permission }
}
