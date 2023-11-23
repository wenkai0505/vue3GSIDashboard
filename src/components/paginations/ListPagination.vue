<template>
  <q-card class="no-shadow no-border table-pagination-wrap">
    <q-card-actions align="center">
      <div class="q-pa-md flex justify-start items-center table-pagination">
        <span>{{ `共${props.totalSize}条` }}</span>
        <q-select
          dense
          outlined
          style="min-width: 100px"
          :modelValue="props.pageSize"
          @update:modelValue="(num: number) => emits('update:pageSize', num)"
          :options="pageSizeOption"
          class="float-right"
          label="条/頁"
        />
        <div class="q-pa-lg flex flex-center">
          <q-pagination
            :modelValue="props.page"
            @update:modelValue="(num: number) => emits('update:page', num)"
            :min="1"
            :max="Math.ceil(props.totalSize / props.pageSize)"
            :max-pages="6"
            direction-links
            outline
          />
        </div>
        <!-- <span>前往</span>
        <q-input outlined v-model="page" label="當前頁數" />
        <span>頁</span> -->
      </div>
      <!-- <q-pagination
        v-model="page"
        :min="currentPage"
        :max="Math.ceil(list_Data.length / totalPages)"
        :input="true"
        input-class="text-orange-10"
      >
      </q-pagination> -->
    </q-card-actions>
  </q-card>
</template>

<script lang="ts" setup>
const props = defineProps({
  page: {
    type: Number,
    default: () => 1,
  },
  pageSize: {
    type: Number,
    default: () => 10,
  },
  totalSize: {
    type: Number,
    default: () => 0,
  },
});
const emits = defineEmits([
  'update:page',
  'update:pageSize',
  'update:totalSize',
]);

const pageSizeOption = [10, 20, 50, 100];
</script>

<style lang="scss" scoped>
::v-deep(.q-field__control) {
  height: 40px;
}

::v-deep(.q-field__label) {
  top: 0.7vw;
  font-size: 14px;
}

.label {
  margin-right: 1vw;
}

.table-pagination {
  ::v-deep(.q-field__control) {
    width: 100px;
  }

  span {
    margin: 0 1vw;
  }
}
</style>
