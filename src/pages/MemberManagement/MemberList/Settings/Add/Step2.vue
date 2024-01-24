<template>
  <q-card class="no-shadow bg-transparent add_card">
    <q-card-section>
      <span class="q-ml-sm">{{ $t("common.tag_choice") }}</span>
      <div class="row q-col-gutter-md q-pt-xs" v-for="(item, index) in memberTag" :key="index">
        <div class="col-12">
          <q-checkbox v-model="item.check" :label="$t(`member_tag_type.${item.title}`)" color="main-color" />
        </div>
        <div class="col-12 q-pt-xs q-pb-xs q-flex">
          <div v-for="(children, menuIndex) in item.children" :key="menuIndex" class="q-mr-lg">
            <q-checkbox
              v-model="children.check"
              :label="$t(`table_header.${children.name}`) + menuIndex"
              color="main-color"
            />
          </div>
        </div>
      </div>
    </q-card-section>
    <q-card-section align="center">
      <q-btn color="main-color" outline @click="nextPrevStep(false)">{{ $t("btn.prev_step") }}</q-btn>
      <q-btn class="q-ml-md" color="main-color" @click="onSubmit">{{ $t("btn.next_step") }}</q-btn>
    </q-card-section>
  </q-card>
</template>

<script lang="ts" setup>
  import { onMounted, reactive } from "vue"
  import { useStepper } from "@/hook/useStepper"

  const { nextPrevStep } = useStepper()

  onMounted(() => {})
  const memberTag = reactive([
    {
      title: "deposit",
      check: false,
      children: [
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false }
      ]
    },
    {
      title: "withdraw",
      check: false,
      children: [
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false }
      ]
    },
    {
      title: "betting",
      check: false,
      children: [
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false },
        { name: "tag", check: false }
      ]
    }
  ])
  function onSubmit() {
    // 檢查欄位規則，不符合則return掉

    nextPrevStep(true)
  }
</script>
