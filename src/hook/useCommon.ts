export function useCommon() {
  function arrMove(arr: any, oldIndex: number, newIndex: number) {
    if (newIndex >= arr.length) {
      let i = newIndex - arr.length + 1
      while (i--) {
        arr.push(undefined)
      }
    }
    arr.splice(newIndex, 0, arr.splice(oldIndex, 1)[0])
    return arr
  }

  function enumToArray<T>(currentEnum: any): T[] {
    return Object.keys(currentEnum)
      .filter((item) => !isNaN(Number(item)))
      .map((key) => currentEnum[key])
  }

  return { arrMove, enumToArray }
}
