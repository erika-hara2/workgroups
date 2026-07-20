export type SirupPaginatorProps = {
  /**
   * 総件数
   */
  totalRecords?: number;
  /**
   * ページあたりの表示件数
   */
  rows?: number;
  /**
   * 最初、最後のページに移動するボタンを表示するか
   */
  isShowFirstLastButton?: boolean;
  /**
   * 現在のページ番号
   */
  page?: number;
  /**
   * 単位
   */
  unitLabel?: string | undefined;
  /*
   * 最大表示ページ数
   */
  maxVisiblePage?: number;
};
