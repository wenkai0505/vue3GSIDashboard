<template>
  <div class="breadcrumb-bar">
    <q-breadcrumbs active-color="white" style="font-size: 16px">
      <q-breadcrumbs-el
        v-for="(item, key) in list"
        :key="key"
        :to="item.link"
        :label="item.name"
      />
    </q-breadcrumbs>
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';

interface Props {
  list: Array<{ name: string; link: string }>;
}

const props = withDefaults(defineProps<Props>(), {
  list: () => [],
});

const list = computed(() => props.list);
</script>
<style lang="sass">
.breadcrumb-bar
  width: 40vw
</style>
