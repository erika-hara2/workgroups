import type { TooltipProps } from '../../atoms/tooltip/index';

export type FormControlProps = {
  /**
   * 入力要素のサイズ
   */
  size?: 'full' | '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /**
   * フォームコントロールのラベル
   */
  label?: string | undefined;
  /**
   * label 要素の for 属性
   */
  labelFor?: string;
  /**
   * 必須か
   */
  required?: boolean;
  /**
   * ヘルプ用ツールチップ
   */
  helpTooltip?: TooltipProps;
  /**
   * ヘルパーテキストの内容
   */
  helperText?: string;
  /**
   * ヘルパーテキストのid属性
   */
  helperTextId?: string;
  /**
   * エラーテキストの内容
   */
  errorText?: string;
  /**
   * エラーテキスト要素のid属性
   */
  errorTextId?: string;
};
