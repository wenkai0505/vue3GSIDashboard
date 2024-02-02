<template>
  <q-card class="no-shadow bg-transparent add_card">
    <q-card-section>
      <div class="text-subtitle1 text-bold q-pl-sm">{{ $t("edit_form.front_end_information") }}</div>
    </q-card-section>
    <q-card-section>
      <div class="row">
        <div class="col-6 q-pl-sm">
          <div>{{ $t("table_header.payer_name") }}</div>
          <q-input v-model="form.name" square borderless class="edit-input" />
          <div class="q-mt-lg">{{ $t("query_params.status") }}</div>
          <div class="enable">
            <q-toggle
              v-model="form.status"
              :color="form.status ? 'positive' : 'negative'"
              :false-value="0"
              :true-value="1"
              stack-label
              size="xl"
              :label="form.status ? $t('common.enable') : $t('common.disable')"
            />
          </div>
        </div>
        <div class="col-5 q-ml-xl">
          <!-- TODO: 有空調整 -->
          <q-uploader
            url="@/assets/images/"
            :label="t('edit_form.logo')"
            square
            flat
            bordered
            max-files="1"
            max-file-size="10MB"
          />
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="rounded-borders">
        <div class="q-pl-sm">
          {{ $t("edit_form.services") }}
        </div>
        <div class="row">
          <q-checkbox
            v-for="item in servicesOptions"
            :key="item.value"
            v-model="form.services"
            :label="item.label"
            :val="item.value"
            class="q-mr-xl"
          />
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="rounded-borders">
        <div class="q-pl-sm">
          {{ $t("edit_form.fund_method") }}
        </div>
        <div class="row">
          <q-checkbox
            v-for="item in fundMethodOptions"
            :key="item.value"
            v-model="form.fundMethod"
            :label="item.label"
            :val="item.value"
            class="q-mr-xl"
          />
        </div>
      </div>
    </q-card-section>

    <q-card-section align="center">
      <q-btn color="main-color" class="q-px-xl q-py-sm" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted, reactive, ref, computed } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import { useI18n } from "vue-i18n"
  import { useQueryStore } from "@/stores"

  const { nextPrevStep } = useStepper()
  const { t } = useI18n()
  const store = useQueryStore()

  const form = reactive({
    id: 0,
    name: "",
    status: 0,
    services: [],
    fundMethod: []
  })

  const servicesOptions = computed(() => [
    {
      label: t("edit_form.deposit"),
      value: 1
    },
    {
      label: t("edit_form.withdrawal"),
      value: 2
    }
  ])

  const fundMethodOptions = computed(() => [
    {
      label: t("edit_form.bank_transfer"),
      value: 1
    },
    {
      label: t("edit_form.qr_code"),
      value: 2
    },
    {
      label: t("edit_form.e_wallets"),
      value: 3
    },
    {
      label: t("edit_form.apple_pay"),
      value: 4
    },
    {
      label: t("edit_form.paypal"),
      value: 5
    }
  ])

  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>

<style scoped>
  .enable {
    width: 47%;
    border: 1px solid #c2c2ca;
    border-radius: 6px;
    padding-right: 20px;
  }
  .q-btn-group {
    box-shadow: none;
    border: 1px solid #6e39cb;
  }
  ::v-deep(.q-field__control) {
    padding-left: 10px;
    padding-top: 0;
    padding-bottom: 0;
  }
  .edit-input {
    border: 1px solid #666;
    border-radius: 5px;
    padding: 1px 1px;
  }
</style>
