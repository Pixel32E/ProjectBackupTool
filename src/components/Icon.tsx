import type { ReactNode } from "react";

/** 界面中可用的图标名（语义化别名） */
export type IconName =
  | "folder"
  | "sliders"
  | "archive"
  | "restore"
  | "trash"
  | "send"
  | "edit"
  | "chevronDown"
  | "chevronRight"
  | "smartphone"
  | "close"
  | "minimize"
  | "maximize"
  | "restoreWindow"
  | "check"
  | "ban"
  | "checkCircle"
  | "alert"
  | "info";

/**
 * 24×24 画布上的实心剪影图标：一律用 fill 画块面，
 * 内部细节（槽位、感叹号等）用 evenodd 抠成负空间，随 currentColor 着色。
 */
const GLYPHS: Record<IconName, ReactNode> = {
  /** 文件夹：左侧带页签 */
  folder: (
    <path d="M3.4 8.3c0-1.3 1-2.3 2.3-2.3h3.5c.7 0 1.4.3 1.9.8l1.2 1.2c.2.2.5.3.8.3h5.2c1.3 0 2.3 1 2.3 2.3v7.4c0 1.3-1 2.3-2.3 2.3H5.7c-1.3 0-2.3-1-2.3-2.3Z" />
  ),
  /** 设置：两条滑块，旋钮凸出滑轨 */
  sliders: (
    <>
      <rect x="3.4" y="7.1" width="17.2" height="1.4" rx=".7" />
      <circle cx="8.6" cy="7.8" r="3.1" />
      <rect x="3.4" y="15.5" width="17.2" height="1.4" rx=".7" />
      <circle cx="15.4" cy="16.2" r="3.1" />
    </>
  ),
  /** 备份：带提手的收纳箱，把手开槽为负空间 */
  archive: (
    <>
      <rect x="3.4" y="4.8" width="17.2" height="3.4" rx="1.5" />
      <path
        fillRule="evenodd"
        d="M6.9 9.4h10.2a1.9 1.9 0 0 1 1.9 1.9v6.9a1.9 1.9 0 0 1-1.9 1.9H6.9A1.9 1.9 0 0 1 5 18.2v-6.9a1.9 1.9 0 0 1 1.9-1.9Zm2.5 3.4v1.9h5.2v-1.9Z"
      />
    </>
  ),
  /** 恢复：逆时针开口圆环 + 箭头 */
  restore: (
    <>
      <path d="M15.6 6.2A7.2 7.2 0 1 1 12 5.2v2.8A4.4 4.4 0 1 0 14.2 8.6Z" />
      <path d="M12 4.2 5.2 6.6 12 9Z" />
    </>
  ),
  /** 删除：垃圾桶，两条竖槽为负空间 */
  trash: (
    <>
      <rect x="9.3" y="3.2" width="5.4" height="1.9" rx=".95" />
      <rect x="4.2" y="5.5" width="15.6" height="1.9" rx=".95" />
      <path
        fillRule="evenodd"
        d="M5.9 8.7h12.2v9.5a2.2 2.2 0 0 1-2.2 2.2H8.1a2.2 2.2 0 0 1-2.2-2.2Zm3.95 2.5a.8.8 0 0 1 .8.8v5.4a.8.8 0 0 1-1.6 0v-5.4a.8.8 0 0 1 .8-.8Zm4.3 0a.8.8 0 0 1 .8.8v5.4a.8.8 0 0 1-1.6 0v-5.4a.8.8 0 0 1 .8-.8Z"
      />
    </>
  ),
  /** 发送：纸飞机 */
  send: <path d="M3.2 20.2 21 12 3.2 3.8v6.1l9.6 2.1-9.6 2.1Z" />,
  /** 编辑：笔 */
  edit: (
    <path d="M3.6 16.9V20.4h3.5L17.5 10l-3.5-3.5Zm16.6-9.6a.9.9 0 0 0 0-1.3l-2.2-2.2a.9.9 0 0 0-1.3 0l-1.7 1.7 3.5 3.5Z" />
  ),
  /** 展开箭头（向下） */
  chevronDown: (
    <path
      d="M5.8 9.6 12 15.8 18.2 9.6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  /** 展开箭头（向右） */
  chevronRight: (
    <path
      d="M9.6 5.8 15.8 12 9.6 18.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  /** 手机：屏幕与 Home 点为负空间 */
  smartphone: (
    <path
      fillRule="evenodd"
      d="M9.4 2.4h5.2a2.8 2.8 0 0 1 2.8 2.8v13.6a2.8 2.8 0 0 1-2.8 2.8H9.4a2.8 2.8 0 0 1-2.8-2.8V5.2a2.8 2.8 0 0 1 2.8-2.8Zm.4 3.4a1 1 0 0 0-1 1v8.4a1 1 0 0 0 1 1h4.4a1 1 0 0 0 1-1V6.8a1 1 0 0 0-1-1Zm2.2 11.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"
    />
  ),
  /** 关闭：两条直角交叉 */
  close: (
    <>
      <rect x="10.9" y="4.4" width="2.2" height="15.2" transform="rotate(45 12 12)" />
      <rect x="10.9" y="4.4" width="2.2" height="15.2" transform="rotate(-45 12 12)" />
    </>
  ),
  /** 最小化：窗口惯例的直角横杠 */
  minimize: <rect x="4.8" y="11.1" width="14.4" height="1.8" />,
  /** 最大化：直角方框，内部为负空间 */
  maximize: (
    <path fillRule="evenodd" d="M4.4 4.4h15.2v15.2H4.4Zm1.8 1.8h11.6v11.6H6.2Z" />
  ),
  /** 向下还原：前框 + 后框露出的右下角 */
  restoreWindow: (
    <>
      <path d="M15.4 8.6h4.4v11.2H8.6v-4.4h1.7v2.7h7.8V10.3h-2.7Z" />
      <path fillRule="evenodd" d="M4.2 4.2h11.2v11.2H4.2Zm1.7 1.7h7.8v7.8H5.9Z" />
    </>
  ),
  /** 勾选：实心对勾 */
  check: (
    <path d="M5.4 13.4 10.2 18.25 18.8 9.6 16.8 7.6 10.2 14.15 7.4 11.4Z" />
  ),
  /** 屏蔽：圆环 + 斜杠 */
  ban: (
    <>
      <path
        fillRule="evenodd"
        d="M12 3.4a8.6 8.6 0 1 1 0 17.2 8.6 8.6 0 0 1 0-17.2Zm0 2.2a6.4 6.4 0 1 0 0 12.8 6.4 6.4 0 0 0 0-12.8Z"
      />
      <rect x="10.9" y="3.4" width="2.2" height="17.2" rx="1.1" transform="rotate(45 12 12)" />
    </>
  ),
  /** 成功：圆底 + 对勾负空间 */
  checkCircle: (
    <path
      fillRule="evenodd"
      d="M12 3.2a8.8 8.8 0 1 1 0 17.6 8.8 8.8 0 0 1 0-17.6Zm-6.6 9.2 4.8 4.85 8.6-8.65-2-2-6.6 6.55-2.8-2.75Z"
    />
  ),
  /** 警告：三角 + 感叹号负空间 */
  alert: (
    <path
      fillRule="evenodd"
      d="M10.8 5c.6-1 2-1 2.6 0l7.6 13.4c.5.9-.2 2-1.2 2H4.2c-1 0-1.7-1.1-1.2-2Zm1.2 3.6a.9.9 0 0 0-.9.9v4.5a.9.9 0 0 0 1.8 0V9.5a.9.9 0 0 0-.9-.9Zm0 7a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z"
    />
  ),
  /** 提示：圆底 + i 负空间 */
  info: (
    <path
      fillRule="evenodd"
      d="M12 3.2a8.8 8.8 0 1 1 0 17.6 8.8 8.8 0 0 1 0-17.6Zm0 3.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Zm0 3.9a1 1 0 0 0-1 1v3.1a1 1 0 0 0 2 0v-3.1a1 1 0 0 0-1-1Z"
    />
  ),
};

export interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export default function Icon({ name, size = 18, className }: IconProps) {
  return (
    <span className={className ? `icon ${className}` : "icon"} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" focusable="false">
        {GLYPHS[name]}
      </svg>
    </span>
  );
}
