import { ref, watch } from "vue";
import type { Memo, MemoInput } from "../domain/memo/types";

const STORAGE_KEY = "memo-app-data";

// メモデータをリアクティブに管理
const memos = ref<Memo[]>([]);

// LocalStorageから読み込み
const loadFromStorage = (): Memo[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

// LocalStorageに保存
const saveToStorage = (data: Memo[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

// 初期化
memos.value = loadFromStorage();

// 変更を監視して自動保存
watch(
  memos,
  (newMemos) => {
    saveToStorage(newMemos);
  },
  { deep: true },
);

export const useMemo = () => {
  // 全件取得（更新日時の降順）
  const getAll = (): Memo[] => {
    return [...memos.value].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  };

  // 新規作成
  const create = (input: MemoInput): Memo => {
    const now = new Date().toISOString();
    const newMemo: Memo = {
      id: crypto.randomUUID(),
      title: input.title,
      content: input.content,
      createdAt: now,
      updatedAt: now,
    };
    memos.value.push(newMemo);
    return newMemo;
  };

  // 更新
  const update = (id: string, input: Partial<MemoInput>): Memo | null => {
    const index = memos.value.findIndex((m) => m.id === id);
    if (index === -1) return null;

    const existing = memos.value[index];
    if (!existing) return null;

    const updated: Memo = {
      id: existing.id,
      title: input.title ?? existing.title,
      content: input.content ?? existing.content,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString(),
    };
    memos.value[index] = updated;
    return updated;
  };

  // 削除
  const remove = (id: string): boolean => {
    const index = memos.value.findIndex((m) => m.id === id);
    if (index === -1) return false;
    memos.value.splice(index, 1);
    return true;
  };

  return {
    memos,
    getAll,
    create,
    update,
    remove,
  };
};
