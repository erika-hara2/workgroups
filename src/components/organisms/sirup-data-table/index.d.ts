export type DataTableBodyCellProps = {
  /*
   * テーブルのサイズ
   */
  size: 'small' | 'normal' | 'large';
  /*
   * セルのパディングをなしにするかどうか
   */
  isBodyPaddingNone?: boolean;
  /*
   * テーブルヘッダー配列
   */
  headers: DataTableHeader[];
  /*
   * テーブルヘッダーオブジェクト
   */
  header: DataTableHeader;
  /*
   * データ
   */
  record: DataTableBodyFlagOptional | DataTableBodyFlagRequired;
  /*
   * データのindex番号
   */
  recordIndex: number;
  /*
   * 詳細コンテンツを表示するか
   */
  isEnabledSideContents?: boolean;
  /*
   * td要素をクリック可能にするか
   */
  isClickableCell?: boolean;
  /*
   * ヘッダーをStickyにするか
   */
  isStickyHeader: boolean;
  /*
   * 横スクロール時Stickyで追従する要素の位置計算の関数
   */
  isStickyPosition: (index: number) => number | undefined;
  /*
   * ボディのカスタムクラス
   */
  bodyClass?: (columnKey: DataTableHeader['columnKey']) => void;
};

export type DataCellSlot = {
  [key: string]: (props: {
    data: DataTableBodyFlagOptional | DataTableBodyFlagRequired;
    index: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  }) => any;
};

export type DataTableBodyCheckboxCellProps = {
  /*
   * テーブルのサイズ
   */
  size?: 'small' | 'normal' | 'large';
  /*
   * 詳細コンテンツを表示するか
   */
  isEnabledSideContents?: boolean;
  /*
   * ヘッダーをStickyにするか
   */
  isStickyHeader?: boolean;
  /*
   * テーブルデータ
   */
  data: DataTableProps['data'];
  /*
   * チェックされたデータ
   */
  selectedValues?: DataTableProps['selectedValues'];
  /*
   * データ
   */
  record: DataTableBodyFlagOptional | DataTableBodyFlagRequired;
  /*
   * データのindex番号
   */
  recordIndex: number;
  /*
   * 横スクロール時のチェックボックスの位置計算の関数
   */
  isCheckboxPosition: () => number | undefined;
  /*
   * ボディのカスタムクラス
   */
  bodyClass?: (columnKey: DataTableHeader['columnKey']) => void;
};

export type DataTableBodyFlagRequired = {
  [key: string]: unknown;
  is_disabled: boolean;
};

export type DataTableBodyFlagOptional = {
  [key: string]: unknown;
  is_disabled?: boolean;
};

export type DataTableBaseProps = {
  /*
   * テーブルのサイズ
   */
  size?: 'small' | 'normal' | 'large';
  /*
   * セルのパディングをなしにするかどうか
   */
  isBodyPaddingNone?: boolean;
  /*
   * table-layoutをfixedにするかどうか
   */
  isTableLayoutFixed?: boolean;
  /*
   * 並べ替えを有効にするか
   */
  isDraggable?: boolean;
  /*
   * 単一ソートを有効にするか
   */
  isSort?: boolean;
  /*
   * 表示されているデータを全件選択可能にするか
   */
  isEnabledAllDataSelect?: boolean;
  /*
   * 横スクロールを有効化するか
   */
  isEnabledHorizontalScroll?: boolean;
  /*
   * 詳細コンテンツを表示するか
   */
  isEnabledSideContents?: boolean;
  /*
   * td要素をクリック可能にするか
   */
  isClickableCell?: boolean;
  /*
   * 親要素の横幅
   */
  containerWidth?: number;
  /*
   * テーブルヘッダー
   */
  headers: DataTableHeader[];
  /*
   * テーブルフッター
   */
  footers?: DataTableFooter[];
  /*
   * 表示されるデータがないときのタイトル
   */
  emptyTitle?: string;
  /*
   * 表示されるデータがないときのディスクリプション
   */
  emptyDescription?: string;
  /*
   * ヘッダーのカスタムクラス
   */
  headerClass?: (columnKey: DataTableHeader['columnKey']) => void;
  /*
   * ボディのカスタムクラス
   */
  bodyClass?: (columnKey: DataTableHeader['columnKey']) => void;
  /*
   * フッターのカスタムクラス
   */
  footerClass?: (columnKey: DataTableFooter['columnKey']) => void;
};

export type WithValidCheckbox = DataTableBaseProps & {
  /*
   * チェックボックスの有効化
   */
  isValidCheckbox?: true;
  /*
   * テーブルデータ
   */
  data: DataTableBodyFlagRequired[];
  /*
   * チェックされたデータ
   */
  selectedValues?: DataTableBodyFlagRequired[];
};

export type WithoutValidCheckbox = DataTableBaseProps & {
  /*
   * チェックボックスの有効化
   */
  isValidCheckbox?: boolean;
  /*
   * テーブルデータ
   */
  data: DataTableBodyFlagOptional[];
  /*
   * チェックされたデータ
   */
  selectedValues?: DataTableBodyFlagOptional[];
};

export type DataTableProps = WithValidCheckbox | WithoutValidCheckbox;

export interface DataTableFooter {
  /*
   * データと突合させるためのカラムキー
   */
  columnKey: string;
  /*
   * 表示ラベル
   */
  label: string;
  /*
   * table要素が横スクロールするとき、追従させるかどうか
   */
  isSticky?: boolean;
  /*
   * colspanを指定するときのセル結合の数
   */
  colspan?: number;
  /*
   * 上下の揃えの位置
   */
  justifyAlignment?: 'start' | 'center' | 'end' | 'between';
}

export type DataTableFooterProps = {
  /*
   * テーブルのサイズ
   */
  size: 'small' | 'normal' | 'large';
  /*
   * テーブルフッター
   */
  footers?: DataTableFooter[];
  /*
   * tbody要素のRef値
   */
  bodyTableRef: HTMLTableElement | null;
  /*
   * フッターのカスタムクラス
   */
  footerClass?: (columnKey: DataTableFooter['columnKey']) => void;
};

export type SortState = 'asc' | 'desc' | null;

export type DataTableHeader = {
  /*
   * データと突合させるためのカラムキー
   */
  columnKey: string;
  /*
   * 表示ラベル
   */
  label: string;
  /*
   * ラベルの左側に表示するアイコン
   */
  leftIcon?: string;
  /*
   * ラベルの右側に表示するアイコン
   */
  rightIcon?: string;
  /*
   * table要素が横スクロールするとき、追従させるかどうか
   */
  isSticky?: boolean;
  /*
   * colspanを指定するときのセル結合の数
   */
  colspan?: number;
  /*
   * rowspanを指定するときのセル結合の数
   */
  rowspan?: number;
  /*
   * 対象の列を選択可能とするかどうか
   */
  isColumnSelect?: boolean;
  /*
   * 上下の揃えの位置
   */
  justifyAlignment?: 'start' | 'center' | 'end' | 'between';
  /*
   * セルの横幅
   * tailwindcssのクラス名を割り当てる
   */
  width?: string;
  /*
   * セルの最小の横幅
   * tailwindcssのクラス名を割り当てる
   */
  minWidth?: string;
};

export type DataTableHeaderProps = {
  /*
   * テーブルのサイズ
   */
  size: 'small' | 'normal' | 'large';
  /*
   * 表示されているデータを全件選択可能にするか
   */
  isEnabledAllDataSelect?: boolean;
  /*
   * 並べ替えを有効にするか
   */
  isDraggable?: boolean;
  /*
   * ソートを有効にするか
   */
  isSort?: boolean;
  /*
   * チェックボックスの有効化
   */
  isValidCheckbox?: boolean;
  /*
   * テーブルヘッダー
   */
  headers: DataTableHeader[];
  /*
   * テーブルデータ
   */
  data: DataTableProps['data'];
  /*
   * チェックされたデータ
   */
  selectedValues?: DataTableProps['selectedValues'];
  /*
   * 横スクロール時のチェックボックスの位置計算の関数
   */
  isCheckboxPosition: () => number | undefined;
  /*
   * 横スクロール時Stickyで追従する要素の位置計算の関数
   */
  isStickyPosition: (index: number) => number | undefined;
  /*
   * ヘッダーをStickyにするか
   */
  isStickyHeader: boolean;
  /*
   * ヘッダーのカスタムクラス
   */
  headerClass?: (columnKey: DataTableHeader['columnKey']) => void;
};

export type DataTableHeaderCellProps = {
  /*
   * テーブルのサイズ
   */
  size: 'small' | 'normal' | 'large';
  /*
   * 表示されているデータを全件選択可能にするか
   */
  isEnabledAllDataSelect?: boolean;
  /*
   * ソートを有効にするか
   */
  isSort?: boolean;
  /*
   * テーブルヘッダー配列
   */
  headers: DataTableHeader[];
  /*
   * ヘッダー
   */
  header: DataTableHeader;
  /*
   * インデックス番号
   */
  index: number;
  /*
   * ヘッダーのカスタムクラス
   */
  headerClass?: (columnKey: DataTableHeader['columnKey']) => void;
  /*
   * 横スクロール時Stickyで追従する要素の位置計算の関数
   */
  isStickyPosition: (index: number) => number | undefined;
};

export type DataTableHeaderControlCellProps = {
  /*
   * テーブルのサイズ
   */
  size: 'small' | 'normal' | 'large';
  /*
   * 並べ替えを有効にするか
   */
  isDraggable?: boolean;
  /*
   * ヘッダーをStickyにするか
   */
  isStickyHeader?: boolean;
  /*
   * チェックボックスの有効化
   */
  isValidCheckbox?: boolean;
  /*
   * テーブルデータ
   */
  data: DataTableProps['data'];
  /*
   * チェックされたデータ
   */
  selectedValues?: DataTableProps['selectedValues'];
  /*
   * 横スクロール時のチェックボックスの位置計算の関数
   */
  isCheckboxPosition: () => number | undefined;
};
