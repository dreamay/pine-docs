## Reading experience

The blog directory starts expanded by category. The sidebar has one-click expand and collapse controls; post pages offer a section table of contents. The home page can display featured topics, pinned posts and recent updates.

## Local full-text search

Pine 1.3.2 adds local full-text search in the same input, covering Chinese and English titles, post contents and code, with snippets. Multiple whitespace-separated terms must match, and title matches rank higher. The generated public `pine-search.json` index is loaded when searching, not during the initial page load. If loading fails, title filtering still works; clearing the search restores the categories. No separate search service or API key is required.

```yaml
search_full_text: true
```

Full-text search is enabled by default. Set this to `false` to keep title-only filtering. To exclude the body of a public post from the full-text index, set `search: false` in its front matter; its title remains in the directory. This is not access control: the article HTML is still public.

## Light and dark appearance

Pine 1.3.2 adds an appearance button in the header. The first visit uses light mode; choose dark mode with the toggle. The browser remembers the choice for the current domain and Giscus follows the selected appearance. From 1.3.3 the appearance toggle is the rightmost header control, following the Pine badge. Its switching and preference behavior are unchanged.

```yaml
color_mode: true
```

Set the option to `false` to hide the toggle and force light mode. See the 1.3.2 release notes for further details.

## Back to top

Pine 1.3.1 introduced a floating back-to-top button. It appears on longer pages after scrolling, works on mobile and with the keyboard, and respects reduced-motion preferences.

```yaml
back_to_top: true
```

Disable it by setting the value to `false` in `_config.pine.yml`.

## Three interface languages

Since 1.3.0 Pine includes Simplified Chinese, Traditional Chinese and English. Edit the site's `_config.yml`:

```yaml
language: en
# language: zh-CN
# language: zh-TW
```

Common aliases such as `en-US`, `zh-Hant` and `zh-HK` resolve to built-in languages. Unknown languages fall back to Simplified Chinese. Hexo's priority list is also supported, e.g. `language: [en, zh-CN]`.

Built-in interface labels are translated; site titles, post content, category and tag names and custom descriptions remain unchanged. Leave custom title fields empty to use theme translations.

## Pageviews

Pageviews are off by default. Enable in `_config.pine.yml`:

```yaml
pageview:
  enable: true
```

The feature calls a third-party, Busuanzi-compatible counting service. Counts represent page visits rather than unique people; each domain is normally counted separately. On failure an unavailable notice is displayed and the article remains readable. No paid API key is needed and long-term service availability is not guaranteed.

## Sharing posts

Use the share button or copy the link at the bottom of an article. Browser-native capabilities and fallbacks use the configured canonical site URL.
