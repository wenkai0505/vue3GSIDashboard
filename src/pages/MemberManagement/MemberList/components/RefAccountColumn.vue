<template>
  <q-select
    v-model="model"
    outlined
    :options="accountOption"
    use-input
    hide-selected
    fill-input
    input-debounce="0"
    @filter="filterAccount"
    :label="`${item.required ? '*' : ''} ${$t(memberColumnLabelI18n[item.column_name])}`"
    :disable="!item.edit"
    :rules="item.required ? [Rules.required()] : []"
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
  const { item } = props

  const { memberColumnLabelI18n } = useMember()
  const Rules = useRule()

  const accountOption = ref<string[]>([])
  const filterAccount = (val: string, update: Function, abort: Function) => {
    update(() => {
      const needle = val.toLowerCase()
      if (needle === "") {
        model.value = ""
        return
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
      if (item.account) {
        accountOption.value.push(item.account)
      }
    })
  }

  onMounted(async () => {
    getMember("")
  })
</script>

<style scoped lang="scss"></style>
