<template>
  NavigationBar list
  <br />
  <q-btn :to="{ name: 'CmsNavigationBarAdd' }">go add</q-btn>
  <br />
  <q-btn :to="{ name: 'CmsNavigationBarEdit', params: { id: 1 } }">go edit</q-btn>
</template>

<script lang="ts" setup>
  import { ref, onMounted, reactive } from "vue"
  import { useRoute, useRouter } from "vue-router"
</script>

<style lang="scss" scoped>
  @import "../../../../css/_variable.sass";
</style>
