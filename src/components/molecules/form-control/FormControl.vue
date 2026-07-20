<script setup lang="ts">
import { formControlBodyVariants } from "./form-control-variants";

import type { FormControlProps } from "./index";

withDefaults(defineProps<FormControlProps>(), {
  size: "full",
});
</script>

<template>
  <div class="grid gap-2">
    <div v-if="label" class="flex items-center gap-2">
      <label :for="labelFor" class="font-pro text-2 font-bold">
        {{ label }}
      </label>
    </div>

    <div :class="formControlBodyVariants({ size })">
      <slot />
    </div>
  </div>
</template>
