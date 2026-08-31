# HyperFrames 验证说明

- 动画映射：46/46 个 GSAP tween 被识别，未跳过微动画。
- `inspect`：`ok: true`，无 error、无 warning。
- 23 条 `text_occluded` 为 5 个转场覆盖层在切换瞬间遮住旧场景文字，转场元素已使用 `data-layout-allow-occlusion` 标记，属于预期视觉行为。
- 13–15 秒的静止区间是商品矩阵的呼吸停留，用于让观众读取四类商品信息。
- 最终 MP4：H.264、1920×1080、30fps、24 秒，无音轨。
