<template>
  <router-view name="layout" />
  <router-view />
</template>

<script lang="ts" setup>
  import { onMounted } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useSiteStore } from "src/stores/siteStore"

  const siteStore = useSiteStore()

  const allowedAgents = ["test"]
  const agent_code = siteStore.agent_code.toLocaleLowerCase()

  const router = useRouter()

  onMounted(() => {
    if (allowedAgents.includes(agent_code)) {
      router.push({
        name: "ProductManageList"
      })
    } else {
      router.push({
        name: "ProductManageList_v2"
      })
    }
  })
</script>
