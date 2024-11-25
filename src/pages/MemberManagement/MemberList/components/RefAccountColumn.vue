<template>
  <q-select
    v-model="model"
    outlined
    :options="accountOption"
    use-input
    hide-selected
    fill-input
    map-options
    emit-value
    input-debounce="0"
    @filter="filterAccount"
    :label="`${props.item.required ? '*' : ''} ${$t(memberColumnLabelI18n[props.item.column_name])}`"
    :disable="!props.item.edit"
    :rules="props.item.required ? [Rules.required()] : [Rules.noRule]"
  />
</template>

<script setup lang="ts">
  import { defineModel, PropType, ref, onMounted } from "vue"
  import { useMember } from "src/composables/useMember"
  import { MEMBER_COLUMN_NAME, INPUT_TYPE } from "src/utils/constants"
  import { useRule } from "src/hook/useRule"
  import type * as Response from "src/api/response.type"
  import { getMemberQuotaMemberSearch } from "@/api/member"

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

  const { memberColumnLabelI18n } = useMember()
  const Rules = useRule()

  const accountOption = ref([])
  const filterAccount = (val: string, update: Function, abort: Function) => {
    update(() => {
      const needle = val.toLowerCase()
      if (needle === "") {
        model.value = 0
      }

      getMember(needle)
    })
  }

  //搜尋會員
  const getMember = async (name: string | "") => {
    const sendData = {
      account: name + "%",
      offset: 0,
      size: 100000
    }
    const { data } = await getMemberQuotaMemberSearch(sendData)

    if (!data || !Object.keys(data).length) {
      accountOption.value.length = 0
      return
    }
    accountOption.value.length = 0
    data.list.forEach((item: any) => {
      const newItem = {
        label: item.account,
        value: item.id
      }
      accountOption.value.push(newItem as never)
    })
  }

  onMounted(async () => {
    getMember("")
  })
</script>

<style scoped lang="scss"></style>
