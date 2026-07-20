<script setup lang="ts">
/*
 * PrimeVue Buttonは使用しないため、
 * ネイティブの<button>に置き換えている。
 */
import {
  buttonRootVariants,
  buttonLabelVariants,
  buttonIconVariants,
  buttonLoadingIconVariants,
} from "./button-variants";

import type { ButtonProps } from "./index";

withDefaults(defineProps<ButtonProps>(), {
  severity: "primary",
  size: "normal",
  variant: "solid",
});
</script>

<template>
  <button
    :label="label"
    :disabled="disabled || loading"
    :loading="loading"
    :class="buttonRootVariants({ size, severity, variant })"
  >
    <ProgressSpinner
      v-if="loading"
      :class="buttonLoadingIconVariants({ size })"
    />

    <!-- SVGアイコン対応 -->
    <img
      v-if="leftIcon === 'reset'"
      src="@/assets/images/reset.svg"
      alt=""
      :class="buttonIconVariants({ size, loading })"
    />

    <img
      v-else-if="leftIcon === 'search'"
      src="@/assets/images/search.svg"
      alt=""
      :class="buttonIconVariants({ size, loading })"
    />

    <!-- 既存のMaterial Icon -->
    <Icon
      v-else-if="leftIcon"
      :icon="leftIcon"
      :class="buttonIconVariants({ size, loading })"
    />

    <span :class="buttonLabelVariants({ loading })">{{ label }}</span>

    <Icon
      v-if="rightIcon"
      :icon="rightIcon"
      :class="buttonIconVariants({ size, loading })"
    />
  </button>
</template>
