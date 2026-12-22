# 增加自己的主题风格

主题由两层组成：

- **光线模式**：已有的 `light` / `sunny` / `dark`，决定明暗基调。
- **主题风格**：`html[data-theme-style]` 上的风格 ID，在光线模式之上叠加配色、光影与装饰。

设置里的「主题风格」页面只读取注册表，不需要为每个新主题改页面或 store。

## 三步添加一个风格

以 `midnight` 为例：

1. 在 `themeStyles.ts` 的 `ThemeStyleId` 和 `THEME_STYLES` 中注册：

   ```ts
   export type ThemeStyleId = 'default' | 'christmas' | 'frost' | 'midnight'

   {
     id: 'midnight',
     titleKey: 'themeSetting.styles.midnight.name',
     textKey: 'themeSetting.styles.midnight.description',
     preview: {
       light: { canvas: '#f3f1fa', surface: '#fff', muted: '#ebe7f7', ink: '#2e2850', accent: '#6246b8', accentSoft: '#e7e0fd', secondary: '#8f78d8', glow: '#cbbdff' },
       sunny: { /* 同上或单独配色 */ },
       dark: { canvas: '#11101d', surface: '#19172b', muted: '#24213a', ink: '#ece9ff', accent: '#b8a4ff', accentSoft: '#302b52', secondary: '#7b6bc7', glow: '#a995ff' },
     },
   }
   ```

   卡片里的预览窗口直接使用这些 `preview` 颜色。

2. 新建 `theme-styles/midnight.scss`，按需覆盖令牌：

   ```scss
   :root[data-theme-style='midnight'].light,
   :root[data-theme-style='midnight'].sunny {
     --color-bg-canvas: #f3f1fa;
     --color-accent: #6246b8;
     --color-accent-soft: #e7e0fd;
     /* …其它 semantic / component 令牌 */
     --gallery-heading: #423575;
     --gallery-tab-bg: linear-gradient(150deg, #7862c9, #423278);
     /* …需要的话覆盖 gallery 令牌 */
   }

   :root[data-theme-style='midnight'].dark {
     --color-bg-canvas: #11101d;
     --color-accent: #b8a4ff;
     --color-accent-soft: #302b52;
     /* …深色变体 */
   }
   ```

   然后在 `theme-styles.scss` 里加一行 `@use './theme-styles/midnight';`。

3. 在 `locales/messages/*.json` 的 `themeSetting.styles` 下补齐 `midnight.name` 和 `midnight.description`。

## 可用令牌

- `themes/tokens/semantic.*.scss`：画布、表面、文字、边框、强调色、选中态等，优先覆盖这些。
- `themes/tokens/component.*.scss`：按钮、输入框、弹窗、编辑器等组件变量；多数引用语义令牌，少量带固定色值的变量可按需覆盖。
- `themes/gallery.scss`：桌面光影、移动端抽屉与灯箱的专属配色，例如 `--gallery-panel-bg`、`--gallery-frame-bg`、`--gallery-info-bg`、`--gallery-button-bg`。
- `themes/theme-styles/*.scss` 可参考内置的 `christmas.scss`（松绿 / 冬青红 / 暖金与飘雪）和 `frost.scss`（冰蓝 / 霜白与微光）。

## 注意

- 风格选择器写在基础 `:root.light` / `.dark` 之后，并使用 `data-theme-style` 提高优先级；不要修改原有模式文件。
- 如果想让 `sunny` 不播放原有暖阳落叶视频，在该风格的 `light, sunny` 规则里设置 `--sunny-video-opacity: 0; --sunny-glow-opacity: 0;`。
- 装饰层请使用 `pointer-events: none`，并在 `prefers-reduced-motion: reduce` 下停止动画。
- 首屏预设在 `web/index.html` 的内联脚本中也有一份模式/风格恢复逻辑；新增风格后记得把 ID 和浅/深背景色补进去，避免刷新时闪烁。
