<template>
  <div class="q-mt-md">
    <q-checkbox v-model="selectAll" :label="checkboxLabel" @update:model-value="toggleSelectAll" />
    <q-option-group v-model="groupValue" class="row" :options="groupOptions" type="checkbox" />
  </div>
</template>

<script lang="ts" setup>
  import { watch, ref, computed, watchEffect, toRefs, defineEmits } from "vue"
  import { QOptionGroupProps } from "quasar"
  import { useI18n } from "vue-i18n"

  type QOptionGroupOptions = QOptionGroupProps["options"]
  const props = defineProps({
    parentValue: {
      type: Array<any>,
      required: true,
      default: []
    },
    groupOptions: {
      type: Object as () => QOptionGroupOptions,
      required: true,
      default: []
    },
    selectAllLabel: {
      type: String,
      required: false,
      default: ""
    }
  })
  const { parentValue, groupOptions, selectAllLabel } = toRefs(props)
  const groupValue = ref(parentValue.value)
  const selectAll = ref(false)

  const { t } = useI18n()
  const checkboxLabel = computed(() => {
    if (selectAllLabel.value) {
      return selectAllLabel.value
    } else {
      return t("btn.select_all")
    }
  })

  const toggleSelectAll = (value: boolean) => {
    if (value) {
      groupValue.value = groupOptions.value?.map((e) => e.value) as Array<any>
    } else {
      groupValue.value = []
    }
  }

  const emit = defineEmits(["update:parentValue"])
  watch(parentValue, (newValue) => {
    groupValue.value = newValue
  })

  watch(groupValue, (newValue) => {
    emit("update:parentValue", newValue)
  })
  watchEffect(() => {
    const hasAllOptions = groupOptions.value?.every((e) => groupValue.value.includes(e.value))
    if (hasAllOptions) {
      selectAll.value = true
    } else {
      selectAll.value = false
    }
  })
</script>
