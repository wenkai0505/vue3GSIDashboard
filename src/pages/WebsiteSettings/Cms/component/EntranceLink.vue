<template>
  <div class="entrance-link">
    <q-select
      v-model="modelValue"
      :options="entranceTypeList"
      dense
      options-dense
      outlined
      map-options
      emit-value
      class="cms-form-input"
      @update:modelValue="handleEntranceType(props.entrance)"
    >
    </q-select>
  </div>
  <!-- 遊戲連結 -->
  <!-- 分類大廳 -->
  <template v-if="entrance.type === CMS_ENTRANCE_TYPE.Enums.CATEGORY_LOBBY">
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.game_type"
        :options="queryStore.gameTypeList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
      >
      </q-select>
    </div>
  </template>
  <!-- 自訂連結 -->
  <template v-if="entrance.type === CMS_ENTRANCE_TYPE.Enums.CUSTOM_LINK">
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.opening_method"
        :options="openingMethodList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
      >
      </q-select>
    </div>
    <div class="entrance-link">
      <q-input v-model="entrance.payload.link" dense outlined class="cms-form-input"> </q-input>
    </div>
  </template>
  <!-- 首頁區塊 -->
  <template v-if="entrance.type === CMS_ENTRANCE_TYPE.Enums.HOMEPAGE_SECTION">
    <div class="entrance-link">
      <q-select
        v-model="entrance.payload.link_id"
        :options="queryStore.cmsHomeList"
        dense
        options-dense
        outlined
        map-options
        emit-value
        class="cms-form-input"
      >
      </q-select>
    </div>
  </template>
  <!-- 內部頁面 -->
</template>

<script setup lang="ts">
  import { PropType, defineProps, defineModel } from "vue"
  import { useCms } from "src/composables/useCms"
  import { useQueryStore } from "src/stores/queryStore"
  import { CMS_ENTRANCE_TYPE } from "src/utils/constants"
  import type * as Request from "src/api/request.type"

  const { entranceTypeList, openingMethodList, handleEntranceType } = useCms()
  const queryStore = useQueryStore()
  const modelValue = defineModel<CMS_ENTRANCE_TYPE.Enums>()

  const props = defineProps({
    entrance: {
      type: Object as PropType<Request.CmsEntranceItem>,
      required: false,
      default: () => {
        return {}
      }
    }
  })
</script>

<style scoped lang="scss">
  @import "../../../../css/_variable.sass";
  @import "../../../../css/cms.scss";
  @import "../../../../css/dragTable.scss";
</style>
