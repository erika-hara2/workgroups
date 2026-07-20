<template>
  <div class="flex min-h-screen min-w-[1280px] flex-col bg-gray-100">
    <main class="flex-1 min-h-0">
      <div class="mx-auto grid w-full max-w-[1200px] gap-y-4 px-8 pb-8 pt-4">
        <slot />
      </div>
    </main>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "CommonPageTemplate",
});
</script>
