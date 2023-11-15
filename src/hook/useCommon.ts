
export function commonFunc () {
  function arrMove(arr: any, oldIndex: number, newIndex: number) {
    if (newIndex >= arr.length) {
      let i = newIndex - arr.length + 1;
      while (i--) {
        arr.push(undefined);
      }
    }
    arr.splice(newIndex, 0, arr.splice(oldIndex, 1)[0]);
    return arr;
  };

  return { arrMove }
}


