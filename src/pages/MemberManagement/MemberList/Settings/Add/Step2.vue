<template>
  <q-card class="no-shadow bg-transparent add_card" style="width: 900px">
    <q-card-section>
      <span class="q-ml-sm">{{ $t("common.tag_choice") }}</span>
      <div class="row q-col-gutter-md q-pt-xs">
        <div class="col-12">
          <memberTagOption :parent-value="form.label" @update:labelValue="handelBlockTags" />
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
  import { onMounted, reactive, computed, defineEmits } from "vue"
  import { useStepper } from "@/hook/useStepper"
  import { useI18n } from "vue-i18n"
  import memberTagOption from "@/components/forms/memberTagOption.vue"

  const { nextPrevStep } = useStepper()
  const { t } = useI18n()
  const emits = defineEmits(["step2Submit"])
  const handelBlockTags = (value: []) => {
    form.label = value
  }
  const form: { label: number[] } = reactive({ label: [] })
  onMounted(() => {})

  function onSubmit() {
    emits("step2Submit", form.label)
  }
</script>
