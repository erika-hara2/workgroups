import { ref } from "vue";
import { defineStore } from "pinia";
import type { WorkGroup } from "@/domain/workGroups";
import { workGroupsResponseInitialize } from "@/domain/workGroups";

const API_BASE = "http://localhost:3000/api/v2/staff";

export const useWorkGroupsStore = defineStore("workGroups", () => {
  const workGroups = ref<WorkGroup[]>(
    workGroupsResponseInitialize().workGroups,
  );
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  // APIから取得（検索条件付き）
  async function fetchWorkGroups(keyword?: string) {
    isLoading.value = true;
    error.value = null;

    try {
      const params = keyword ? `?keyword=${encodeURIComponent(keyword)}` : "";
      const res = await fetch(`${API_BASE}/work_groups${params}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      workGroups.value = data.workGroups ?? data;
    } catch (e) {
      console.error("Failed to fetch work groups:", e);
      error.value = e instanceof Error ? e.message : "取得に失敗しました";
      workGroups.value = [];
    } finally {
      isLoading.value = false;
    }
  }

  // 後方互換のため残す
  async function getWorkGroupsList() {
    await fetchWorkGroups();
  }

  return { workGroups, isLoading, error, fetchWorkGroups, getWorkGroupsList };
});
