import { useState } from "react";

import Icon from "./Icon";
import {
  closeSettings,
  revealPath,
  saveSettings,
  unblockProject,
  useAppState,
} from "../store/appStore";
import type { CompressionSettings } from "../lib/types";

const fallback: CompressionSettings = {
  block_size: "1MB",
  block_linked: true,
  content_checksum: true,
  block_checksum: false,
};

const blockSizes = [
  { value: "64KB", label: "64 KB" },
  { value: "256KB", label: "256 KB" },
  { value: "1MB", label: "1 MB" },
  { value: "4MB", label: "4 MB" },
];

type Category = "compression" | "storage";

const categories: { id: Category; label: string }[] = [
  { id: "compression", label: "压缩" },
  { id: "storage", label: "存储" },
];

export default function SettingsDialog() {
  const state = useAppState();
  const [category, setCategory] = useState<Category>("compression");
  const [draft, setDraft] = useState<CompressionSettings>({
    ...fallback,
    ...(state.config?.compression ?? {}),
  });

  const patch = (values: Partial<CompressionSettings>) =>
    setDraft((current) => ({ ...current, ...values }));

  return (
    <div
      className="overlay overlay--settings"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeSettings();
      }}
    >
      <div className="dialog dialog--settings">
        <div className="settings-nav">
          <div className="settings-nav__title">设置</div>
          <nav className="settings-nav__list" aria-label="设置分类">
            {categories.map((item) => (
              <button
                key={item.id}
                className={`settings-nav__item${category === item.id ? " is-active" : ""}`}
                aria-current={category === item.id ? "page" : undefined}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="settings-main">
          <header className="settings-main__head">
            <h2 className="dialog__title">
              {categories.find((item) => item.id === category)?.label}
            </h2>
            <p className="dialog__message">
              {category === "compression"
                ? "压缩参数在下次备份时生效"
                : "备份文件与项目屏蔽列表"}
            </p>
          </header>

          <div className="settings-scroll">
            {category === "compression" ? (
              <>
                <section className="settings-section">
                  <h3 className="settings-label">压缩参数</h3>

                  <div className="setting">
                    <div className="setting__row">
                      <div className="setting__label">
                        <div className="setting__title">块大小</div>
                        <div className="setting__desc">LZ4 帧内单个数据块的容量，越大的块压缩率略高</div>
                      </div>
                      <div className="segment">
                        {blockSizes.map((option) => (
                          <button
                            key={option.value}
                            className={draft.block_size === option.value ? "is-active" : undefined}
                            onClick={() => patch({ block_size: option.value })}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="setting">
                    <div className="setting__row">
                      <div className="setting__label">
                        <div className="setting__title">块模式</div>
                        <div className="setting__desc">
                          链接块会引用前序块内容，压缩率更高；独立块便于按块随机读取
                        </div>
                      </div>
                      <div className="segment">
                        <button
                          className={draft.block_linked ? "is-active" : undefined}
                          onClick={() => patch({ block_linked: true })}
                        >
                          链接块
                        </button>
                        <button
                          className={!draft.block_linked ? "is-active" : undefined}
                          onClick={() => patch({ block_linked: false })}
                        >
                          独立块
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="setting">
                    <div className="setting__row">
                      <div className="setting__label">
                        <div className="setting__title">内容校验和</div>
                        <div className="setting__desc">解压时校验整体数据完整性</div>
                      </div>
                      <button
                        className={`switch${draft.content_checksum ? " is-on" : ""}`}
                        aria-pressed={draft.content_checksum}
                        onClick={() => patch({ content_checksum: !draft.content_checksum })}
                      />
                    </div>
                    <div className="settings-subdivider" />
                    <div className="setting__row">
                      <div className="setting__label">
                        <div className="setting__title">块校验和</div>
                        <div className="setting__desc">逐块校验，写入与读取开销更大</div>
                      </div>
                      <button
                        className={`switch${draft.block_checksum ? " is-on" : ""}`}
                        aria-pressed={draft.block_checksum}
                        onClick={() => patch({ block_checksum: !draft.block_checksum })}
                      />
                    </div>
                  </div>
                </section>
              </>
            ) : (
              <>
                <section className="settings-section">
                  <h3 className="settings-label">备份目录</h3>
                  <div className="setting">
                    <div className="setting__row">
                      <div className="setting__label">
                        <div className="setting__title">输出位置</div>
                        <div className="setting__desc">备份文件写入「文档\Projects-Backup」</div>
                      </div>
                    </div>
                    <div className="pathbox settings-path">
                      <Icon name="folder" size={14} />
                      <span className="pathbox__value" title={state.backupFolder}>
                        {state.backupFolder || "尚未创建"}
                      </span>
                      <button className="btn btn--plain" onClick={() => void revealPath(state.backupFolder)}>
                        打开
                      </button>
                    </div>
                  </div>
                </section>

                <section className="settings-section">
                  <h3 className="settings-label">屏蔽的项目</h3>
                  <div className="setting">
                    <div className="setting__row">
                      <div className="setting__label">
                        <div className="setting__title">黑名单</div>
                        <div className="setting__desc">在项目列表右键可屏蔽文件夹，取消屏蔽后立即恢复显示</div>
                      </div>
                      <span className="chip">{state.blocked.length} 项</span>
                    </div>

                    {state.blocked.length ? (
                      <div className="blocklist">
                        {state.blocked.map((path) => (
                          <div key={path} className="blockrow">
                            <Icon name="ban" size={14} />
                            <span className="blockrow__value" title={path}>
                              {path}
                            </span>
                            <button className="btn btn--plain" onClick={() => void unblockProject(path)}>
                              取消屏蔽
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="setting__desc settings-note">暂无屏蔽的项目</p>
                    )}
                  </div>
                </section>
              </>
            )}
          </div>

          <div className="dialog__footer">
            <button className="btn btn--ghost" onClick={closeSettings}>
              取消
            </button>
            <button className="btn btn--accent" onClick={() => void saveSettings(draft)}>
              保存设置
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
