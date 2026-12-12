import type { ReactNode } from "react";

/** 项目标签剪影图标名：与 PROJECT_TAGS 的 id 一一对应，另加 all 表示「全部」 */
export type TagIconName = "all" | "android" | "web" | "linux" | "windows";

/** 标签 id → 图标名；空值或未知 id 回退到「全部」 */
export function tagIconNameOf(id: string | null): TagIconName {
  switch (id) {
    case "android":
    case "web":
    case "linux":
    case "windows":
      return id;
    default:
      return "all";
  }
}

/**
 * 24×24 画布上的实心剪影：只画轮廓内的实块，
 * 眼睛、大陆、层间缝隙等细节全部用负空间（evenodd）抠出，不描边。
 */
const GLYPHS: Record<TagIconName, ReactNode> = {
  /** 全部：三层叠放的菱形，表示标签集合 */
  all: (
    <>
      <path d="M12 2.9 21 7.1 12 11.3 3 7.1Z" />
      <path d="M3 10.4 12 14.6 21 10.4v2.1L12 16.7 3 12.5Z" />
      <path d="M3 14.8 12 19 21 14.8v2.1L12 21.1 3 16.9Z" />
    </>
  ),
  /** Android：圆头机器人，眼睛为镂空 */
  android: (
    <>
      <path
        fillRule="evenodd"
        d="M12 5.4a6.2 6.2 0 0 1 6.2 6.2H5.8A6.2 6.2 0 0 1 12 5.4Zm-2.4 2.45a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Zm4.8 0a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Z"
      />
      <path d="M7.7 13h8.6a1.7 1.7 0 0 1 1.7 1.7v3.9a1.7 1.7 0 0 1-1.7 1.7H7.7A1.7 1.7 0 0 1 6 18.6v-3.9A1.7 1.7 0 0 1 7.7 13Z" />
      <path d="M3.9 13.3a.9.9 0 0 1 .9.9v3.7a.9.9 0 0 1-.9.9.9.9 0 0 1-.9-.9v-3.7a.9.9 0 0 1 .9-.9Z" />
      <path d="M20.1 13.3a.9.9 0 0 1 .9.9v3.7a.9.9 0 0 1-.9.9.9.9 0 0 1-.9-.9v-3.7a.9.9 0 0 1 .9-.9Z" />
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M7.9 7.3 6.3 4.6" />
        <path d="M16.1 7.3 17.7 4.6" />
      </g>
    </>
  ),
  /** Web：地球，经纬线为镂空 */
  web: (
    <path
      fillRule="evenodd"
      d="M12 3.3a8.7 8.7 0 1 1 0 17.4 8.7 8.7 0 0 1 0-17.4Zm0 0a4 8.7 0 1 1 0 17.4 4 8.7 0 0 1 0-17.4Zm0 1.1a2.9 8.7 0 1 1 0 15.2 2.9 8.7 0 0 1 0-15.2ZM3.6 12c1.3-.6 3-.6 4.3 0-1.3.6-3 .6-4.3 0Zm12.5 0c1.3-.6 3-.6 4.3 0-1.3.6-3 .6-4.3 0Z"
    />
  ),
  /** Linux：企鹅，眼睛与喙为镂空 */
  linux: (
    <path
      fillRule="evenodd"
      d="M12 2.7a4.2 4.2 0 0 1 4.2 4.2c0 1.4-.4 2.5-1.1 3.3 2.3 1.7 3.5 4.1 3.5 6.5 0 2.2-1.1 3.8-3.2 4.5.9.3 1.4 1 1.2 1.6-.2.7-1.3 1-2.6.7-1-.2-1.6-.7-1.6-1.3h-1.2c0 .6-.6 1.1-1.6 1.3-1.3.3-2.4 0-2.6-.7-.2-.6.3-1.3 1.2-1.6-2.1-.7-3.2-2.3-3.2-4.5 0-2.4 1.2-4.8 3.5-6.5-.7-.8-1.1-1.9-1.1-3.3A4.2 4.2 0 0 1 12 2.7Zm-2.3 4.6a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Zm4.6 0a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Zm-.4 3.1 2.2 1.9c.6.5.3 1.4-.5 1.4h-3.4c-.8 0-1.1-.9-.5-1.4Z"
    />
  ),
  /** Windows：四格窗，缝隙为镂空 */
  windows: (
    <>
      <path d="M3.3 3.3h8v8h-8Z" />
      <path d="M12.7 3.3h8v8h-8Z" />
      <path d="M3.3 12.7h8v8h-8Z" />
      <path d="M12.7 12.7h8v8h-8Z" />
    </>
  ),
};

export interface TagIconProps {
  name: TagIconName;
  size?: number;
  className?: string;
}

/** 标签剪影图标：随 currentColor 着色，尺寸与 Icon 组件一致 */
export default function TagIcon({ name, size = 16, className }: TagIconProps) {
  return (
    <span className={className ? `tagicon ${className}` : "tagicon"} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" focusable="false">
        {GLYPHS[name]}
      </svg>
    </span>
  );
}
