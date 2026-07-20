<script setup lang="ts">
/*
 * PrimeVue Buttonは使用しないため、
 * ネイティブの<button>に置き換えている。
 */

import {
  inputTextIconVariants,
  inputTextVariants,
} from "../../../components/atoms/input-text/input-text-variants";
import Icon from "../../../components/atoms/icon/Icon.vue";

import type { InputTextProps } from "../../../components/atoms/input-text/index";

withDefaults(defineProps<InputTextProps>(), {
  disabled: false,
  invalid: false,
  maxLength: 50,
  size: "normal",
});

defineOptions({
  inheritAttrs: false,
});

defineEmits<{
  /**
   * モデルの値が変更されたときに発火
   * */
  "update:modelValue": [value: string | null];
}>();

const model = defineModel<string | null>();
</script>

<template>
  <!-- NOTE: 幅指定のスタイリングも想定しclass属性をルートに転送-->
  <div :class="['relative inline-block w-full', $attrs?.class]">
    <Icon
      v-if="leftIcon"
      :icon="leftIcon"
      :class="inputTextIconVariants({ size, disabled, leftIcon: !!leftIcon })"
    />
    <input
      v-model="model"
      type="text"
      v-bind="$attrs"
      :disabled="disabled"
      :placeholder="placeholder"
      :maxlength="maxLength"
      :class="
        inputTextVariants({
          size,
          disabled,
          invalid,
          leftIcon: !!leftIcon,
          rightIcon: !!rightIcon,
        })
      "
      data-testid="input-text"
    />
    <Icon
      v-if="rightIcon"
      :icon="rightIcon"
      :class="inputTextIconVariants({ size, disabled, rightIcon: !!rightIcon })"
    />
  </div>
</template>
