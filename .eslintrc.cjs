module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    "vue/setup-compiler-macros": true
  },
  root: true,
  parserOptions: {
    ecmaVersion: 13,
    parser: "@typescript-eslint/parser",
    sourceType: "module",
    ecmaFeatures: {
      modules: true,
      jsx: true
    },
    requireConfigFile: false
  },
  extends: [
    "plugin:vue/vue3-essential",
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:vue/vue3-recommended",
    "plugin:prettier/recommended",
    "eslint-config-prettier",
    "plugin:quasar/legacy"
  ],
  plugins: ["vue", "@typescript-eslint", "prettier", "quasar"],
  globals: {
    ga: "readonly", // Google Analytics
    cordova: "readonly",
    __statics: "readonly",
    __QUASAR_SSR__: "readonly",
    __QUASAR_SSR_SERVER__: "readonly",
    __QUASAR_SSR_CLIENT__: "readonly",
    __QUASAR_SSR_PWA__: "readonly",
    process: "readonly",
    Capacitor: "readonly",
    chrome: "readonly",
    defineProps: "readonly",
    defineEmits: "readonly",
    defineExpose: "readonly",
    withDefaults: "readonly"
  },

  // add your custom rules here
  rules: {
    semi: ["warn", "never"], // 禁止尾部使用分号
    "no-console": process.env.VITE_NODE_ENV === "production" ? "warn" : "off", // 禁止出现console
    "no-debugger": process.env.VITE_NODE_ENV === "production" ? "warn" : "off", // 禁止出现debugger
    "no-duplicate-case": "warn", // 禁止出现重复case
    "no-empty": "warn", // 禁止出现空语句块
    "no-extra-parens": "off", // 禁止不必要的括号
    "no-func-assign": "warn", // 禁止对Function声明重新赋值
    "no-unreachable": "warn", // 禁止出现[return|throw]之后的代码块
    "no-else-return": "warn", // 禁止if语句中return语句之后有else块
    "no-empty-function": "off", // 禁止出现空的函数块
    "no-lone-blocks": "warn", // 禁用不必要的嵌套块
    "no-multi-spaces": "warn", // 禁止使用多个空格
    "no-redeclare": "warn", // 禁止多次声明同一变量
    "no-return-assign": "warn", // 禁止在return语句中使用赋值语句
    "no-return-await": "off", // 禁用不必要的[return/await]
    "no-self-compare": "warn", // 禁止自身比较表达式
    "no-useless-catch": "warn", // 禁止不必要的catch子句
    "no-useless-return": "warn", // 禁止不必要的return语句
    "no-mixed-spaces-and-tabs": "warn", // 禁止空格和tab的混合缩进
    "no-multiple-empty-lines": "warn", // 禁止出现多行空行
    "no-trailing-spaces": "warn", // 禁止一行结束后面不要有空格
    "no-useless-call": "warn", // 禁止不必要的.call()和.apply()
    "no-var": "warn", // 禁止出现var用let和const代替
    "no-delete-var": "off", // 允许出现delete变量的使用
    "no-shadow": "off", // 允许变量声明与外层作用域的变量同名
    "dot-notation": "warn", // 要求尽可能地使用点号
    "default-case": "off", // 要求switch语句中有default分支
    eqeqeq: "warn", // 要求使用 === 和 !==
    curly: "warn", // 要求所有控制语句使用一致的括号风格
    "space-before-blocks": "warn", // 要求在块之前使用一致的空格
    "space-in-parens": "warn", // 要求在圆括号内使用一致的空格
    "space-infix-ops": "warn", // 要求操作符周围有空格
    "space-unary-ops": "warn", // 要求在一元操作符前后使用一致的空格
    "switch-colon-spacing": "warn", // 要求在switch的冒号左右有空格
    "arrow-spacing": "warn", // 要求箭头函数的箭头前后使用一致的空格
    "array-bracket-spacing": "warn", // 要求数组方括号中使用一致的空格
    "brace-style": "warn", // 要求在代码块中使用一致的大括号风格
    camelcase: "off", // 要求使用骆驼拼写法命名约定
    // indent: ["warn", 4], // 要求使用JS一致缩进4个空格
    // "max-depth": ["warn", 4], // 要求可嵌套的块的最大深度4
    "max-statements": ["warn", 300], // 要求函数块最多允许的的语句数量
    // "max-nested-callbacks": ["warn", 3], // 要求回调函数最大嵌套深度3
    "max-statements-per-line": ["warn", { max: 1 }], // 要求每一行中所允许的最大语句数量
    // quotes: ["warn", "single", "avoid-escape"], // 要求统一使用单引号符号
    "vue/require-default-prop": 0, // 关闭属性参数必须默认值
    "vue/singleline-html-element-content-newline": 0, // 关闭单行元素必须换行符
    "vue/multiline-html-element-content-newline": 0, // 关闭多行元素必须换行符
    // 要求每一行标签的最大属性不超五个
    "vue/max-attributes-per-line": ["warn", { singleline: 5 }],
    // 要求html标签的缩进为需要4个空格
    "vue/html-indent": [
      "error",
      2,
      {
        attribute: 1,
        baseIndent: 1,
        closeBracket: 0,
        alignAttributesVertically: true,
        ignores: []
      }
    ],
    // 取消关闭标签不能自闭合的限制设置
    "vue/html-self-closing": [
      "error",
      {
        html: {
          void: "always",
          normal: "never",
          component: "always"
        },
        svg: "always",
        math: "always"
      }
    ],
    "@typescript-eslint/no-unused-vars": 0,
    "@typescript-eslint/no-var-requires": 0,
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-explicit-any": "off",
    "@typescript-eslint/no-extra-semi": 0,
    "@typescript-eslint/no-empty-function": 0,
    "vue/multi-word-component-names": 0,
    "vue/first-attribute-linebreak": 0,
    "vue/no-child-content": 0,
    "vue/no-expose-after-await": 0,
    "vue/no-reserved-props": 0,
    "vue/no-v-text-v-html-on-component": 0,
    "vue/prefer-import-from-vue": 0,
    "vue/valid-attribute-name": 0,
    "vue/require-explicit-emits": 0,
    "no-async-promise-executor": 0,
    "vue/require-prop-types": 0,
    "vue/no-mutating-props": 0,
    "vue/max-attributes-per-line": 0,
    "no-irregular-whitespace": 0,
    "@typescript-eslint/no-this-alias": 0,
    "vue/no-template-shadow": 0,
    "vue/v-on-event-hyphenation": 0,
    "@typescript-eslint/no-non-null-assertion": 0,
    "prefer-const": "off",
    "@typescript-eslint/ban-types": 0
  },
  overrides: [
    {
      files: ["*.ts", "*.vue"],
      rules: {
        "no-undef": "off"
      }
    }
  ]
}
