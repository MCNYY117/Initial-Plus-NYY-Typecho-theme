# Initial Plus NYY —— Typecho 主题

[English](README.md) · **中文**

## 前言

Initial plus 主题由[阵雨兄](http://blog.alttt.com)在[initial](https://github.com/jielive/initial)主题的基础上设计，这款 Typecho 主题就此诞生！
然而，原 initial 主题于 2023 年停更，initial plus 也于 2021 至 2022 年间停止更新。两款主题均无法完美支持新版的 Typecho 1.3.0。为此，本博客在建站期间顺手修复了相关 Bug，如今的 Initial Plus NYY 也算是重获新生了。

早期修复主要由 DeepSeek 协助完成，代码经过人工审查。后续变更见下方更新说明。

## 兼容性

v3.7.7 已在 PHP 8.4 环境中对 Typecho 1.3.0 和 TypeRenew 1.6.2 做过本地渲染测试。前端资源随主题提供，安装时无需 Node.js 或构建工具。

## 演示

[NYY's Blogs - IT社畜](https://blog.nyyz.top)

## 安装

1. 从 [GitHub Releases](https://github.com/MCNYY117/Initial-Plus-NYY-Typecho-theme/releases/latest) 下载 `Initial-Plus-NYY-v3.7.7.zip`，解压后将整个 `initial_plus` 目录上传至 `usr/themes/`。保留目录名，部分资源使用固定路径。
2. 在后台的「控制台 → 外观」中启用 Initial Plus NYY，打开主题设置。
3. 需要文章局部加密时，将 `plugins/PartiallyPassword` 上传至 `usr/plugins/` 并启用。在文章中写入 `[password]受保护的内容[/password]`，同时设置文章内加密密码。发布前请在未登录的窗口中确认内容已隐藏。需要置顶时，按相同方式安装 `Sticky`。

**从旧版升级**　先备份主题、插件和自定义文件，尤其是 `img/avatar-user-*.webp`。覆盖主题后，使用外部静态资源地址的站点还需同步 `jscss/` 并刷新缓存。使用旧版 2.0.2 随附插件的 TypeRenew 站点请同步更新 `PartiallyPassword`。已自行修改该插件的站点请先比对差异，保留现有配置。

### 天气与音乐

在「外观设置 → 天气、音乐与页脚」中调整。

- **天气与动态背景** 默认跟随音乐开关，也可以独立开启或关闭。导航栏显示实况，右侧按钮可切换晴、雨、雪、雾或无特效。手动切换后，本页暂停每 5 分钟一次的轮换。雾层会在原壁纸上缓慢移动。
- **天气服务** 开启后，访客浏览器会访问 `myip.ipip.net` 估计所在城市，并向 `wttr.in` 查询天气。关闭天气后不发起这两项请求。
- **背景音乐** 选择顺序或随机播放，每行填写一个音频地址。音量可设为 0 至 100，0 表示静音。启用自动播放后，页面打开时会尝试播放。如果浏览器拦截，播放器会在首次点击或按键时重试。关闭自动播放后，需点击音乐按钮。跨页播放请同时开启 Ajax 翻页和全站 Pjax。

### 设置站内头像

如需为已注册账号使用站内头像，将 WebP 图片放到 `initial_plus/img/avatar-user-<id>.webp`，把 `<id>` 换成该账号的 Typecho 用户 ID。侧栏、评论和轻语会为该账号使用这张图片。其他账号和访客继续使用主题设置中的头像源，图片加载失败时会显示主题自带的默认头像。

## 目录结构

```
initial_plus/              主题本体（上传到 usr/themes/）
├── index.php              首页文章列表
├── archive.php            分类 / 标签 / 日期 / 搜索归档
├── post.php               单篇文章
├── page.php               独立页面
├── 404.php / comments.php
├── page-archives.php      自定义模板：归档
├── page-links.php         自定义模板：链接
├── page-whisper.php       自定义模板：轻语
├── category/photos.php    分类模板：photos（瀑布流相册）
├── header.php / footer.php / sidebar.php
├── page-parts/            局部模板（文章元信息等）
├── functions.php          主题选项与全部主题逻辑
├── shortcode.php          短代码引擎
├── qrcode.php             二维码接口（含打赏码）
├── lib/                   第三方 PHP 库与数据文件
├── jscss/                 前端资源（jQuery / Bootstrap / Fancybox / Prism / 图标字体，均已内置）
└── img/                   图片资源
plugins/                   可选插件
├── PartiallyPassword/     文章内加密（作者 wuxianucw）— 与主题捆绑
└── Sticky/                文章置顶（作者 willin kan）
```

## 更新说明

### [v3.7.7](https://github.com/MCNYY117/Initial-Plus-NYY-Typecho-theme/releases/tag/v3.7.7) · 2026-12-30

- 新增动态雾层、导航栏雾天图标和侧边切换图标。天气可以独立于音乐开启，支持系统的减少动态效果偏好。
- 调整自动播放的时机和浏览器拦截后的重试，修复静音、空歌单和手动暂停时的播放行为。
- 优化窄屏上的标题、列表、表格及短代码按钮，修复 TypeRenew 文章目录生成、页内跳转和 Pjax 返回时的目录状态。
- 随附的 PartiallyPassword 更新至 3.1.1 主题适配版，兼容 Typecho 1.3.0 和 TypeRenew 1.6.2 的密码接口。

### v3.7.6 · 2026-12-16

- 支持为站内账号配置本地头像，并在头像图片加载失败时显示默认图。
- 修复 TypeRenew 下「最新文章」「最近回复」以及轻语、友链的「更多」链接。最近回复现在可以跳到原文中的对应评论。

### 早期更新

以下是历史改动。当前版本的设置方式见[天气与音乐](#天气与音乐)。

1. 修复所有后台外观设置的选择框——从"更改不生效"修复为正常运作。
2. 将 Cravatar 加入可选头像源。
3. 背景音乐改为任意点击即可播放。如需跨页面播放，请开启"Ajax 翻页"和"全站 Pjax"。
4. 新增右上角天气信息。
5. 新增动态天气背景。
6. 实时天气信息可与背景联动，背景每 5 分钟自动切换一次。此功能的开关已整合至背景音乐播放的设置中。
7. 修复背景音乐播放音量，音量范围调整为 0–100。
8. 修复加密插件的正常运行，并解决其影响下文 Markdown 格式的问题。
9. 优化后端外观设置，新增导航栏和浮动保存设置按钮，方便定位和随时保存。
10. 修改备案链接为最新"https://beian.miit.gov.cn"
11. 修复后台编辑页的访问方式，从 https 访问改为本地文件方式访问。防止部分情况报错。
12. 增加公安备案外观设置，更方便的添加自己的公安备案信息。

Initial plus 主题中加密插件为随主题分发的适配版。如要单独下载插件，[请移步这里](https://ucw.moe/archives/typecho-partially-password.html)。

其他功能说明，[请移步原版主题介绍](https://github.com/jielive/initial)。

## 功能一览

- 双皮肤（white / dark），支持跟随 Cookie 记忆的暗色切换
- 圆角风格，可追加自定义 CSS
- 文章置顶、面包屑导航
- 后台设置页目录导航 + 悬浮保存按钮
- Pjax + Ajax「加载更多」
- Fancybox 灯箱、图片懒加载、Prism 代码高亮
- 可选头像源、站内账号头像和默认头像
- 侧边栏组件：访问统计、站点统计、轻语
- 独立页面模板：归档、链接、轻语
- 社交关注（QQ / 微信 / 微博 / GitHub / Gitee / CSDN / 知乎 / B站 / Steam 等）
- 微信、支付宝打赏二维码
- 背景音乐播放器
- 导航栏实时天气和动态背景，支持晴、雨、雪、雾及关闭特效
- 网页点击弹字特效
- ICP 备案 + 公安备案页脚
- 短代码集合：按钮、面板、折叠、高亮、二维码、微信等

## 已知问题

- **主题目录名不能改**：`functions.php` 中有几处路径硬编码为 `/usr/themes/initial_plus/lib/*.txt`。
- **`error_reporting(0)`** 在 `functions.php` 开头全局屏蔽了 PHP 错误，排查问题时建议临时注释掉。

## 许可证与署名

本仓库的 [MIT LICENSE](LICENSE) 覆盖的是 **NYY 在 Initial Plus 基础上所做的修改**。

本主题是**二次派生**作品 —— `jielive/initial` → 阵雨兄的 Initial Plus → 本仓库。
上游作者署名以文件头注释的形式保留在源码里（`@author 阵雨兄`、`@link http://blog.alttt.com/`）。

本项目作为个人非商业项目公开分享。
**如果你是本项目任何一部分的作者或权利人，且对它在 GitHub 上公开有任何异议，
请[提一个 issue](https://github.com/MCNYY117/Initial-Plus-NYY-Typecho-theme/issues) 告诉我，我会将项目删除。**
详见 [NOTICE](NOTICE)。

## 相关链接

- 上游 initial 主题：https://github.com/jielive/initial
- Initial Plus：http://blog.alttt.com
- 文章加密插件单独下载：https://ucw.moe/archives/typecho-partially-password.html
