# Initial Plus NYY — a Typecho theme

**A maintained continuation of the Initial Plus theme for Typecho, brought up to Typecho 1.3.0.**

Initial Plus had not been updated since 2021–2022 and could not run correctly on Typecho 1.3.0. This fork fixes what broke and adds a few things that were missing. It is a **derivative work**, not an original theme — see [Credits and licensing](#credits-and-licensing).

**English** · [中文](README.zh-CN.md)

---

## Lineage

```
jielive/initial   →   Initial Plus (阵雨兄, blog.alttt.com)   →   this repo
   (2023, stopped)        (2021–2022, stopped)                      (maintained)
```

Upstream attribution is kept in the source file headers (`@author 阵雨兄`, `@link http://blog.alttt.com/`).

> **On the use of AI:** DeepSeek assisted with the original fixes, which were reviewed by hand. Later changes are described in the update notes.

---

## Compatibility

Version 3.7.7 was tested locally with Typecho 1.3.0 and TypeRenew 1.6.2 on PHP 8.4. The theme ships with its front-end dependencies and needs no build step or Node.js installation.

---

## Install

1. Download `Initial-Plus-NYY-v3.7.7.zip` from [GitHub Releases](https://github.com/MCNYY117/Initial-Plus-NYY-Typecho-theme/releases/latest). Extract it and upload the entire `initial_plus` folder to `usr/themes/`. Keep the folder name because some resource paths are fixed.
2. Under **Console → Appearance**, activate Initial Plus NYY and open the theme options.
3. To protect part of a post, upload `plugins/PartiallyPassword` to `usr/plugins/` and enable it. Set a password in the post editor and wrap the protected text in `[password]…[/password]`. Check the result in a signed-out browser before publishing. Install the optional `Sticky` plugin the same way to pin posts.

**Upgrading**

Back up your theme, plugins and local overrides, especially `img/avatar-user-*.webp`. After updating the theme, sync `jscss/` to any external asset host and clear its cache. TypeRenew sites running the previously bundled 2.0.2 plugin should also update `PartiallyPassword`. Compare local customizations before replacing any plugin files.

### Weather and music

Open **天气、音乐与页脚** in the theme options.

- **Weather** follows the music switch by default. You can enable or disable it independently. The navbar shows current conditions. The side button cycles between sun, rain, snow, fog and no effect. Selecting an effect pauses the five-minute rotation for that page. Fog drifts over the existing wallpaper.
- **Weather services** run in the visitor's browser. When enabled, the browser contacts `myip.ipip.net` to estimate the city and `wttr.in` for current conditions. Turning weather off disables both requests.
- **Music** takes one audio URL per line. Choose sequential or shuffle playback and a volume from 0 to 100. Zero mutes the player. With autoplay enabled, the player tries on page load and retries on the first click or keypress if the browser blocks playback. With autoplay disabled, use the player button. Enable both Ajax paging and site-wide Pjax to keep playing across pages.

### Local avatar overrides

To serve a registered user's avatar from your own site, place a WebP image at `initial_plus/img/avatar-user-<id>.webp`, replacing `<id>` with the Typecho user ID. The sidebar, comments, and whispers use the image for that account. Other accounts and visitors use the selected avatar provider, with a bundled placeholder if the image fails to load.

---

## Layout

```
initial_plus/              the theme itself — upload to usr/themes/
├── index.php              home / post list
├── archive.php            category, tag, date and search archives
├── post.php               single post
├── page.php               404.php  comments.php
├── page-archives.php      custom template: archives
├── page-links.php         custom template: links
├── page-whisper.php       custom template: whispers
├── category/photos.php    category template: photos (masonry gallery)
├── header.php  footer.php  sidebar.php
├── page-parts/            partials (post meta, etc.)
├── functions.php          theme options and all theme logic
├── shortcode.php          shortcode engine
├── qrcode.php             QR endpoints (including donation codes)
├── lib/                   bundled PHP libraries and data files
├── jscss/                 front-end assets (jQuery, Bootstrap, Fancybox, Prism, icon fonts — all vendored)
└── img/                   images
plugins/
├── PartiallyPassword/     partial post protection (by wuxianucw)
└── Sticky/                sticky posts (by willin kan)
```

---

## What this fork changed

### [v3.7.7](https://github.com/MCNYY117/Initial-Plus-NYY-Typecho-theme/releases/tag/v3.7.7) · December 30, 2026

- Added animated fog over the existing wallpaper, matching navbar and side-button icons, independent weather controls and support for reduced motion.
- Improved autoplay retries and handling of muted volume, empty playlists and manual pauses.
- Refined headings, lists, tables and shortcode buttons on small screens. Fixed the table of contents on TypeRenew, including anchor links and Pjax back navigation.
- Updated the bundled PartiallyPassword integration to 3.1.1 with support for both Typecho 1.3.0 and TypeRenew 1.6.2 password APIs.

### v3.7.6 · December 16, 2026

- Added local account avatars and a bundled fallback for unavailable avatar images.
- Fixed TypeRenew permalinks in the recent-post and recent-comment widgets and the “more” links for whispers and blogroll pages. Recent-comment links now point to the comment on its original page.

### Earlier changes

These are historical notes. See [Weather and music](#weather-and-music) for current settings.

1. **Fixed the appearance-settings select boxes**, which silently failed to save.
2. **Added Cravatar** as a selectable avatar provider.
3. **Background music plays on any click.** For cross-page playback, enable *Ajax paging* and *site-wide Pjax*.
4. **Weather in the navbar.**
5. **Dynamic weather background.**
6. **Weather and background are linked** — the background rotates every 5 minutes. The toggle lives with the background-music settings.
7. **Fixed the volume control**, now a 0–100 range.
8. **Fixed the encryption plugin**, including the way it was breaking Markdown in the post body.
9. **Reworked the appearance settings page**: added a section nav and a floating save button.
10. **Updated the ICP filing link** to `https://beian.miit.gov.cn`.
11. **Fixed how the admin editor page is reached** — served locally instead of over HTTPS, which errors in some setups.
12. **Added a field for the public-security filing number** (公安备案).

For a standalone version of the plugin, see [the author's site](https://ucw.moe/archives/typecho-partially-password.html).
For everything the original theme does, [read the upstream description](https://github.com/jielive/initial).

---

## Features

- Two skins (white / dark) with a cookie-remembered toggle
- Rounded styling, plus a custom-CSS field
- Sticky posts, breadcrumbs
- Section navigation and a floating save button in the theme options
- Pjax and Ajax "load more"
- Fancybox lightbox, lazy-loaded images, Prism syntax highlighting
- Configurable avatar providers, local account avatars, and a bundled fallback
- Sidebar widgets: visitor stats, site stats, whispers
- Standalone page templates: archives, links, whispers
- Social links (QQ, WeChat, Weibo, GitHub, Gitee, CSDN, Zhihu, Bilibili, Steam, …)
- WeChat and Alipay donation QR codes
- Background music player
- Live navbar weather with switchable sun, rain, snow and fog effects
- Click-to-pop text effect
- ICP and public-security filing numbers in the footer
- A shortcode set: buttons, panels, toggles, highlighted blocks, QR codes, WeChat

---

## Known issues

- **The theme directory cannot be renamed** — see the install note above.
- **`error_reporting(0)`** at the top of `functions.php` suppresses PHP errors site-wide. Comment it out while debugging.

---

## Credits and licensing

The [MIT LICENSE](LICENSE) in this repository covers **NYY's modifications on top of Initial Plus**.

This is a second-generation derivative:

```
jielive/initial → Initial Plus (阵雨兄) → this repository
```

Upstream authorship is preserved in the source file headers and in the [Lineage](#lineage) section above.

It is published as a personal, non-commercial project. **If you are the author or rights holder of any part of this project and you have any concern about it being published here, please [open an issue](https://github.com/MCNYY117/Initial-Plus-NYY-Typecho-theme/issues) and I will take it down.** See [NOTICE](NOTICE).

---

## Links

- Upstream `initial`: https://github.com/jielive/initial
- Initial Plus: http://blog.alttt.com
- The encryption plugin, standalone: https://ucw.moe/archives/typecho-partially-password.html
