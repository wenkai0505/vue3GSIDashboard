<template>
  <q-input
    v-model="model"
    outlined
    stack-label
    :label="`${props.item.required ? '*' : ''} ${$t(memberColumnLabelI18n[props.item.column_name])}`"
    :placeholder="$t(memberColumnPlaceholderI18n[props.item.column_name])"
    :disable="!props.item.edit"
    :rules="props.item.required ? [Rules.required()] : [Rules.noRule]"
  >
    <template #prepend>
      <q-icon name="event" class="cursor-pointer">
        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
          <q-date v-model="model" mask="YYYY-MM-DD">
            <div class="row items-center justify-end">
              <q-btn v-close-popup label="Close" color="primary" flat />
            </div>
          </q-date>
        </q-popup-proxy>
      </q-icon>
    </template>
  </q-input>
</template>

<script setup lang="ts">
  import { defineModel, PropType } from "vue"
  import { useMember } from "src/composables/useMember"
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

  const { memberColumnLabelI18n, memberColumnPlaceholderI18n } = useMember()
  const Rules = useRule()
</script>

<style scoped lang="scss"></style>
