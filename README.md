# X/Twitter 用户备注脚本：2026 兼容修复版

这是 [pana 原版脚本](https://greasyfork.org/zh-CN/scripts/404587-x-twitter-add-notes-to-the-user) 的非官方社区维护版本，用于修复 X/Twitter 更新页面结构（包括 2026 年底全新重写的 `x-web` 前端架构与旧版 `responsive-web` 双端并行期）后，备注无法在主页、引用帖、悬浮卡片、用户列表和个人主页正常显示的问题。

> 本项目不会上传、收集或内置任何人的备注数据。备注仍由 Tampermonkey 保存在使用者自己的浏览器中。

## 安装

安装前需要浏览器已安装 [Tampermonkey](https://www.tampermonkey.net/)。

**[点击安装最新版](https://raw.githubusercontent.com/keziqicoze09-del/x-twitter-user-notes-fix/main/x-twitter-user-notes-fixed.user.js)**

如果你没有使用过原版，打开上面的链接并在 Tampermonkey 安装页面确认安装即可。

## 从原版或旧修复版升级并保留旧备注

最稳妥的方式是原位更新，不要先删除旧脚本，也不要同时启用两个副本。

1. 打开 Tampermonkey 的「管理面板 → 实用工具」，导出一份备份。
2. 在「已安装脚本」中打开原来的 `X(Twitter) - 为用户添加备注(别名/标签)`。
3. 复制[最新版源代码](https://raw.githubusercontent.com/keziqicoze09-del/x-twitter-user-notes-fix/main/x-twitter-user-notes-fixed.user.js)。
4. 回到原脚本编辑器，`Ctrl/Cmd + A` 全选替换，然后保存。
5. 确保只有这一份脚本启用，回到 X 后强制刷新页面。

修复版保留了原脚本的 `@name`、`@namespace` 和 `Note_Obj` 数据 ID（`myTwitterNote`），因此原位覆盖后会继续读取原来的 Tampermonkey 存储，无需手动搬运备注。

如果旧数据没有出现：

- 在 Tampermonkey 中打开脚本，检查「Storage/存储」标签是否仍有数据；
- 检查是否误装了两个脚本副本；
- 不要删除仍保存旧数据的脚本，必要时从备份恢复。

## 使用方法

- **个人主页：** 在“更多/关注”按钮附近点击蓝色编辑图标，添加、修改或删除备注。
- **悬浮用户卡片：** 鼠标停留在头像或用户名上，可在卡片中找到备注按钮。
- **主页时间线：** 已备注用户的别名/标签会显示在用户名旁边。
- **引用帖和 @提及：** 引用帖作者和正文中的账号提及也会显示对应备注。
- **推文工具栏按钮：** 可在脚本设置中选择是否在每条帖子下方显示备注按钮。
- **搜索与管理：** 使用页面上的备注搜索框或脚本管理界面查找已有备注。

## 更新日志

### v6.2.0.3（2026-12-24）—— 双架构兼容 X 全新 `x-web` 前端

2026 年 11–12 月起，X 逐步推送基于 TanStack Start + Relay + Base UI + XDS 的全新网页端（`x-web`），移除了 `#react-root` 以及几乎全部 `data-testid` 标记（`User-Name`、`UserName`、`userActions`、`tweetText`、`UserCell`、`HoverCard` 等）。本次更新实现**新旧两套 X 网页前端自动无缝兼容**：

- **移除 `#react-root` 强依赖：** 改为挂载并监听 `document.body`（过滤脚本自身 UI 变更），兼容无 `#react-root` 的 `x-web` 以及 Base UI Portal 浮层；
- **适配新版帖子与引用帖：** 识别 `[id$="-author"]`、`[data-anchor-to-hovered-child]` 与无悬浮卡片的移动端结构，将备注标签插在悬浮锚点之外、时间之前，并屏蔽 `.x-middot-group` 的多余分隔点 `·`；嵌套 `<article>` 引用帖与嵌套引用均自动独立处理；
- **适配新版个人主页：** 通过 `main` 内的 `h1` + 纯文本 `@handle` 识别资料页身份，通过 `/{handle}/photo` 同行操作区及关注/编辑资料按钮挂载备注图标（同时兼容自己个人主页的编辑资料按钮）；
- **适配新版悬浮卡片（Base UI Portal）：** 识别 `[data-base-ui-portal]` 中的用户卡片（排除菜单/弹窗/Tooltip），恢复悬浮卡片备注按钮与标签；
- **适配新版用户列表与右侧栏：** 识别 `[role="link"][data-href]` 人员行，兼容关注/粉丝列表、搜索用户、推荐关注及设置弹窗；
- **适配新版转帖与 `@提及`：** 支持 `-social` 转帖来源标注及 `div[dir="auto"][lang]` 正文中的 `@handle` 替换，并过滤 `/home`、`/explore` 等系统保留路径；
- **修复虚拟列表复用按钮串号：** 为工具栏按钮、悬浮卡片按钮补充用户 ID 绑定，列表节点回收复用时自动重绑目标账号；
- **兼容 Tailwind Preflight 样式重置：** 补齐 `Note_Obj` 弹窗按钮边框与标签字号/行高样式。

### v6.2.0.2（2026-08-09）

- 修复主页将显示名误识别成账号 ID 的问题；
- 适配 2026 年 8 月帖子工具栏 DOM；
- 修复个人主页备注按钮，并与 X 原生操作按钮对齐；
- 支持无内部链接的引用帖结构；
- 修复关注列表、推荐用户、弹窗和悬浮用户卡片；
- 支持 X 虚拟列表节点复用，滚动加载后仍会重新应用备注；
- 保留原有搜索、设置、导入导出和 WebDAV 能力。

## 隐私与分享

仓库中只有脚本代码，不包含维护者或使用者的私人备注。请只分享 `.user.js` 安装链接，不要公开分享自己导出的备注 JSON、Tampermonkey 备份或 WebDAV 配置。

## 验证

当前版本已在以下两类环境完成验证：

- **旧版 X（`responsive-web`）：** 实机页面验证主页时间线、个人主页、帖子详情、引用帖、用户列表与悬浮卡片；
- **新版 X（`x-web` 2026-12）：** 基于 2026 年 12 月真实 `x-web` DOM 快照完成全场景回归验证（桌面/移动端帖子、单层与多层引用帖、详情主帖、转帖来源、正文 `@提及`、个人主页/本人主页、用户列表/右侧栏、Base UI Portal 悬浮卡片、工具栏开关与虚拟列表复用）。

## 致谢与许可

- 原作者：[pana](https://greasyfork.org/zh-CN/users/193133-pana)
- 原脚本：[X(Twitter) - Add notes to the user](https://greasyfork.org/zh-CN/scripts/404587-x-twitter-add-notes-to-the-user)
- 2026 兼容维护：[chasepal](https://github.com/chasepal)

本项目按照 **GNU GPL v3.0 or later** 继续发布，详见 [LICENSE](./LICENSE)。
