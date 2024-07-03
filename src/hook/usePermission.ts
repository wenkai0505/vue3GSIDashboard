import { usePermissionStore } from "src/stores/permissionStore"

export function usePermission(permissionId: number[] | null) {
  const permissionStore = usePermissionStore()
  const pId = permissionId
  const pType = ["edit", "export"]
  const checkPermission = async () => {
    const result: { [key: string]: boolean } = {}
    for (let type of pType) {
      result[type] = false
    }
    const permissionList = await permissionStore.ensurePermissionList()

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
    return { edit: true, export: true }
    //等候端好
    //return result
  }
  // const pageAction = store.state.action.filter((actionItem) => actionItem.name === pageName)[0]
  /*watch(
    () => permissionStore.permissionList,
    (newVal: any) => {
      checkPermission()
    },
    { immediate: true }
  )*/
  return { checkPermission }
}
