export type CardProps = {
  /**
   * サイズ
   * */
  size?: 'small' | 'normal';
  /**
   * タイトルのテキスト
   * */
  titleLabel?: string;
  /**
   * ヘッダーの下線の表示
   * */
  headerDivider?: boolean;
  /**
   * ボディ要素のパディングをなくす場合に使用
   * */
  bodyPaddingNone?: boolean;
};
