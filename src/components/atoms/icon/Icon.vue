<script setup lang="ts">
import { iconVariants } from "./icon-variants";

import type { IconProps } from "./index";

withDefaults(defineProps<IconProps>(), { fill: false });
</script>

<template>
  <span :class="iconVariants({ fill })">
    {{ icon }}
  </span>
</template>
