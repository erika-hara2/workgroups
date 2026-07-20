export type IconButtonProps = {
  /**
   * アイコン
   * @see https://fonts.google.com/icons
   */
  icon: string;
  /**
   * ボタンのサイズ
   */
  size?: 'small' | 'normal' | 'large';
  /**
   * ボタンのカラー
   */
  severity?: 'primary' | 'secondary' | 'danger';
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
};
