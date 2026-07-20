<script setup lang="ts">
import { computed } from "vue";

import { iconButtonRootVariants } from "../../../components/atoms/icon-button/icon-button-variants";
import Icon from "../../../components/atoms/icon/Icon.vue";

import type { IconButtonProps } from "../../../components/atoms/icon-button/index";

const props = withDefaults(defineProps<IconButtonProps>(), {
  severity: "primary",
  size: "normal",
  variant: "solid",
});

/** ボタンサイズに応じたスピナーサイズ（px） */
const spinnerSize = computed(() => {
  const sizeMap = { large: 24, normal: 20, small: 16 } as const;
  return sizeMap[props.size ?? "normal"];
});
</script>
<template>
  <button
    :disabled="disabled || loading"
    :class="
      iconButtonRootVariants({
        size,
        severity,
        variant,
      })
    "
  >
    <ProgressSpinner v-if="loading" :indeterminate="true" :size="spinnerSize" />
    <Icon v-else :icon="icon" />
  </button>
</template>
