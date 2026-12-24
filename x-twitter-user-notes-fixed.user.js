// ==UserScript==
// @name                X(Twitter) - Add notes to the user
// @name:zh-CN          X(Twitter) - 为用户添加备注(别名/标签)
// @name:zh-TW          X(Twitter) - 為使用者新增備註(別名/標籤)
// @namespace           https://greasyfork.org/zh-CN/users/193133-pana
// @homepage            https://greasyfork.org/zh-CN/users/193133-pana
// @website             https://github.com/keziqicoze09-del/x-twitter-user-notes-fix
// @supportURL          https://github.com/keziqicoze09-del/x-twitter-user-notes-fix/issues
// @source              https://greasyfork.org/zh-CN/scripts/404587-x-twitter-add-notes-to-the-user
// @icon                data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjI0cHgiIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAwIDI0IDI0IiBhcmlhLWxhYmVsbGVkYnk9Im5ld0ljb25UaXRsZSIgc3Ryb2tlPSJyZ2JhKDI5LDE2MSwyNDIsMS4wMCkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZmlsbD0ibm9uZSIgY29sb3I9InJnYmEoMjksMTYxLDI0MiwxLjAwKSI+IDx0aXRsZSBpZD0ibmV3SWNvblRpdGxlIj5OZXc8L3RpdGxlPiA8cGF0aCBkPSJNMTkgMTRWMjJIMi45OTk5N1Y0SDEzIi8+IDxwYXRoIGQ9Ik0xNy40NjA4IDQuMDM5MjFDMTguMjQxOCAzLjI1ODE3IDE5LjUwODIgMy4yNTgxNiAyMC4yODkyIDQuMDM5MjFMMjAuOTYwOCA0LjcxMDc5QzIxLjc0MTggNS40OTE4NCAyMS43NDE4IDYuNzU4MTcgMjAuOTYwOCA3LjUzOTIxTDExLjU4NTggMTYuOTE0MkMxMS4yMTA3IDE3LjI4OTMgMTAuNzAyIDE3LjUgMTAuMTcxNiAxNy41TDcuNSAxNy41TDcuNSAxNC44Mjg0QzcuNSAxNC4yOTggNy43MTA3MSAxMy43ODkzIDguMDg1NzkgMTMuNDE0MkwxNy40NjA4IDQuMDM5MjFaIi8+IDxwYXRoIGQ9Ik0xNi4yNSA1LjI1TDE5Ljc1IDguNzUiLz4gPC9zdmc+
// @version             6.2.0.3
// @description         Add notes (aliases/tags) for users to help identify and search, and support WebDAV sync
// @description:zh-CN   为用户添加备注(别名/标签)功能，以帮助识别和搜索，并支持 WebDAV 同步功能
// @description:zh-TW   為使用者新增備註(別名/標籤)功能，以幫助識別和搜尋，並支援 WebDAV 同步功能
// @author              pana (original), chasepal (2026 compatibility fix)
// @license             GNU General Public License v3.0 or later
// @compatible          chrome
// @compatible          firefox
// @match               *://x.com/*
// @match               *://*twitter.com/*
// @require             https://gcore.jsdelivr.net/gh/LightAPIs/greasy-fork-library@47d998f5f1e438fe137647b8735b1e17a77e4b69/Note_Obj.js
// @connect             *
// @noframes
// @grant               GM_info
// @grant               GM_getValue
// @grant               GM_setValue
// @grant               GM_deleteValue
// @grant               GM_listValues
// @grant               GM_openInTab
// @grant               GM_addStyle
// @grant               GM_xmlhttpRequest
// @grant               GM_registerMenuCommand
// @grant               GM_unregisterMenuCommand
// @grant               GM_addValueChangeListener
// @grant               GM_removeValueChangeListener
// @downloadURL         https://raw.githubusercontent.com/keziqicoze09-del/x-twitter-user-notes-fix/main/x-twitter-user-notes-fixed.user.js
// @updateURL           https://raw.githubusercontent.com/keziqicoze09-del/x-twitter-user-notes-fix/main/x-twitter-user-notes-fixed.meta.js
// ==/UserScript==

(function () {
  'use strict';
  // Dual-frontend compatibility update for both classic X (responsive-web) and
  // rebuilt X (x-web / TanStack Start + Base UI + XDS, Dec 2026). Keep @name,
  // @namespace, and Note_Obj's id unchanged so an in-place update keeps all notes.
  const UPDATED = '2026-12-24';
  const TWITTER_ICON = {
    NOTE_GRAY: 'url(data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjI0cHgiIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAwIDI0IDI0IiBhcmlhLWxhYmVsbGVkYnk9Im5ld0ljb25UaXRsZSIgc3Ryb2tlPSJyZ2IoMTAxLCAxMTksIDEzNCkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZmlsbD0ibm9uZSIgY29sb3I9InJnYigxMDEsIDExOSwgMTM0KSI+IDx0aXRsZSBpZD0ibmV3SWNvblRpdGxlIj5OZXc8L3RpdGxlPiA8cGF0aCBkPSJNMTkgMTRWMjJIMi45OTk5N1Y0SDEzIi8+IDxwYXRoIGQ9Ik0xNy40NjA4IDQuMDM5MjFDMTguMjQxOCAzLjI1ODE3IDE5LjUwODIgMy4yNTgxNiAyMC4yODkyIDQuMDM5MjFMMjAuOTYwOCA0LjcxMDc5QzIxLjc0MTggNS40OTE4NCAyMS43NDE4IDYuNzU4MTcgMjAuOTYwOCA3LjUzOTIxTDExLjU4NTggMTYuOTE0MkMxMS4yMTA3IDE3LjI4OTMgMTAuNzAyIDE3LjUgMTAuMTcxNiAxNy41TDcuNSAxNy41TDcuNSAxNC44Mjg0QzcuNSAxNC4yOTggNy43MTA3MSAxMy43ODkzIDguMDg1NzkgMTMuNDE0MkwxNy40NjA4IDQuMDM5MjFaIi8+IDxwYXRoIGQ9Ik0xNi4yNSA1LjI1TDE5Ljc1IDguNzUiLz4gPC9zdmc+)',
    NOTE_BLUE: 'url(data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjI0cHgiIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAwIDI0IDI0IiBhcmlhLWxhYmVsbGVkYnk9Im5ld0ljb25UaXRsZSIgc3Ryb2tlPSJyZ2JhKDI5LDE2MSwyNDIsMS4wMCkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgZmlsbD0ibm9uZSIgY29sb3I9InJnYmEoMjksMTYxLDI0MiwxLjAwKSI+IDx0aXRsZSBpZD0ibmV3SWNvblRpdGxlIj5OZXc8L3RpdGxlPiA8cGF0aCBkPSJNMTkgMTRWMjJIMi45OTk5N1Y0SDEzIi8+IDxwYXRoIGQ9Ik0xNy40NjA4IDQuMDM5MjFDMTguMjQxOCAzLjI1ODE3IDE5LjUwODIgMy4yNTgxNiAyMC4yODkyIDQuMDM5MjFMMjAuOTYwOCA0LjcxMDc5QzIxLjc0MTggNS40OTE4NCAyMS43NDE4IDYuNzU4MTcgMjAuOTYwOCA3LjUzOTIxTDExLjU4NTggMTYuOTE0MkMxMS4yMTA3IDE3LjI4OTMgMTAuNzAyIDE3LjUgMTAuMTcxNiAxNy41TDcuNSAxNy41TDcuNSAxNC44Mjg0QzcuNSAxNC4yOTggNy43MTA3MSAxMy43ODkzIDguMDg1NzkgMTMuNDE0MkwxNy40NjA4IDQuMDM5MjFaIi8+IDxwYXRoIGQ9Ik0xNi4yNSA1LjI1TDE5Ljc1IDguNzUiLz4gPC9zdmc+)'
  };
  const selector = {
    root: '#react-root',
    homepage: {
      article: 'article',
      userName: '[data-testid="User-Name"]',
      toolBar: ':scope [role="group"][id]',
      reprint: '[data-testid="socialContext"]',
      at: '[data-testid="tweetText"] a[href]'
    },
    userpage: {
      main: '[data-testid="UserName"]',
      actions: '[data-testid="userActions"], [data-testid="editProfileButton"]'
    },
    hover: {
      panel: '[data-testid="HoverCard"]',
      userAvatar: '[data-testid^="UserAvatar-Container-"]'
    },
    modal: {
      cell: '[aria-labelledby="modal-header"] [data-testid="UserCell"]',
      id: 'a[role="link"]',
      showName: 'a[role="link"] > div > [dir] > span'
    },
    follow: {
      cell: '[data-testid="cellInnerDiv"] [data-testid="UserCell"]',
      id: 'a[role="link"]',
      showName: 'a[role="link"] > div > [dir] > span'
    },
    rightRecommended: {
      cell: '[role="complementary"] [data-testid="UserCell"]',
      id: 'a[role="link"]',
      showName: 'a[role="link"] > div > [dir]'
    }
  };
  const nameSet = {
    blueTag: 'note-obj-twitter-blue-tag',
    noteBtn: 'note-obj-twitter-note-btn',
    panelBtn: 'note-obj-twitter-panel-btn',
    beforeFollowNoteBtn: 'note-obj-twitter-before-follow-note-btn',
    xwebProfileBtn: 'note-obj-twitter-xweb-profile-btn',
    baseToolBarBtn: 'note-obj-twitter-base-tool-bar-btn',
    commentToolBarBtn: 'note-obj-twitter-comment-tool-bar-btn'
  };
  const XUN_AUTHOR_ATTR = 'data-xun-author';
  const style = `
    .${nameSet.blueTag} {
      background-color: #3c81df;
      color: #fff;
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      margin-left: 4px;
      font-size: 12px;
      font-weight: 500;
      line-height: 1.2;
      border-radius: 50px;
      white-space: nowrap;
      flex-shrink: 0;
      vertical-align: middle;
    }
    .x-middot-group > .${nameSet.blueTag}::before,
    [${XUN_AUTHOR_ATTR}] > .${nameSet.blueTag}::before {
      content: none !important;
      display: none !important;
    }
    [${XUN_AUTHOR_ATTR}] > .${nameSet.blueTag} {
      align-self: center;
    }
    [${XUN_AUTHOR_ATTR}]:not(.x-middot-group) > .${nameSet.blueTag} {
      margin-inline-end: auto;
    }
    .${nameSet.noteBtn} {
      background-image: ${TWITTER_ICON.NOTE_GRAY};
      background-repeat: no-repeat;
      background-position: center;
      background-color: rgba(0, 0, 0, 0);
      border-bottom-left-radius: 9999px;
      border-bottom-right-radius: 9999px;
      border-top-left-radius: 9999px;
      border-top-right-radius: 9999px;
      transition-property: background-color, box-shadow;
      transition-duration: 0.2s;
      flex-shrink: 0;
    }
    .${nameSet.noteBtn}:hover {
      background-image: ${TWITTER_ICON.NOTE_BLUE};
      background-color: rgba(29, 161, 242, .1);
    }
    .${nameSet.panelBtn} {
      height: 32px;
      width: 32px;
      margin: 5px 0px 0px 6px;
      background-size: 24px auto;
      cursor: pointer !important;
      border-radius: 9999px;
      align-self: center;
    }
    .${nameSet.panelBtn}:hover::after {
      content: "";
      display: flex;
      position: relative;
      background-color: rgba(29, 161, 242, .1);
      width: 48px;
      height: 48px;
      top: -8px;
      left: -8px;
      border-radius: 99px;
    }
    .${nameSet.beforeFollowNoteBtn} {
      height: 36px;
      width: 36px;
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: relative;
      padding: 0;
      background-image: ${TWITTER_ICON.NOTE_BLUE};
      background-repeat: no-repeat;
      background-size: 19px auto;
      background-position: center;
      flex: 0 0 36px;
      margin: 0 8px 12px 0;
      cursor: pointer;
      border: 1px solid rgba(29, 161, 242, 1);
      border-bottom-left-radius: 9999px;
      border-bottom-right-radius: 9999px;
      border-top-left-radius: 9999px;
      border-top-right-radius: 9999px;
      background-color: rgba(0, 0, 0, 0);
      transition-property: background-color, box-shadow;
      transition-duration: 0.2s;
    }
    .${nameSet.beforeFollowNoteBtn}.${nameSet.xwebProfileBtn} {
      margin: 0 4px 0 0;
      align-self: center;
    }
    .${nameSet.beforeFollowNoteBtn}:hover {
      background-color: rgba(29, 161, 242, .1);
    }
    .${nameSet.baseToolBarBtn} {
      height: 20px;
      width: 20px;
      position: relative;
      background-size: 18px auto;
      border-radius: 9999px;
      margin: 0 8px;
      cursor: pointer;
      align-self: center;
    }
    .${nameSet.baseToolBarBtn}:hover::after {
      content: "";
      position: absolute;
      background-color: rgba(29, 161, 242, .1);
      width: 34px;
      height: 34px;
      top: -7px;
      left: -7px;
      border-radius: 99px;
      pointer-events: none;
    }
    .${nameSet.commentToolBarBtn} {
      height: 24px;
      width: 24px;
      position: relative;
      margin: 10px 0px 0px 12px;
      background-size: 24px auto;
      border-radius: 9999px;
      cursor: pointer;
    }
    .${nameSet.commentToolBarBtn}:hover::after {
      content: "";
      position: absolute;
      background-color: rgba(29, 161, 242, .1);
      width: 38px;
      height: 38px;
      top: -7px;
      left: -7px;
      border-radius: 99px;
      pointer-events: none;
    }
    ${selector.homepage.userName}, ${selector.modal.showName} {
      white-space: normal;
    }
    /* Defensive resets for Note_Obj dialogs under x-web Tailwind Preflight */
    .note-obj-add-frame-dialog button {
      text-align: center;
    }
    .note-obj-management-frame-tool button,
    .note-obj-group-frame-tool button,
    .note-obj-settings-frame-content-section button,
    .note-obj-settings-frame-footer button {
      border-width: 1px;
      border-style: solid;
    }
    .note-obj-management-frame-save-content,
    .note-obj-management-frame-cancel-content,
    .note-obj-group-frame-save-content,
    .note-obj-group-frame-cancel-content {
      font-size: 12px;
    }`;
  const noteObj = new Note_Obj({
    id: 'myTwitterNote',
    script: {
      author: {
        name: 'pana',
        homepage: 'https://greasyfork.org/zh-CN/users/193133-pana'
      },
      url: 'https://greasyfork.org/scripts/404587',
      updated: UPDATED
    },
    style,
    changeEvent: changeEvent,
    settings: {
      showToolbarButton: {
        type: 'checkbox',
        lang: {
          en: 'Display the "Note" button in the toolbar below each tweet (if there is no such button in the user\'s hover information panel, this option can be turned on)',
          zhHans: '在每条推特下方的工具栏里显示"备注"按钮 (如果在用户的悬停信息面板里没有此按钮时，可以打开此选项)',
          zhHant: '在每條推特下方的工具欄裡顯示"備註"按鈕 (如果在使用者的懸停資訊面板裡沒有此按鈕時，可以開啟此選項)'
        },
        default: false,
        event: insertToolbarButtonEvent
      },
      disableInTweets: {
        type: 'checkbox',
        lang: {
          en: 'Disable replacing @user with @note in tweets',
          zhHans: '禁用将推文中的 @user 替换为 @note',
          zhHant: '禁用將推文中的 @user 替換為 @note'
        },
        default: false,
        event: disableInTweetsEvent
      }
    }
  });
  const articleState = new WeakMap();
  const profileState = new WeakMap();
  const cellState = new WeakMap();
  const hoverState = new WeakMap();
  const PROFILE_PATH_RE = /^\/([A-Za-z0-9_]{1,15})\/?$/;
  const FOLLOWING_PATH_RE = /^\/([A-Za-z0-9_]{1,15})\/following\/?$/i;
  const HANDLE_TEXT_RE = /^@([A-Za-z0-9_]{1,15})$/;
  const RESERVED_PATHS = new Set([
    'home', 'explore', 'notifications', 'messages', 'bookmarks',
    'search', 'settings', 'compose', 'jobs', 'i', 'hashtag',
    'tos', 'privacy', 'login', 'logout', 'signup', 'account'
  ]);
  const OWN_IGNORE_SELECTOR = '.' + Note_Obj.tagClassName + ', .' + Note_Obj.btnClassName + ', .x-info-badge, font.immersive-translate-target-wrapper';
  let scanTimer = 0;
  let lastUrl = location.href;

  function atFilter(text) {
    return String(text || '').replace(/^@/, '');
  }

  function sameId(left, right) {
    return String(left || '').replace(/^@/, '').toLowerCase() === String(right || '').replace(/^@/, '').toLowerCase();
  }

  function isReservedPath(segment) {
    return RESERVED_PATHS.has(String(segment || '').toLowerCase());
  }

  function getPathname(href) {
    if (!href) return '';
    try {
      return new URL(href, location.origin).pathname;
    } catch (_) {
      return '';
    }
  }

  function getProfileIdFromHref(href) {
    if (!href) return '';
    const path = getPathname(href);
    const match = path.match(PROFILE_PATH_RE);
    if (!match) return '';
    const id = decodeURIComponent(match[1]);
    return isReservedPath(id) ? '' : id;
  }

  function getHandleFromFollowingHref(href) {
    const match = getPathname(href).match(FOLLOWING_PATH_RE);
    if (!match) return '';
    const id = decodeURIComponent(match[1]);
    return isReservedPath(id) ? '' : id;
  }

  function hrefComparator(href) {
    return getProfileIdFromHref(href) !== '';
  }

  function isXWebApp() {
    if (document.documentElement?.hasAttribute('data-app-version')) return true;
    return !document.querySelector(selector.root) && Boolean(
      document.querySelector('[data-engagement-action], [data-slot^="xds-"], [data-anchor-to-hovered-child]')
    );
  }

  function cleanText(node) {
    if (!node) return '';
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    if (node.tagName === 'SVG' || node.tagName === 'svg') return '';
    if (node.matches && node.matches(OWN_IGNORE_SELECTOR)) return '';
    return Array.from(node.childNodes, cleanText).join('').trim();
  }

  function findHandleSpanIn(scope, expectedId) {
    if (!scope || !scope.querySelectorAll) return null;
    for (const node of scope.querySelectorAll('span[dir="ltr"]')) {
      if (node.closest && node.closest(OWN_IGNORE_SELECTOR)) continue;
      const match = HANDLE_TEXT_RE.exec(cleanText(node).replace(/\s/g, ''));
      if (!match) continue;
      if (expectedId && !sameId(match[1], expectedId)) continue;
      return { node, id: match[1] };
    }
    return null;
  }

  function findCommonAncestor(first, second, boundary) {
    let current = first;
    while (current && current !== boundary) {
      if (current.contains(second)) return current;
      current = current.parentElement;
    }
    return boundary && boundary.contains(second) ? boundary : null;
  }

  function isOwnArticleDescendant(article, node) {
    return Boolean(node && node.closest('article') === article);
  }

  function findLinkedIdentity(container, boxSelector) {
    const box = boxSelector
      ? (container.matches && container.matches(boxSelector) ? container : container.querySelector(boxSelector))
      : container;
    if (!box) return null;
    const candidates = Array.from(box.querySelectorAll('a[href]'))
      .map(link => ({ link, id: getProfileIdFromHref(link.getAttribute('href')), text: cleanText(link) }))
      .filter(item => item.id);
    const handle = candidates.find(item => item.text.replace(/\s/g, '').toLowerCase() === '@' + item.id.toLowerCase());
    const profile = handle || candidates[0];
    if (!profile) {
      // Quoted posts are one large role=link in classic X DOM, so their
      // User-Name block has no nested anchors. Fall back to the visible @id.
      const dirNodes = Array.from(box.querySelectorAll('[dir]'));
      const handleNode = dirNodes.find(node => HANDLE_TEXT_RE.test(cleanText(node).replace(/\s/g, '')));
      const id = handleNode ? atFilter(cleanText(handleNode).replace(/\s/g, '')) : '';
      const target = dirNodes.find(node => {
        const text = cleanText(node);
        return text && !text.trim().startsWith('@');
      });
      return id && target ? { id, name: cleanText(target), target, box } : null;
    }
    const name = candidates.find(item => sameId(item.id, profile.id) && item.text && !item.text.trim().startsWith('@'));
    if (!name) return null;
    const target = name.link.querySelector('[dir]') || name.link;
    return { id: profile.id, name: cleanText(target) || name.text, target, box };
  }

  function findProfileIdentity(box) {
    if (!box) return null;
    const dirNodes = Array.from(box.querySelectorAll('[dir]'));
    const handleNode = dirNodes.find(node => HANDLE_TEXT_RE.test(cleanText(node).replace(/\s/g, '')));
    const id = handleNode ? atFilter(cleanText(handleNode).replace(/\s/g, '')) : '';
    const target = dirNodes.find(node => {
      const text = cleanText(node);
      return text && !text.trim().startsWith('@');
    });
    return id && target ? { id, name: cleanText(target), target, box } : null;
  }

  // --- x-web (Dec 2026) DOM resolvers ---

  function isQuoteAvatarBlock(element) {
    if (!element || element.children.length !== 2) return false;
    const [avatar, names] = element.children;
    return Boolean(
      avatar.matches('div[aria-hidden="true"]') &&
      avatar.children.length === 1 &&
      avatar.children[0].tagName === 'IMG' &&
      findHandleSpanIn(names)
    );
  }

  function isInsidePostText(article, node) {
    const textBox = node?.closest?.('div[dir="auto"][lang]');
    return Boolean(textBox && article.contains(textBox) && !textBox.closest('a[href], button, [role="button"]'));
  }

  function extractXWebBlockName(block, id, handleNode) {
    for (const field of block.querySelectorAll('div[dir="auto"]')) {
      if (handleNode && (field === handleNode || field.contains(handleNode))) continue;
      const link = field.closest('a[href]');
      if (link && block.contains(link) && sameId(getProfileIdFromHref(link.getAttribute('href')), id)) {
        const text = cleanText(field);
        if (text) return text;
      }
    }
    for (const field of block.querySelectorAll('div[dir="auto"]')) {
      if (handleNode && (field === handleNode || field.contains(handleNode))) continue;
      const text = cleanText(field);
      if (text && text.replace(/\s/g, '').toLowerCase() !== '@' + id.toLowerCase()) return text;
    }
    return id;
  }

  function findXWebArticleAuthor(article) {
    if (!article) return null;
    const isQuoted = Boolean(
      article.closest('[data-slot="embedded-tweet-frame"]') ||
      article.parentElement?.closest('article')
    );

    let block = null;
    let handleInfo = null;

    // 1. Author line marked by React useId suffix `-author` (works desktop + mobile)
    for (const line of article.querySelectorAll('[id$="-author"]')) {
      if (!isOwnArticleDescendant(article, line) || isInsidePostText(article, line)) continue;
      const anchor = line.closest('[data-anchor-to-hovered-child]');
      const candidate = (anchor && isOwnArticleDescendant(article, anchor)) ? anchor : (line.parentElement || line);
      const found = findHandleSpanIn(candidate);
      if (found) {
        block = candidate;
        handleInfo = found;
        break;
      }
    }

    // 2. Desktop hover-card anchor (covers posts and quoted posts)
    if (!block) {
      for (const anchor of article.querySelectorAll('[data-anchor-to-hovered-child]')) {
        if (!isOwnArticleDescendant(article, anchor) || isInsidePostText(article, anchor)) continue;
        const found = findHandleSpanIn(anchor);
        if (!found) continue;
        if (!isQuoted && !anchor.querySelector('a[href]')) continue;
        block = anchor;
        handleInfo = found;
        break;
      }
    }

    // 3. Mobile/phone quote author block without hover anchor
    if (!block && isQuoted) {
      for (const avatar of article.querySelectorAll('div[aria-hidden="true"]')) {
        if (!isOwnArticleDescendant(article, avatar) || isInsidePostText(article, avatar)) continue;
        const parent = avatar.parentElement;
        if (parent && isQuoteAvatarBlock(parent)) {
          const found = findHandleSpanIn(parent);
          if (found) {
            block = parent;
            handleInfo = found;
            break;
          }
        }
      }
    }

    // 4. Fallback: linked display name + @handle pair directly owned by article
    if (!block) {
      const links = Array.from(article.querySelectorAll('a[href]'))
        .filter(link => isOwnArticleDescendant(article, link) && !isInsidePostText(article, link))
        .map(link => ({ link, id: getProfileIdFromHref(link.getAttribute('href')), text: cleanText(link) }))
        .filter(item => item.id);
      const handleItem = links.find(item => item.text.replace(/\s/g, '').toLowerCase() === '@' + item.id.toLowerCase());
      const nameItem = handleItem && links.find(item =>
        sameId(item.id, handleItem.id) &&
        item.text &&
        !item.text.trim().startsWith('@') &&
        !item.link.querySelector('img')
      );
      if (handleItem && nameItem) {
        const target = nameItem.link.querySelector('[dir]') || nameItem.link;
        return { id: handleItem.id, name: cleanText(target) || nameItem.text, target, box: target };
      }
      return null;
    }

    const id = handleInfo.id;
    const name = extractXWebBlockName(block, id, handleInfo.node);
    const authorGroup = block.parentElement;
    if (authorGroup && article.contains(authorGroup) && authorGroup !== article) {
      if (!authorGroup.hasAttribute(XUN_AUTHOR_ATTR)) authorGroup.setAttribute(XUN_AUTHOR_ATTR, '');
      return { id, name, target: authorGroup, after: block, box: authorGroup };
    }
    return { id, name, target: block, box: block };
  }

  function findXWebSocialContext(article) {
    for (const el of article.querySelectorAll('[id$="-social"]')) {
      if (isOwnArticleDescendant(article, el)) return el;
    }
    const wrapper = article.closest('[role="article"][aria-labelledby], [role="link"][aria-labelledby]');
    if (wrapper) {
      const tokens = (wrapper.getAttribute('aria-labelledby') || '').split(/\s+/);
      for (const token of tokens) {
        if (token.endsWith('-social')) {
          const el = document.getElementById(token);
          if (el && wrapper.contains(el)) return el;
        }
      }
    }
    return null;
  }

  function findArticleToolbar(article, isClassic) {
    if (isClassic) {
      const anchor = article.querySelector('[data-testid="like"], [data-testid="unlike"], [data-testid="reply"]');
      const group = anchor && anchor.closest('[role="group"]');
      if (group && isOwnArticleDescendant(article, group)) return group;
      return article.querySelector(selector.homepage.toolBar);
    }
    for (const el of article.querySelectorAll('[data-engagement-action="like"], [data-engagement-action="unlike"]')) {
      if (!isOwnArticleDescendant(article, el)) continue;
      const group = el.closest('[role="group"]');
      if (group && isOwnArticleDescendant(article, group)) return group;
    }
    return null;
  }

  function findArticleTextContainers(article, isClassic) {
    if (isClassic) {
      return Array.from(article.querySelectorAll('[data-testid="tweetText"]'));
    }
    return Array.from(article.querySelectorAll('div[dir="auto"][lang]')).filter(el =>
      isOwnArticleDescendant(article, el) && !el.closest('a[href], button, [role="button"]')
    );
  }

  function findXWebProfileEntries() {
    const main = document.querySelector('main');
    if (!main) return [];
    const results = [];
    for (const heading of main.querySelectorAll('h1')) {
      if (heading.closest('article, [role="dialog"], [role="link"]')) continue;
      let block = heading.parentElement;
      for (let depth = 0; block && depth < 4 && block !== main; depth++, block = block.parentElement) {
        const found = findHandleSpanIn(block);
        if (!found) continue;
        if (!found.node.closest('a[href]')) {
          results.push({ block, heading, handleNode: found.node, id: found.id });
        }
        break;
      }
    }
    return results;
  }

  function findXWebProfileActionRow(main, id) {
    if (!main || !id) return null;
    const expectedPhotoPath = '/' + id.toLowerCase() + '/photo';
    let photoAnchor = null;
    for (const a of main.querySelectorAll('a[href]')) {
      if (a.closest('article')) continue;
      if (getPathname(a.getAttribute('href')).toLowerCase() === expectedPhotoPath) {
        photoAnchor = a;
        break;
      }
    }
    if (photoAnchor) {
      let cur = photoAnchor;
      for (let depth = 0; cur && cur.parentElement && cur.parentElement !== main && depth < 3; depth++, cur = cur.parentElement) {
        const row = cur.parentElement;
        const actionHost = Array.from(row.children).find(child =>
          child !== cur &&
          Boolean(child.querySelector('button, a[data-slot="xds-button"], a[href="/settings/profile"]'))
        );
        if (actionHost) {
          // If actionHost wraps a single inner flex container of buttons, mount inside that row.
          const directButtons = Array.from(actionHost.children).filter(c =>
            c.matches('button, a[data-slot="xds-button"], a[href="/settings/profile"]')
          );
          if (directButtons.length > 0) return actionHost;
          const inner = actionHost.querySelector('button, a[data-slot="xds-button"], a[href="/settings/profile"]')?.parentElement;
          return inner && actionHost.contains(inner) ? inner : actionHost;
        }
      }
    }

    // Fallback: locate the profile follow/following/edit button directly in main (outside articles)
    const followBtn = Array.from(main.querySelectorAll('button[data-slot="xds-button"][aria-label*="@"], a[href="/settings/profile"]'))
      .find(el => {
        if (el.closest('article, [role="link"][data-href]')) return false;
        if (el.matches('a[href="/settings/profile"]')) return true;
        return (el.getAttribute('aria-label') || '').toLowerCase().includes('@' + id.toLowerCase());
      }) ||
      Array.from(main.querySelectorAll('svg[data-icon="icon-person-follow"], svg[data-icon="icon-person-following"], svg[data-icon="icon-person-add"], svg[data-icon="icon-person-check"]'))
        .map(svg => svg.closest('button'))
        .find(btn => btn && !btn.closest('article, [role="link"][data-href]'));

    if (!followBtn) return null;
    const parent = followBtn.parentElement;
    if (parent && parent.children.length === 1 && parent.parentElement && parent.parentElement !== main) {
      return parent.parentElement;
    }
    return parent;
  }

  function findXWebUserCells() {
    const cells = [];
    for (const el of document.querySelectorAll('[role="link"][data-href]')) {
      if (el.closest('article')) continue;
      if (getProfileIdFromHref(el.getAttribute('data-href'))) cells.push(el);
    }
    return cells;
  }

  function findXWebUserCellIdentity(cell) {
    const id = getProfileIdFromHref(cell.getAttribute('data-href'));
    if (!id) return null;
    const handleInfo = findHandleSpanIn(cell, id);
    let nameField = null;
    for (const field of cell.querySelectorAll('div[dir="auto"]')) {
      const link = field.closest('a[href]');
      if (link && cell.contains(link) && sameId(getProfileIdFromHref(link.getAttribute('href')), id)) {
        const text = cleanText(field);
        if (text) {
          nameField = field;
          break;
        }
      }
    }
    const name = (nameField && cleanText(nameField)) || id;
    if (handleInfo && nameField) {
      const nameBlock = findCommonAncestor(handleInfo.node, nameField, cell);
      const topRow = nameBlock && nameBlock !== cell ? nameBlock.parentElement : null;
      if (topRow && cell.contains(topRow)) {
        if (cell.closest('aside') && topRow.parentElement && cell.contains(topRow.parentElement)) {
          return { id, name, target: topRow.parentElement, after: topRow, box: cell };
        }
        return { id, name, target: topRow, after: nameBlock, box: cell };
      }
    }
    if (handleInfo?.node.parentElement) {
      return { id, name, target: handleInfo.node.parentElement, after: handleInfo.node, box: cell };
    }
    return nameField ? { id, name, target: nameField, box: cell } : null;
  }

  function isProfilePortalCard(card) {
    if (!card) return false;
    if (card.matches('[role="menu"], [role="dialog"], [role="listbox"], [role="tooltip"]')) return false;
    if (card.querySelector('[role="menu"], [role="dialog"], [role="listbox"], [role="tooltip"]')) return false;
    const hasAvatar = Boolean(card.querySelector('img[alt^="@"], img[src*="/profile_images/"]'));
    if (!hasAvatar) return false;
    if (card.querySelector('a[href$="/following"]')) return true;
    for (const a of card.querySelectorAll('a[href]')) {
      if (HANDLE_TEXT_RE.test(cleanText(a).replace(/\s/g, ''))) return true;
    }
    return false;
  }

  function findXWebHoverCards() {
    const cards = [];
    const seen = new Set();
    for (const candidate of document.querySelectorAll('[data-base-ui-portal] [data-side], [data-base-ui-portal] > [role="presentation"]')) {
      const innerSide = candidate.matches('[data-side]') ? candidate : candidate.querySelector('[data-side]');
      const card = innerSide || candidate;
      if (seen.has(card)) continue;
      seen.add(card);
      if (isProfilePortalCard(card)) cards.push(card);
    }
    return cards;
  }

  function findXWebHoverCardInfo(card) {
    let id = '';
    const followingLink = card.querySelector('a[href$="/following"]');
    if (followingLink) id = getHandleFromFollowingHref(followingLink.getAttribute('href'));
    if (!id) {
      for (const img of card.querySelectorAll('img[alt^="@"]')) {
        const match = HANDLE_TEXT_RE.exec((img.getAttribute('alt') || '').trim());
        if (match && !isReservedPath(match[1])) {
          id = match[1];
          break;
        }
      }
    }
    if (!id) {
      const handleInfo = findHandleSpanIn(card);
      if (handleInfo) id = handleInfo.id;
    }
    if (!id) return null;

    let nameLink = null;
    for (const link of card.querySelectorAll('a[href]')) {
      if (!sameId(getProfileIdFromHref(link.getAttribute('href')), id)) continue;
      if (link.querySelector('img')) continue;
      const text = cleanText(link);
      if (text && text.replace(/\s/g, '').toLowerCase() !== '@' + id.toLowerCase()) {
        nameLink = link;
        break;
      }
    }
    const nameTarget = (nameLink && (nameLink.querySelector('[dir]') || nameLink)) || null;
    const handleInfo = findHandleSpanIn(card, id);
    const target = nameTarget || (handleInfo ? handleInfo.node.parentElement : null);
    const after = nameTarget ? undefined : handleInfo?.node;
    const name = (nameTarget && cleanText(nameTarget)) || id;

    const avatarImg = card.querySelector('img[alt^="@"], img[src*="/profile_images/"]');
    const avatarAnchor = avatarImg?.closest('a[href]') || avatarImg?.closest('.x-avatar') || avatarImg?.parentElement || null;
    return target ? { id, name, target, after, box: card, avatarAnchor } : null;
  }

  // --- Shared note application & button injection ---

  function applyIdentityNote(identity, changeId, extra = {}) {
    if (!identity || !identity.id || !identity.target) return;
    if (changeId && !sameId(changeId, identity.id)) return;
    const opts = Object.assign({
      add: 'span',
      className: [nameSet.blueTag]
    }, extra);
    if (identity.after && !opts.after) opts.after = identity.after;
    if (identity.before && !opts.before) opts.before = identity.before;
    noteObj.handler(identity.id, identity.target, undefined, opts, identity.name);
  }

  function ensureManagedButton(container, classList, userId, userName, tagName, insertFn) {
    if (!container || !userId) return;
    const markerClass = classList[classList.length - 1];
    let button = container.querySelector('.' + markerClass);
    if (button && !sameId(button.dataset.noteObjUserId, userId)) {
      button.remove();
      button = null;
    }
    if (!button) {
      button = noteObj.createNoteBtn(userId, userName, classList, tagName);
      if (tagName === 'button') button.type = 'button';
      button.dataset.noteObjUserId = userId;
      insertFn(button);
    }
  }

  function toolBarNoteButton(ele, state, precomputedIdentity, isClassic) {
    const identity = precomputedIdentity !== undefined
      ? precomputedIdentity
      : (isClassic ? findLinkedIdentity(ele, selector.homepage.userName) : findXWebArticleAuthor(ele));
    const toolBar = findArticleToolbar(ele, isClassic);
    if (!toolBar) return;
    const oldButton = toolBar.querySelector('.' + nameSet.baseToolBarBtn);
    if (!state || !identity) {
      oldButton && oldButton.remove();
      return;
    }
    ensureManagedButton(
      toolBar,
      [nameSet.noteBtn, nameSet.baseToolBarBtn],
      identity.id,
      identity.name,
      'div',
      btn => toolBar.appendChild(btn)
    );
  }

  function homepageNote(ele, changeId, identity) {
    applyIdentityNote(identity, changeId);
  }

  function reprintANote(ele, changeId, isClassic) {
    const context = isClassic
      ? ele.querySelector(selector.homepage.reprint)
      : findXWebSocialContext(ele);
    if (!context) return;
    applyIdentityNote(findLinkedIdentity(context), changeId, { offsetWidth: 30 });
  }

  function blockquoteNote(ele, changeId) {
    const userBoxes = Array.from(ele.querySelectorAll(selector.homepage.userName));
    userBoxes.slice(1).forEach(box => applyIdentityNote(findLinkedIdentity(box), changeId));
  }

  function homepageAtNote(ele, state, changeId, isClassic) {
    const containers = findArticleTextContainers(ele, isClassic);
    for (const container of containers) {
      for (const atUser of container.querySelectorAll('a[href]')) {
        const href = atUser.getAttribute('href') || '';
        if (!hrefComparator(href)) continue;
        const atUserId = getProfileIdFromHref(href);
        const text = cleanText(atUser);
        // Only touch actual @mention links (or links already converted to @note)
        if (!text.startsWith('@')) continue;
        if (!changeId || sameId(changeId, atUserId)) {
          const leafSpan = atUser.children.length === 1 && atUser.children[0].tagName === 'SPAN'
            ? atUser.children[0]
            : null;
          const target = leafSpan || atUser;
          const hasNote = typeof noteObj.getUserTag === 'function'
            ? Boolean(noteObj.getUserTag(atUserId))
            : true;
          if (!state && hasNote) {
            target.dataset.noteObjReplaced = '1';
            noteObj.handler(atUserId, target, undefined, { prefix: '@', restore: false });
          } else if (state || target.dataset.noteObjReplaced === '1') {
            delete target.dataset.noteObjReplaced;
            noteObj.handler(atUserId, target, undefined, { prefix: '@', restore: true });
          }
        }
      }
    }
  }

  function ensureProfileButton(box, identity, xwebMode = false) {
    if (!identity) return;
    const main = box.closest('main') || document;
    const row = xwebMode
      ? findXWebProfileActionRow(main, identity.id)
      : main.querySelector(selector.userpage.actions)?.parentElement;
    if (!row) return;
    // Remove stale profile note buttons from previous SPA route if any
    for (const stale of main.querySelectorAll('.' + nameSet.beforeFollowNoteBtn)) {
      if (!row.contains(stale) || !sameId(stale.dataset.noteObjUserId, identity.id)) {
        stale.remove();
      }
    }
    const classes = xwebMode
      ? [nameSet.beforeFollowNoteBtn, nameSet.xwebProfileBtn]
      : [nameSet.beforeFollowNoteBtn];
    ensureManagedButton(
      row,
      classes,
      identity.id,
      identity.name,
      'button',
      btn => row.insertAdjacentElement('afterbegin', btn)
    );
  }

  function userpageNote(ele, changeId) {
    const identity = findProfileIdentity(ele);
    applyIdentityNote(identity, changeId);
    ensureProfileButton(ele, identity, false);
  }

  function spanItemNote(ele, changeId) {
    applyIdentityNote(findLinkedIdentity(ele), changeId);
  }

  function identityIdsWithin(ele, isClassic, primaryIdentity) {
    if (isClassic) {
      return Array.from(ele.querySelectorAll(selector.homepage.userName))
        .map(box => findLinkedIdentity(box)?.id || '')
        .filter(Boolean);
    }
    return primaryIdentity ? [primaryIdentity.id] : [];
  }

  function articleSignature(ele, isClassic, primaryIdentity) {
    const statusHref = ele.querySelector('a[href*="/status/"]')?.getAttribute('href') ||
      ele.parentElement?.getAttribute?.('data-href') || '';
    const ids = identityIdsWithin(ele, isClassic, primaryIdentity);
    const mentions = [];
    for (const container of findArticleTextContainers(ele, isClassic)) {
      for (const link of container.querySelectorAll('a[href]')) {
        const id = getProfileIdFromHref(link.getAttribute('href'));
        if (id && cleanText(link).startsWith('@')) mentions.push(id);
      }
    }
    const toolbar = findArticleToolbar(ele, isClassic);
    const btn = toolbar?.querySelector('.' + nameSet.baseToolBarBtn);
    const ownTagCount = Array.from(ele.querySelectorAll('.' + nameSet.blueTag))
      .filter(tag => isClassic || isOwnArticleDescendant(ele, tag)).length;
    return JSON.stringify([
      isClassic ? 'c' : 'x',
      statusHref,
      ids,
      mentions,
      !!toolbar,
      btn?.dataset.noteObjUserId || '',
      ownTagCount,
      noteObj.getOtherConfig().showToolbarButton === true,
      noteObj.getOtherConfig().disableInTweets === true
    ]);
  }

  function processArticle(ele, force = false, changeId) {
    const isClassic = Boolean(ele.querySelector(selector.homepage.userName));
    const primaryIdentity = isClassic
      ? findLinkedIdentity(ele, selector.homepage.userName)
      : findXWebArticleAuthor(ele);
    const before = articleSignature(ele, isClassic, primaryIdentity);
    if (!force && articleState.get(ele) === before) return;
    toolBarNoteButton(ele, noteObj.getOtherConfig().showToolbarButton === true, primaryIdentity, isClassic);
    homepageNote(ele, changeId, primaryIdentity);
    reprintANote(ele, changeId, isClassic);
    if (isClassic) blockquoteNote(ele, changeId);
    homepageAtNote(ele, noteObj.getOtherConfig().disableInTweets === true, changeId, isClassic);
    articleState.set(ele, articleSignature(ele, isClassic, primaryIdentity));
  }

  function processProfile(ele, force = false, changeId) {
    const identity = findProfileIdentity(ele);
    const btn = document.querySelector('.' + nameSet.beforeFollowNoteBtn);
    const before = JSON.stringify([
      'c',
      identity?.id || '',
      btn?.dataset.noteObjUserId || '',
      ele.querySelectorAll('.' + nameSet.blueTag).length
    ]);
    if (!force && profileState.get(ele) === before) return;
    userpageNote(ele, changeId);
    const afterIdentity = findProfileIdentity(ele);
    const afterBtn = document.querySelector('.' + nameSet.beforeFollowNoteBtn);
    profileState.set(ele, JSON.stringify([
      'c',
      afterIdentity?.id || '',
      afterBtn?.dataset.noteObjUserId || '',
      ele.querySelectorAll('.' + nameSet.blueTag).length
    ]));
  }

  function processXWebProfile(entry, force = false, changeId) {
    const { block, heading, handleNode, id } = entry;
    const identity = {
      id,
      name: cleanText(heading) || id,
      target: handleNode.parentElement || block,
      after: handleNode.parentElement ? handleNode : undefined,
      box: block
    };
    const btn = document.querySelector('.' + nameSet.beforeFollowNoteBtn);
    const before = JSON.stringify([
      'x',
      identity.id,
      btn?.dataset.noteObjUserId || '',
      block.querySelectorAll('.' + nameSet.blueTag).length
    ]);
    if (!force && profileState.get(block) === before) return;
    applyIdentityNote(identity, changeId);
    ensureProfileButton(block, identity, true);
    const afterBtn = document.querySelector('.' + nameSet.beforeFollowNoteBtn);
    profileState.set(block, JSON.stringify([
      'x',
      identity.id,
      afterBtn?.dataset.noteObjUserId || '',
      block.querySelectorAll('.' + nameSet.blueTag).length
    ]));
  }

  function processCell(ele, force = false, changeId, xwebMode = false) {
    const identity = xwebMode ? findXWebUserCellIdentity(ele) : findLinkedIdentity(ele);
    const before = JSON.stringify([
      xwebMode ? 'x' : 'c',
      identity?.id || '',
      ele.querySelectorAll('.' + nameSet.blueTag).length
    ]);
    if (!force && cellState.get(ele) === before) return;
    if (xwebMode) {
      applyIdentityNote(identity, changeId);
    } else {
      spanItemNote(ele, changeId);
    }
    cellState.set(ele, JSON.stringify([
      xwebMode ? 'x' : 'c',
      identity?.id || '',
      ele.querySelectorAll('.' + nameSet.blueTag).length
    ]));
  }

  function processHover(ele, force = false, changeId, xwebMode = false) {
    const info = xwebMode ? findXWebHoverCardInfo(ele) : findLinkedIdentity(ele);
    const existingBtn = ele.querySelector('.' + nameSet.panelBtn);
    const before = JSON.stringify([
      xwebMode ? 'x' : 'c',
      info?.id || '',
      existingBtn?.dataset.noteObjUserId || '',
      ele.querySelectorAll('.' + nameSet.blueTag).length
    ]);
    if (!force && hoverState.get(ele) === before) return;
    if (info) {
      const avatar = xwebMode ? info.avatarAnchor : ele.querySelector(selector.hover.userAvatar);
      if (avatar) {
        ensureManagedButton(
          ele,
          [nameSet.noteBtn, nameSet.panelBtn],
          info.id,
          info.name,
          'div',
          btn => avatar.after(btn)
        );
      }
      applyIdentityNote(info, changeId);
    }
    const afterBtn = ele.querySelector('.' + nameSet.panelBtn);
    hoverState.set(ele, JSON.stringify([
      xwebMode ? 'x' : 'c',
      info?.id || '',
      afterBtn?.dataset.noteObjUserId || '',
      ele.querySelectorAll('.' + nameSet.blueTag).length
    ]));
  }

  function scanAll(force = false, changeId) {
    const urlChanged = location.href !== lastUrl;
    if (urlChanged) lastUrl = location.href;
    const effectiveForce = force || urlChanged;

    document.querySelectorAll(selector.homepage.article).forEach(ele => processArticle(ele, effectiveForce, changeId));

    const classicProfiles = document.querySelectorAll(selector.userpage.main);
    if (classicProfiles.length > 0) {
      classicProfiles.forEach(ele => processProfile(ele, effectiveForce, changeId));
    } else {
      findXWebProfileEntries().forEach(entry => processXWebProfile(entry, effectiveForce, changeId));
    }

    const classicCells = document.querySelectorAll('[data-testid="UserCell"]');
    if (classicCells.length > 0) {
      classicCells.forEach(ele => processCell(ele, effectiveForce, changeId, false));
    } else if (isXWebApp() || !document.querySelector(selector.root)) {
      findXWebUserCells().forEach(ele => processCell(ele, effectiveForce, changeId, true));
    }

    const classicHovers = document.querySelectorAll(selector.hover.panel);
    if (classicHovers.length > 0) {
      classicHovers.forEach(ele => processHover(ele, effectiveForce, changeId, false));
    } else if (isXWebApp() || document.querySelector('[data-base-ui-portal]')) {
      findXWebHoverCards().forEach(ele => processHover(ele, effectiveForce, changeId, true));
    }
  }

  function isOwnMutation(record) {
    const target = record.target;
    if (target && target.nodeType === Node.ELEMENT_NODE && target.closest('.note-obj-vue-module')) {
      return true;
    }
    if (record.type === 'childList') {
      const nodes = [...record.addedNodes, ...record.removedNodes];
      if (nodes.length > 0 && nodes.every(node =>
        node.nodeType === Node.ELEMENT_NODE &&
        node.matches('.' + Note_Obj.tagClassName + ', .' + Note_Obj.btnClassName)
      )) {
        return true;
      }
    }
    return false;
  }

  function scheduleScan(mutations) {
    if (Array.isArray(mutations) && mutations.length > 0 && mutations.every(isOwnMutation)) {
      return;
    }
    if (scanTimer) return;
    scanTimer = window.setTimeout(() => {
      scanTimer = 0;
      scanAll();
    }, 60);
  }

  function disableInTweetsEvent(status) {
    document.querySelectorAll(selector.homepage.article).forEach(ele => {
      const isClassic = Boolean(ele.querySelector(selector.homepage.userName));
      homepageAtNote(ele, status, undefined, isClassic);
    });
  }

  function insertToolbarButtonEvent(status) {
    document.querySelectorAll(selector.homepage.article).forEach(ele => {
      const isClassic = Boolean(ele.querySelector(selector.homepage.userName));
      toolBarNoteButton(ele, status, undefined, isClassic);
    });
  }

  function changeEvent(changeId) {
    scanAll(true, changeId);
  }

  function startObserver() {
    const observeTarget = document.body || document.querySelector(selector.root) || document.documentElement;
    if (!observeTarget) return;
    scanAll(true);
    new MutationObserver(scheduleScan).observe(observeTarget, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['href', 'data-href', 'data-testid']
    });
    window.addEventListener('popstate', () => scheduleScan());
  }

  if (document.body || document.querySelector(selector.root)) {
    startObserver();
  } else {
    window.addEventListener('DOMContentLoaded', startObserver, { once: true });
  }
})();
