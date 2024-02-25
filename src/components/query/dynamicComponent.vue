<template>
  <!-- 这里是 dynamicComponent 组件的模板 -->
  <component :is="resolvedComponent" :value="value" @input="updateValue" :name="name" />
</template>

<script>
export default {
  props: {
    componentName: String, // 要渲染的组件名称
    value: [String, Number, Boolean, Array, Object], // 组件的值，这里假设是双向绑定的
    name: String // 组件的名称，用于表单提交等
  },
  data() {
    return {
      resolvedComponent: null // 用于保存动态加载后的组件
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
      // 当子组件发出 input 事件时，更新父组件的 value prop
      this.$emit("input", newValue);
    },
    async loadComponent() {
      try {
        console.log(`load component '${this.componentName}':`);
        const module = await import(`./selects/${this.componentName}.vue`);
        this.resolvedComponent = module.default || module; // 处理 ES Module 和 CommonJS 模块
      } catch (error) {
        console.error(`Failed to load component '${this.componentName}':`, error);
      }
    }
  }
};
</script>
