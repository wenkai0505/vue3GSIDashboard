<template>
  <div class="p-4">
    <h2>AI Mate API 測試</h2>

    <div v-if="error" style="color: red; margin-bottom: 10px">錯誤: {{ error }}</div>

    <div style="margin-bottom: 20px">
      <button @click="handleCreate" :disabled="isLoading" style="margin-right: 10px">1. 建立 KOL (POST)</button>

      <button @click="handleGetExamples" :disabled="isLoading">2. 取得範例 (GET)</button>
    </div>

    <div v-if="isLoading">處理中...</div>

    <div v-if="result">
      <h3>回應結果:</h3>
      <pre style="background: #eee; padding: 10px; border-radius: 5px">{{ result }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useAiMateApi } from "src/api/aiMate"

  // 解構出需要的狀態與方法
  const { isLoading, error, result, createKol, getExamples } = useAiMateApi()

  // 1. 呼叫 POST API
  const handleCreate = async () => {
    const payload = {
      name: "Vue AI User",
      gender: "female",
      age: 25,
      bio: "Created from Vue frontend"
    }
    await createKol(payload)
  }

  // 2. 呼叫 GET API
  const handleGetExamples = async () => {
    // 不需要參數，直接呼叫
    await getExamples()
  }
</script>
