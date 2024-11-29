<template>
  <q-select
    v-model="model"
    outlined
    :options="props.item.values"
    map-options
    emit-value
    :hide-selected="!model"
    :label="`${props.item.required ? '*' : ''} ${$t(`website_settings_reg.${props.item.column_name}`)}`"
    :disable="!props.item.edit"
    :rules="props.item.required ? [Rules.required()] : [Rules.noRule]"
  />
</template>

<script setup lang="ts">
  import { defineModel, PropType } from "vue"
  import { MEMBER_COLUMN_NAME, INPUT_TYPE } from "src/utils/constants"
  import { useRule } from "src/hook/useRule"
  import type * as Response from "src/api/response.type"

  const model = defineModel<string | number>()

  const props = defineProps({
    item: {
      type: Object as PropType<Response.MemberColumn>,
      default: () => {
        return {
          column_name: MEMBER_COLUMN_NAME.Enums.ACCOUNT,
          customize: false,
          lang: {},
          required: false,
          edit: false,
          type: INPUT_TYPE.Enums.INPUT,
          values: []
        }
      },
      required: true
    }
  })

  const Rules = useRule()
</script>

<style scoped lang="scss"></style>
