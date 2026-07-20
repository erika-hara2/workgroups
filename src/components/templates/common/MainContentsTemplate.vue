<template>
  <div>
    <h1 class="mb-4 text-xl font-bold">
      {{ pageTitle }}
    </h1>
    <Card :size="'normal'" :body-padding-none="true">
      <template v-if="headerControl" #headerControl>
        <slot name="headerControl" />
      </template>
      <slot />
      <template v-if="footerControl" #footer>
        <slot name="footerControl" />
      </template>
    </Card>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import { defineComponent } from "vue";

import Card from "@/components/organisms/card/Card.vue";

export default defineComponent({
  name: "CommonMainContentsTemplate",
  components: {
    Card,
  },
  props: {
    footerControl: {
      default: false,
      required: false,
      type: Boolean as PropType<boolean>,
    },
    headerControl: {
      default: false,
      required: false,
      type: Boolean as PropType<boolean>,
    },
    pageTitle: {
      required: true,
      type: String as PropType<string>,
    },
  },
});
</script>
