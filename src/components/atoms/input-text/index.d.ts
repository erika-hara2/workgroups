export type InputTextProps = {
  /**
   * 入力フォームのサイズ
   * */
  size?: 'small' | 'normal' | 'large';
  /**
   * エラー
   * */
  invalid?: boolean;
  /**
   * 入力を無効化
   * */
  disabled?: boolean;
  /**
   * プレイスホルダー
   * */
  placeholder?: string;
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
   * 入力文字数の最大値
   * */
  maxLength?: number;
};
