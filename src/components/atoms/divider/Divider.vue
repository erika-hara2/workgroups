<script setup lang="ts">
import { dividerRootVariants } from "./divider-variants";

import type { DividerProps } from "./index";

withDefaults(defineProps<DividerProps>(), {
  emphasis: "middle",
  layout: "horizontal",
  type: "solid",
});
</script>

<template>
  <div
    :class="
      dividerRootVariants({
        layout,
        type,
        emphasis,
      })
    "
  />
</template>
