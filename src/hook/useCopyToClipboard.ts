export const copyToClipboard = (text: string) => {
  // 複製動作
  const input = document.createElement("input")
  input.value = text
  document.body.appendChild(input)
  input.select()
  // 貼上動作
  navigator.clipboard.writeText(text).catch((err) => {
    console.error("Error", err)
  })
}
