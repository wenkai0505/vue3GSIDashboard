<template>
  <!-- 这里是 dynamicComponent 组件的模板 -->
  <component :is="resolvedComponent" v-bind="$attrs" :value="value" @input="updateValue" :name="name" />
</template>

<script>
import { markRaw } from 'vue';

export default {
  props: {
    componentName: String,
    value: [String, Number, Boolean, Array, Object],
    name: String
  },
  data() {
    return {
      resolvedComponent: null
    };
  },
  created() {
    this.loadComponent();
  },
  watch: {
    componentName() {
      this.loadComponent();
    }
  },
  methods: {
    updateValue(newValue) {
      this.$emit("input", newValue);
    },
    async loadComponent() {
      try {
        console.log(`load component '${this.componentName}':`);
        const module = await import(`./selects/${this.componentName}.vue`);
        this.resolvedComponent = markRaw(module.default || module);
      } catch (error) {
        console.error(`Failed to load component '${this.componentName}':`, error);
      }
    }
  }
};
</script>
