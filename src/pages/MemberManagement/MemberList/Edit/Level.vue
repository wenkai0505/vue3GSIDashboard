<template>
  <member-level-settings :read-only="false" />
</template>

<script lang="ts" setup>
  import { ref, reactive, onMounted, computed } from "vue"
  import { useQuasar } from "quasar"

  import MemberLevelSettings from "@/components/memberLevelSettings/Index.vue"

  onMounted(() => {})

  const $q = useQuasar()
</script>
