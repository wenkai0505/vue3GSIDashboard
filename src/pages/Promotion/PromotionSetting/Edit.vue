<template>
  <div class="q-pa-md">
    <q-card class="q-mx-auto editWrapper q-px-lg q-py-md">
      <q-form>
        <EventInfo>
          <template #title>
            <div class="text-h5 text-bold text-dark">{{ $t("edit_form.promotion_edit_title") }}</div>
          </template>
        </EventInfo>
        <q-separator class="q-my-md" />
        <BlockTags />
        <MemberLevelTags />
        <CurrencyTags />
        <DepositMethodTags />
        <SingleDepositThreshold />
        <PromotionAmount />

        <q-card-actions class="q-mt-xl q-py-md" align="center">
          <q-btn outline color="main-color" class="btnCancel q-mr-md col-3" size="20px" @click="onCancel">
            {{ $t("btn.cancel") }}
          </q-btn>
          <q-btn color="main-color" class="btnSubmit col-3" size="20px" :loading="isLoading" @click="onSubmit">{{
            $t("btn.check")
          }}</q-btn>
        </q-card-actions>
      </q-form>
    </q-card>
  </div>
</template>

<script lang="ts" setup>
  import { ref, onMounted } from "vue"
  import { useRoute, useRouter } from "vue-router"
  import { useQuasar } from "quasar"
  import { useI18n } from "vue-i18n"
  import { usePromotionStore } from "@/stores"
  import { storeToRefs } from "pinia"
  import { useSearch } from "@/hook/useSearch"
  import { getPromotionDetail } from "@/api/promotion"
  import EventInfo from "./component/EventInfo.vue"
  import BlockTags from "./component/BlockTags.vue"
  import MemberLevelTags from "./component/MemberLevelTags.vue"
  import CurrencyTags from "./component/CurrencyTags.vue"
  import DepositMethodTags from "./component/DepositMethodTags.vue"
  import SingleDepositThreshold from "./component/SingleDepositThreshold.vue"
  import PromotionAmount from "./component/PromotionAmount.vue"

  const store = usePromotionStore()
  store.initPormotionItem()
  const { promotionItem: form } = storeToRefs(store)

  const route = useRoute()
  const router = useRouter()
  const { t } = useI18n()

  function goBack() {
    router.back()
  }

  const { search, spinShow, isSuccess, tableData } = useSearch(getPromotionDetail)
  onMounted(() => {
    const id = route.params.id as string

    Promise.all([search({ id: parseInt(id) })])
      .then(() => {
        // 查無資料則踢回上一頁
        if (!isSuccess.value) {
          goBack()
        }
        store.formatPromotionItem(tableData.value)
      })
      .catch((e: any) => {
        // 取得資料失敗則踢回上一頁
        goBack()
      })
  })
  function onCancel() {
    router.push({ name: "PromotionSettingList" })
  }

  const $q = useQuasar()
  const isLoading = ref(false)
  async function onSubmit() {
    isLoading.value = true
    await store.updatePromotionItem(form.value)
    $q.notify({
      type: "positive",
      message: t("message.edit_success"),
      position: "top",
      timeout: 300
    })

    setTimeout(() => {
      router.push({ name: "PromotionSettingList" })
      isLoading.value = false
    }, 500)
  }
</script>

<style lang="scss" scoped>
  ::v-deep(input) {
    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
    &[type="number"] {
      -moz-appearance: textfield;
    }
  }
</style>
