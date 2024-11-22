<template>
  <q-input
    v-model="model"
    outlined
    stack-label
    :type="isPassword ? 'password' : 'text'"
    :label="`${item.required ? '*' : ''} ${$t(memberColumnLabelI18n[item.column_name])}`"
    :placeholder="$t(memberColumnPlaceholderI18n[item.column_name])"
    :disable="!item.edit"
    :rules="item.required ? [Rules.required()] : []"
    :autocomplete="isPassword ? 'current-password' : item.column_name"
  />
</template>

<script setup lang="ts">
  import { defineModel, computed, PropType } from "vue"
  import { useMember } from "src/composables/useMember"
  import { MEMBER_COLUMN_NAME, INPUT_TYPE } from "src/utils/constants"
  import { useRule } from "src/hook/useRule"
  import type * as Response from "src/api/response.type"

  const model = defineModel<string>()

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
  const { item } = props

  const isPassword = computed(() => item.column_name === MEMBER_COLUMN_NAME.Enums.PASSWORD)

  const { memberColumnLabelI18n, memberColumnPlaceholderI18n } = useMember()
  const Rules = useRule()
</script>

<style scoped lang="scss"></style>
