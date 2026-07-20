export type ButtonProps = {
  /**
   * ボタンのテキスト
   */
  label?: string;
  /**
   * ボタンのサイズ
   */
  size?: 'small' | 'normal' | 'large';
  /**
   * ボタンのカラー
   */
  severity?: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'none';
  /**
   * ボタンのバリエーション
   */
  variant?: 'solid' | 'outline' | 'text';
  /**
   * ボタンを無効化
   */
  disabled?: boolean;
  /**
   * ローディング表示
   */
  loading?: boolean;
  /**
   * 左のアイコン
   * @see https://fonts.google.com/icons
   */
  leftIcon?: string;
  /**
   * 右のアイコン
   * @see https://fonts.google.com/icons
   */
  rightIcon?: string;
  /**
   * バッジのラベル
   */
  badgeLabel?: string;
};
