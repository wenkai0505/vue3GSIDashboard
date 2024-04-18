<template>
  <q-card-section class="q-pb-xs">
    <label>
      <input type="radio" :value="1" v-model="selectedOption" @change="handleChange" />
      {{ $t("common.product_type") }}
    </label>
    <SelectAllOptionGroup
      :parent-value="form.game_type"
      :group-options="productType"
      :topStyle="false"
      @update:parentValue="handelproductType"
      class="q-mb-md"
    />
    <label>
      <input type="radio" :value="2" v-model="selectedOption" @change="handleChange" />
      {{ $t("common.product_code") }}
    </label>
    <q-input
      outlined
      bottom-slots
      v-model="search"
      :label="$t('common.enter_keywords')"
      @update:model-value="handleInput()"
      style="width: 30%"
      class="q-mt-md"
    >
      <template v-slot:append>
        <q-icon name="search" />
      </template>
    </q-input>
    <SelectAllOptionGroup
      :parent-value="form.product_code"
      :group-options="ProductCodeSearch"
      :topStyle="false"
      @update:parentValue="handelproductCode"
    />
  </q-card-section>
</template>

<script lang="ts" setup>
  import { useQuasar } from "quasar"

  import { onMounted, reactive, ref } from "vue"
  import { usePromotionStore } from "@/stores/promotionStore"
  import { useStepper } from "@/hook/useStepper"
  import { storeToRefs } from "pinia"

  import { getProductGameType, getProductDropdown } from "@/api/product"

  import SelectAllOptionGroup from "@/components/forms/selectAllOptionGroup.vue"

  const store = usePromotionStore()
  const { promotionItem: form } = storeToRefs(store)

  const { nextPrevStep } = useStepper()
  interface GameType {
    label: string
    value: number
  }
  const $q = useQuasar()

  const selectedOption = ref(1)
  const search = ref("")
  const productType = reactive<GameType[]>([])
  const productCode = reactive<GameType[]>([])
  const ProductCodeSearch = reactive<GameType[]>([])

  onMounted(async () => {
    Promise.all([getProductGameType(), getProductDropdown({ only_actived: true })])
      .then(([pType, pCode]) => {
        pType.data.forEach((item) => {
          productType.push({
            label: item.game_type,
            value: item.id
          })
        })
        pCode.data.forEach((item) => {
          productCode.push({
            label: item.product_name,
            value: item.product_code
          })
        })
        ProductCodeSearch.push(...productCode)
        //編輯時判斷哪個有資料
        if (form.value.game_type.length > 0) {
          selectedOption.value = 1
        } else if (form.value.product_code.length > 0) {
          selectedOption.value = 2
        }
      })
      .catch((e: any) => {})
  })
  const handelproductType = (value: []) => {
    form.value.game_type = value
  }
  const handelproductCode = (value: []) => {
    form.value.product_code = value
  }

  function handleChange() {
    if (selectedOption.value === 1) {
      form.value.product_code = []
    } else {
      form.value.game_type = []
    }
  }
  const handleInput = () => {
    ProductCodeSearch.length = 0 // Clear the array before filtering
    const keyword = search.value.trim().toLowerCase()
    if (keyword === "") {
      ProductCodeSearch.push(...productCode)
    } else {
      ProductCodeSearch.push(...productCode.filter((item) => item.label.toLowerCase().startsWith(keyword)))
    }
  }
</script>

<style lang="scss" scoped></style>
