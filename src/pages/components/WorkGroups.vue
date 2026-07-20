<template>
  <CommonPageTemplate :breadcrumb="breadcrumbs">
    <WorkGroupsContainer />
  </CommonPageTemplate>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import CommonPageTemplate from "@/pages/components/templates/common/PageTemplate.vue";
import WorkGroupsContainer from "@/pages/containers/WorkGroups.vue";

// import type { BreadcrumbItem } from "kv2-com/component";

export default defineComponent({
  name: "WorkGroupsPage",
  components: {
    CommonPageTemplate,
    WorkGroupsContainer,
  },
  // setup() {
  //   const breadcrumbs: BreadcrumbItem[] = [
  //     { disabled: false, label: strings.top, url: "/" },
  //     { disabled: true, label: strings.work_group_list, url: "/groups" },
  //   ];

  //   return {
  //     breadcrumbs,
  //   };
  // },
});
</script>
