<template>
  <q-card-section class="q-pb-xs">
    <SelectAllOptionGroup
      openSelectIcon
      :parentValue="form.gameTag"
      :group-options="productTag"
      @update:parentValue="handleproductTag"
      :itemButtonStyle="itemButtonStyle"
      :hideSelectAll="!hideSelectAll"
      :showSelecAllNextToTitle="showSelecAllNextToTitle"
    />
  </q-card-section>
</template>

<script lang="ts" setup>
  import { computed, ref, onMounted, reactive, defineEmits } from "vue"
  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"
  import { useQueryStore } from "@/stores/queryStore"

  const queryStore = useQueryStore()

  const props = defineProps({
    itemButtonStyle: {
      type: Boolean,
      required: false,
      default: false
    },
    hideSelectAll: {
      type: Boolean,
      required: false,
      default: false
    },
    showSelecAllNextToTitle: {
      type: Boolean,
      required: false,
      default: false
    }
  })
  const form = ref({
    gameTag: [] as number[]
  })

  interface GameTag {
    label: string
    value: number
    iconLink: URL
  }
  const productTag = reactive<GameTag[]>([])
  onMounted(async () => {
    //正式
    //await queryStore.getProductDropdownList()
    //測試
    const data = [
      {
        label: "WOW Gaming",
        value: 1
      },
      {
        label: "CQ9",
        value: 2
      },
      {
        label: "PG",
        value: 3
      },
      {
        label: "TP",
        value: 4
      },
      {
        label: "BNG",
        value: 5
      }
    ]
    data.forEach((item) => {
      productTag.push({
        label: item.label,
        value: item.value,
        iconLink: new URL(`./../../../../assets/svg/game_${item.label}.svg`, import.meta.url)
      })
    })
  })
  const emit = defineEmits(["update:parentTagValue"])

  const handleproductTag = (value: number[]) => {
    form.value.gameTag = value
    emit("update:parentTagValue", value)
  }
</script>

<style lang="scss" scoped></style>
