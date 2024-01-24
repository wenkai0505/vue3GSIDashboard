<template>
  <div>
    <div class="title-container q-mt-md row q-col-gutter-md items-center" v-if="title">
      <div class="text-subtitle2 text-bold">{{ title }}</div>
      <!-- TODO: 調整成radio -->
      <q-checkbox
        v-if="showSelecAllNextToTitle"
        v-model="selectAll"
        :label="checkboxLabel"
        @update:model-value="toggleSelectAll"
      />
    </div>
    <div class="q-mt-md">
      <q-checkbox
        v-if="!hideSelectAll"
        v-model="selectAll"
        :label="checkboxLabel"
        @update:model-value="toggleSelectAll"
      />
      <div class="row q-col-gutter-lg">
        <q-checkbox
          v-for="item in groupOptions"
          :key="item.value"
          v-model="groupValue"
          :label="item.label"
          :val="item.value"
          :class="{ 'button-style': itemButtonStyle }"
        />
      </div>
    </div>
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
    },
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
    },
    title: {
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

<style lang="scss" scoped>
  @import "../../css/_variable.sass";
  ::v-deep(.button-style) {
    .q-checkbox__inner {
      display: none;
    }
    .q-checkbox__label {
      border: 2px solid black;
      padding: 16px 32px;
      border-radius: 999px;
    }
    &[aria-checked="true"] {
      .q-checkbox__label {
        border-color: $mainColor;
        border-width: 3px;
      }
    }
  }
</style>
