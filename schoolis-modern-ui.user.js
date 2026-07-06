// ==UserScript==
// @name         Schoolis Modern UI
// @version      0.6.2
// @downloadURL  https://raw.githubusercontent.com/jasonhejiahuan/schoolis-modern-ui/refs/heads/main/schoolis-modern-ui.user.js
// @updateURL    https://raw.githubusercontent.com/jasonhejiahuan/schoolis-modern-ui/refs/heads/main/schoolis-modern-ui.user.js
// @description  Modern UI enhancement for Schoolis (校宝) student system
// @author       JASON Studio
// @match        https://scbsstudent.schoolis.cn/*
// @run-at       document-idle
// ==/UserScript==

(() => {
  'use strict';

  const APP = {
    id: 'smu',
    version: '0.6.2',
    debug: false,
    routes: {
      taskList: '/task/list',
    },
    selectors: {
      loginRoot: '[class*="fe-apps-login-__bgWhite--"]',
      loginContainBox: '[class*="fe-components-stu-business-login-body-__containBox--"]',
      loginContainMain: '[class*="fe-components-stu-business-login-body-__containMain--"]',
      loginContainer: '[class*="fe-components-stu-business-login-enter-box-__loginContainer--"]',
      loginInfo: '[class*="fe-components-stu-business-login-enter-box-__loginInfo--"]',
      loginSchoolBackground: '[class*="fe-components-stu-business-login-enter-box-__schoolBackground--"]',
      loginInformation: '[class*="fe-components-stu-business-login-enter-box-__loginInformation--"]',
      loginHeadBox: '[class*="fe-components-stu-business-login-enter-box-__headBox--"]',
      loginInputWrap: '[class*="fe-components-stu-business-login-enter-box-__inputWrap--"]',
      loginInputFocus: '[class*="fe-components-stu-business-login-enter-box-__inputWrapFocus--"]',
      loginWrong: '[class*="fe-components-stu-business-login-enter-box-__wrong--"]',
      loginInput: '[class*="fe-components-stu-business-login-enter-box-__inputCon--"]',
      loginIcon: '[class*="fe-components-stu-business-login-enter-box-__inputIcon--"]',
      loginButton: '[class*="fe-components-stu-business-login-enter-box-__signBtn--"]',
      loginButtonWrap: '[class*="fe-components-stu-business-login-enter-box-__signBtnWrap--"]',
      loginForget: '[class*="fe-components-stu-business-login-enter-box-__forgetLink--"]',
      loginFooter: '[class*="fe-components-stu-business-login-enter-box-__footerContainer--"]',
      loginDropdown: '[class*="fe-components-stu-business-login-enter-box-__dropDown--"]',
      loginDropList: '[class*="fe-components-stu-business-login-enter-box-__dropList--"]',
      loginDropItem: '[class*="fe-components-stu-business-login-enter-box-__dropItem--"]',
      taskCard: '[class*="fe-components-stu-business-task-list-item-__item--"]',
      taskCardInner: '[class*="fe-components-stu-business-task-list-item-__itemInner--"]',
      taskCardBox: '[class*="fe-components-stu-business-task-list-item-__itemBox--"]',
      taskTitle: '[class*="fe-components-stu-business-task-list-item-__title--"]',
      taskSubject: '[class*="fe-components-stu-business-task-list-item-__subject--"]',
      taskDeadline: '[class*="fe-components-stu-business-task-list-item-__lineTime--"]',
      taskTeacher: '[class*="fe-components-stu-business-task-list-item-__lastEditorName--"]',
      taskBottom: '[class*="fe-components-stu-business-task-list-item-__itemBottomBox--"]',
      taskButton: '[class*="fe-components-stu-business-task-list-item-__button--"]',
      taskStartButton: '[class*="fe-components-stu-business-task-list-item-__startBtn--"]',
      taskCorner: '[class*="fe-components-stu-business-task-list-item-__cornerMark--"]',
      detailParent: '[class*="fe-components-stu-app-task-detail-__parent--"]',
      detailTop: '[class*="fe-components-stu-app-task-detail-__topDiv--"]',
      detailTopSub: '[class*="fe-components-stu-app-task-detail-__topSubDiv--"]',
      detailTitle: '[class*="fe-components-stu-app-task-detail-__topTitle--"]',
      detailState: '[class*="fe-components-stu-app-task-detail-__topState--"]',
      detailTopInfo: '[class*="fe-components-stu-app-task-detail-__topInfo--"]',
      detailTopInfoItem: '[class*="fe-components-stu-app-task-detail-__topInfoLi--"]',
      detailPublishTime: '[class*="fe-components-stu-app-task-detail-__publishTimeInfo--"]',
      detailAttachment: '[class*="fe-components-stu-app-task-detail-__attachment--"]',
      detailFileBox: '[class*="fe-components-stu-app-task-detail-__fileBox--"]',
      detailFileCnt: '[class*="fe-components-stu-app-task-detail-__fileCnt--"]',
      detailFileLink: '[class*="fe-components-stu-app-task-detail-__fileLink--"]',
      detailTeacherComment: '[class*="fe-components-stu-app-task-detail-__teacherComment--"]',
      detailTeacherCommentItem: '[class*="fe-components-stu-app-task-detail-__teacherCommentItem--"]',
      detailRemark: '[class*="fe-components-stu-app-task-detail-__remark--"]',
      detailSubmitInfo: '[class*="fe-components-stu-app-task-detail-__submitInfo--"]',
      detailStuSubmitInfo: '[class*="fe-components-stu-app-task-detail-__stuSubmitInfo--"]',
      detailSubmitFinish: '[class*="fe-components-stu-app-task-detail-__submitFinish--"]',
      detailSubmitFinishBtn: '[class*="fe-components-stu-app-task-detail-__submitFinishBtn--"]',
      detailTextArea: '[class*="fe-components-stu-app-task-detail-__textArea--"]',
      detailStudentInfo: '[class*="fe-components-stu-app-task-detail-__studentInfo--"]',
      detailAnswer: '[class*="fe-components-stu-app-task-detail-__stuAnswer--"]',
      detailRight: '[class*="fe-components-stu-app-task-detail-__right--"]',
      detailLeftCn: '[class*="fe-components-stu-app-task-detail-__leftCn--"]',
      detailLeftEn: '[class*="fe-components-stu-app-task-detail-__leftEn--"]',
    },
    text: {
      taskAction: /开始回答|开始作答|继续回答|继续作答|去完成|去答题|立即完成|开始学习/i,
      meta: /截止|发布时间|发布|学科|类型|状态|班级|老师|教师|时间|剩余|有效期|完成|创建|来源|课程|任务/i,
      ignoreMeta: /开始回答|开始作答|继续回答|继续作答|去完成|查看详情|详情|编辑|删除/i,
    },
  };

  const log = (...args) => APP.debug && console.log('[SMU]', ...args);
  const darkThemeQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function currentRoute() {
    return location.hash || '';
  }

  function injectStyleOnce(id, css) {
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = css;
    document.head.appendChild(style);
  }

  function cleanText(value) {
    return (value || '').replace(/\s+/g, ' ').trim();
  }

  function isTaskRoute() {
    return currentRoute().includes(APP.routes.taskList);
  }

  function isLoginRoute() {
    const path = location.pathname.replace(/\/+$/, '');
    return (path === '' || path === '/login') && !!document.querySelector(APP.selectors.loginContainer);
  }

  function hasTaskDetailPage() {
    return !!document.querySelector(APP.selectors.detailParent);
  }

  function getPreferredTheme() {
    return darkThemeQuery && darkThemeQuery.matches ? 'dark' : 'light';
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-smu-theme', getPreferredTheme());
  }

  function injectBaseStyles() {
    injectStyleOnce('smu-base-styles', `
      :root {
        color-scheme: light;
        --smu-font: "SF Pro Display", "PingFang SC", "Inter", sans-serif;
        --smu-bg: #eef2f7;
        --smu-bg-accent: radial-gradient(circle at 0% 0%, rgba(83, 132, 255, 0.14), transparent 36%), radial-gradient(circle at 100% 10%, rgba(255, 136, 102, 0.10), transparent 28%), linear-gradient(180deg, #f6f8fb 0%, #edf2f8 100%);
        --smu-surface: rgba(255, 255, 255, 0.72);
        --smu-surface-strong: rgba(255, 255, 255, 0.92);
        --smu-surface-soft: rgba(246, 248, 252, 0.80);
        --smu-text: #172033;
        --smu-text-2: #5f6b7f;
        --smu-text-3: #8d98ab;
        --smu-line: rgba(122, 136, 160, 0.18);
        --smu-line-strong: rgba(80, 99, 130, 0.18);
        --smu-primary: #3e6ae1;
        --smu-primary-2: #78a7ff;
        --smu-warm: #ff8660;
        --smu-radius-xl: 26px;
        --smu-radius-lg: 18px;
        --smu-radius-md: 12px;
        --smu-shadow-card: 0 20px 60px rgba(25, 38, 68, 0.10);
        --smu-shadow-soft: 0 8px 24px rgba(52, 72, 105, 0.08);
        --smu-glass: saturate(180%) blur(18px);
      }

      [data-smu-theme="dark"] {
        color-scheme: dark;
        --smu-bg: #0f1115;
        --smu-bg-accent: radial-gradient(circle at 0% 0%, rgba(89, 116, 255, 0.24), transparent 36%), radial-gradient(circle at 100% 0%, rgba(255, 133, 88, 0.18), transparent 24%), linear-gradient(180deg, #0e1117 0%, #141924 100%);
        --smu-surface: rgba(22, 26, 37, 0.72);
        --smu-surface-strong: rgba(28, 34, 46, 0.90);
        --smu-surface-soft: rgba(32, 38, 53, 0.76);
        --smu-text: #eff4ff;
        --smu-text-2: #b1bccf;
        --smu-text-3: #8b96aa;
        --smu-line: rgba(177, 190, 217, 0.10);
        --smu-line-strong: rgba(160, 181, 220, 0.14);
        --smu-primary: #88b4ff;
        --smu-primary-2: #c0d7ff;
        --smu-warm: #ff9e79;
        --smu-shadow-card: 0 24px 70px rgba(0, 0, 0, 0.35);
        --smu-shadow-soft: 0 10px 30px rgba(0, 0, 0, 0.20);
      }

      html, body {
        font-family: var(--smu-font) !important;
        background: var(--smu-bg-accent) !important;
        color: var(--smu-text) !important;
      }

      body {
        text-rendering: optimizeLegibility;
        -webkit-font-smoothing: antialiased;
      }

      *, *::before, *::after {
        transition: background-color .24s ease, border-color .24s ease, box-shadow .24s ease, color .24s ease, opacity .24s ease, transform .24s ease;
      }

      a, button, [role="button"] {
        transition: transform .22s ease, box-shadow .22s ease, background-color .22s ease, border-color .22s ease, color .22s ease;
      }

      button, .btn, input, select, textarea {
        font-family: inherit !important;
      }

      button, .btn {
        border-radius: 12px !important;
        font-weight: 600 !important;
      }

      input, select, textarea {
        border-radius: 12px !important;
        border: 1px solid var(--smu-line) !important;
      }
    `);
  }

  function injectTaskStyles() {
    injectStyleOnce('smu-task-styles', `
      [data-smu-page="task-list"] {
        background: transparent !important;
      }

      [data-smu-page="task-list"] ${APP.selectors.taskCard} {
        padding: 12px !important;
        background: transparent !important;
        border-color: transparent !important;
        box-shadow: none !important;
        outline: none !important;
      }

      [data-smu-page="task-list"] ${APP.selectors.taskCardInner},
      [data-smu-page="task-list"] ${APP.selectors.taskCardBox},
      [data-smu-page="task-list"] ${APP.selectors.taskButton},
      [data-smu-page="task-list"] ${APP.selectors.taskCard}:hover,
      [data-smu-page="task-list"] ${APP.selectors.taskCardInner}:hover,
      [data-smu-page="task-list"] ${APP.selectors.taskCardBox}:hover,
      [data-smu-page="task-list"] ${APP.selectors.taskButton}:hover,
      [data-smu-page="task-list"] ${APP.selectors.taskCard}:focus,
      [data-smu-page="task-list"] ${APP.selectors.taskCardInner}:focus,
      [data-smu-page="task-list"] ${APP.selectors.taskCardBox}:focus,
      [data-smu-page="task-list"] ${APP.selectors.taskButton}:focus {
        outline: none !important;
      }

      [data-smu-page="task-list"] [data-smu-task-card="true"] {
        position: relative !important;
        overflow: hidden !important;
        isolation: isolate;
        min-height: 252px;
        padding: 24px 24px 20px !important;
        border-radius: var(--smu-radius-xl) !important;
        border: 1px solid var(--smu-line) !important;
        background:
          linear-gradient(145deg, rgba(255,255,255,0.92), rgba(244,248,255,0.76)) !important;
        box-shadow: var(--smu-shadow-card) !important;
        backdrop-filter: var(--smu-glass);
        -webkit-backdrop-filter: var(--smu-glass);
      }

      [data-smu-theme="dark"] [data-smu-page="task-list"] [data-smu-task-card="true"] {
        background:
          linear-gradient(145deg, rgba(26,31,42,0.94), rgba(19,24,35,0.78)) !important;
      }

      [data-smu-page="task-list"] [data-smu-task-card="true"]::before {
        content: "";
        position: absolute;
        top: -38px;
        right: -24px;
        width: 120px;
        height: 120px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(120, 170, 255, 0.26) 0%, rgba(120, 170, 255, 0) 72%);
        pointer-events: none;
      }

      [data-smu-page="task-list"] [data-smu-task-card="true"]::after {
        content: "";
        position: absolute;
        left: 18px;
        right: 18px;
        top: 0;
        height: 1px;
        background: linear-gradient(90deg, rgba(126, 163, 255, 0), rgba(126, 163, 255, 0.70), rgba(255, 142, 101, 0));
        opacity: 0.95;
        pointer-events: none;
      }

      [data-smu-page="task-list"] [data-smu-task-card="true"]:hover {
        transform: translateY(-4px);
        box-shadow: 0 28px 76px rgba(26, 48, 88, 0.16) !important;
        border-color: rgba(106, 134, 184, 0.28) !important;
      }

      [data-smu-page="task-list"] [data-smu-task-box="true"] {
        position: relative;
        z-index: 1;
        display: flex !important;
        flex-direction: column !important;
        gap: 10px;
      }

      [data-smu-page="task-list"] [data-smu-task-subject="true"] {
        order: -1;
        display: inline-block !important;
        align-self: flex-start;
        max-width: calc(100% - 92px);
        min-height: 30px;
        margin: 0 !important;
        padding: 7px 14px !important;
        border-radius: 18px !important;
        background: linear-gradient(135deg, rgba(61, 106, 225, 0.10), rgba(255, 135, 96, 0.12)) !important;
        border: 1px solid rgba(98, 122, 174, 0.14) !important;
        color: var(--smu-primary) !important;
        font-size: 12px !important;
        font-weight: 700 !important;
        line-height: 1.4 !important;
        letter-spacing: 0.02em;
        white-space: normal !important;
        word-break: break-word !important;
        overflow-wrap: anywhere !important;
        overflow: visible !important;
        text-overflow: clip !important;
      }

      [data-smu-page="task-list"] [data-smu-task-subject="true"] ng-transclude {
        display: inline !important;
        white-space: normal !important;
      }

      [data-smu-page="task-list"] [data-smu-task-title="true"] {
        position: relative;
        display: -webkit-box !important;
        width: 100% !important;
        max-width: 100% !important;
        min-height: 2.84em;
        margin: 0 !important;
        padding-right: 0 !important;
        font-size: 19px !important;
        line-height: 1.42 !important;
        font-weight: 700 !important;
        letter-spacing: 0.01em;
        color: var(--smu-text) !important;
        white-space: normal !important;
        word-break: break-word !important;
        overflow: hidden !important;
        text-overflow: clip !important;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }

      [data-smu-page="task-list"] [data-smu-task-title="true"]::after {
        content: none !important;
        display: none !important;
      }

      [data-smu-page="task-list"] [data-smu-task-title="true"] ng-transclude {
        display: inline !important;
        white-space: normal !important;
      }

      [data-smu-page="task-list"] [data-smu-task-summary="true"] {
        margin: 0 !important;
        color: var(--smu-text-2) !important;
        line-height: 1.7 !important;
      }

      [data-smu-page="task-list"] [data-smu-task-meta-group="true"] {
        display: flex !important;
        flex-wrap: wrap !important;
        gap: 10px !important;
        margin-top: 6px !important;
        margin-bottom: 0 !important;
      }

      [data-smu-page="task-list"] [data-smu-task-meta="true"] {
        display: inline-flex !important;
        align-items: center !important;
        min-height: 34px;
        padding: 8px 12px !important;
        border-radius: 999px !important;
        border: 1px solid rgba(110, 128, 159, 0.16) !important;
        background: rgba(255, 255, 255, 0.58) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.75);
        color: var(--smu-text-2) !important;
        font-size: 12px !important;
        line-height: 1.4 !important;
        letter-spacing: 0.01em;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
      }

      [data-smu-theme="dark"] [data-smu-page="task-list"] [data-smu-task-meta="true"] {
        background: rgba(29, 35, 48, 0.64) !important;
      }

      [data-smu-page="task-list"] [data-smu-task-meta="true"]::before {
        content: "";
        width: 6px;
        height: 6px;
        margin-right: 8px;
        flex: 0 0 auto;
        border-radius: 999px;
        background: linear-gradient(135deg, var(--smu-primary), var(--smu-warm));
        box-shadow: 0 0 0 4px rgba(120, 153, 255, 0.10);
      }

      [data-smu-page="task-list"] [data-smu-task-bottom="true"] {
        position: relative;
        z-index: 1;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
        margin-top: 18px !important;
        padding-top: 16px !important;
        border-top: 1px solid rgba(117, 132, 161, 0.12);
      }

      [data-smu-page="task-list"] [data-smu-task-action="primary"],
      [data-smu-page="task-list"] [data-smu-task-action="primary"] button,
      [data-smu-page="task-list"] [data-smu-task-action="primary"] .btn,
      [data-smu-page="task-list"] button[data-smu-task-action="primary"],
      [data-smu-page="task-list"] a[data-smu-task-action="primary"] {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        position: relative !important;
        overflow: hidden !important;
        border: 1px solid rgba(131, 156, 214, 0.30) !important;
        border-radius: 999px !important;
        background:
          linear-gradient(135deg, rgba(255,255,255,0.46), rgba(211,225,255,0.22)) !important;
        color: #16315f !important;
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.72),
          0 14px 30px rgba(84, 117, 188, 0.20) !important;
        backdrop-filter: blur(16px) saturate(180%);
        -webkit-backdrop-filter: blur(16px) saturate(180%);
        padding: 0 18px !important;
        min-height: 38px !important;
        min-width: 112px !important;
        font-weight: 700 !important;
        letter-spacing: 0.02em;
      }

      [data-smu-theme="dark"] [data-smu-page="task-list"] [data-smu-task-action="primary"],
      [data-smu-theme="dark"] [data-smu-page="task-list"] [data-smu-task-action="primary"] button,
      [data-smu-theme="dark"] [data-smu-page="task-list"] [data-smu-task-action="primary"] .btn,
      [data-smu-theme="dark"] [data-smu-page="task-list"] button[data-smu-task-action="primary"],
      [data-smu-theme="dark"] [data-smu-page="task-list"] a[data-smu-task-action="primary"] {
        color: #edf4ff !important;
        background:
          linear-gradient(135deg, rgba(255,255,255,0.14), rgba(117,154,255,0.18)) !important;
      }

      [data-smu-page="task-list"] [data-smu-task-action="primary"]::before,
      [data-smu-page="task-list"] [data-smu-task-action="primary"] button::before,
      [data-smu-page="task-list"] [data-smu-task-action="primary"] .btn::before,
      [data-smu-page="task-list"] button[data-smu-task-action="primary"]::before,
      [data-smu-page="task-list"] a[data-smu-task-action="primary"]::before {
        content: "";
        position: absolute;
        inset: 1px;
        border-radius: inherit;
        background: linear-gradient(115deg, rgba(255,255,255,0.48), rgba(255,255,255,0.08) 42%, rgba(122, 166, 255, 0.18));
        pointer-events: none;
      }

      [data-smu-page="task-list"] [data-smu-task-action="primary"]:hover,
      [data-smu-page="task-list"] [data-smu-task-action="primary"] button:hover,
      [data-smu-page="task-list"] [data-smu-task-action="primary"] .btn:hover,
      [data-smu-page="task-list"] button[data-smu-task-action="primary"]:hover,
      [data-smu-page="task-list"] a[data-smu-task-action="primary"]:hover {
        transform: translateY(-1px) scale(1.01);
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.75),
          0 18px 34px rgba(85, 124, 214, 0.26) !important;
      }

      [data-smu-page="task-list"] [data-smu-task-card="true"] [class*="tag"],
      [data-smu-page="task-list"] [data-smu-task-card="true"] [class*="label"],
      [data-smu-page="task-list"] [data-smu-task-card="true"] .label,
      [data-smu-page="task-list"] [data-smu-task-card="true"] .tag {
        border-radius: 999px !important;
      }

      [data-smu-page="task-list"] [data-smu-task-corner="true"] {
        position: absolute !important;
        left: auto !important;
        bottom: auto !important;
        top: 14px !important;
        right: 14px !important;
        z-index: 2 !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        width: auto !important;
        min-width: 72px;
        max-width: calc(100% - 32px);
        height: auto !important;
        padding: 7px 12px !important;
        border-radius: 999px !important;
        background: linear-gradient(135deg, rgba(255,255,255,0.84), rgba(228,234,247,0.72)) !important;
        border: 1px solid rgba(117, 132, 161, 0.16) !important;
        box-shadow: 0 8px 22px rgba(31, 45, 77, 0.10) !important;
        transform: none !important;
        overflow: visible !important;
        clip-path: none !important;
        white-space: nowrap !important;
      }

      [data-smu-page="task-list"] [data-smu-task-corner="true"] span {
        display: inline-block !important;
        position: static !important;
        transform: none !important;
        font-size: 12px !important;
        line-height: 1 !important;
        font-weight: 700 !important;
        color: var(--smu-text-2) !important;
        letter-spacing: 0.08em;
        white-space: nowrap !important;
        writing-mode: horizontal-tb !important;
        text-orientation: mixed !important;
        overflow: visible !important;
      }

      [data-smu-page="task-list"] [data-smu-task-corner="true"]::before,
      [data-smu-page="task-list"] [data-smu-task-corner="true"]::after {
        content: none !important;
        display: none !important;
      }
    `);
  }

  function injectLoginStyles() {
    injectStyleOnce('smu-login-styles', `
      body[data-smu-page="login"] {
        min-width: 0 !important;
        background:
          radial-gradient(circle at 18% 18%, rgba(74, 116, 230, 0.20), transparent 28%),
          radial-gradient(circle at 86% 14%, rgba(255, 137, 99, 0.14), transparent 24%),
          linear-gradient(135deg, #eef3fb 0%, #f7f8fb 48%, #edf4f8 100%) !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginRoot},
      body[data-smu-page="login"] ${APP.selectors.loginContainBox},
      body[data-smu-page="login"] ${APP.selectors.loginContainMain} {
        background: transparent !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginContainBox} {
        min-height: 100vh !important;
        overflow: hidden !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginContainer} {
        min-height: 100vh !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        padding: clamp(20px, 4vh, 36px) clamp(24px, 5vw, 56px) !important;
        box-sizing: border-box !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginInfo} {
        position: relative !important;
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) minmax(360px, 410px) !important;
        column-gap: 0 !important;
        width: min(1080px, calc(100vw - 96px)) !important;
        max-width: 1080px !important;
        height: clamp(500px, 64vh, 560px) !important;
        min-height: 0 !important;
        max-height: 560px !important;
        border-radius: 28px !important;
        overflow: hidden !important;
        border: 1px solid rgba(255, 255, 255, 0.58) !important;
        background: rgba(255, 255, 255, 0.22) !important;
        box-shadow: 0 34px 90px rgba(32, 46, 78, 0.18) !important;
        backdrop-filter: blur(18px) saturate(170%) !important;
        -webkit-backdrop-filter: blur(18px) saturate(170%) !important;
        animation: smu-login-panel-in .7s cubic-bezier(.2,.8,.2,1) both;
      }

      body[data-smu-page="login"] ${APP.selectors.loginSchoolBackground} {
        position: relative !important;
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        min-height: 0 !important;
        min-width: 0 !important;
        overflow: hidden !important;
        background: #dce8f4 !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginSchoolBackground} > div {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        min-height: 100% !important;
        background-size: cover !important;
        background-position: center 48% !important;
        background-repeat: no-repeat !important;
        transform: scale(1.02);
        filter: saturate(1.05) contrast(1.02);
      }

      body[data-smu-page="login"] ${APP.selectors.loginSchoolBackground}::after {
        content: "";
        position: absolute;
        inset: 0;
        background:
          linear-gradient(90deg, rgba(11, 17, 31, 0.18), rgba(255, 255, 255, 0.12)),
          radial-gradient(circle at 25% 20%, rgba(255, 255, 255, 0.34), transparent 30%);
        pointer-events: none;
      }

      body[data-smu-page="login"] ${APP.selectors.loginInformation} {
        position: relative !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: center !important;
        width: 100% !important;
        height: 100% !important;
        min-height: 0 !important;
        min-width: 0 !important;
        padding: 38px 38px 28px !important;
        box-sizing: border-box !important;
        border-radius: 0 !important;
        background: rgba(255, 255, 255, 0.56) !important;
        border-left: 1px solid rgba(255, 255, 255, 0.50) !important;
        box-shadow: inset 1px 0 0 rgba(255,255,255,0.45) !important;
        backdrop-filter: blur(24px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(24px) saturate(180%) !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginInformation}::before {
        content: "";
        position: absolute;
        inset: 18px;
        border-radius: 24px;
        border: 1px solid rgba(255, 255, 255, 0.36);
        pointer-events: none;
      }

      body[data-smu-page="login"] ${APP.selectors.loginHeadBox} {
        margin-bottom: 28px !important;
        animation: smu-login-rise .65s cubic-bezier(.2,.8,.2,1) both;
      }

      body[data-smu-page="login"] [class*="fe-components-stu-business-login-enter-box-__headMain--"] {
        margin: 0 auto !important;
      }

      body[data-smu-page="login"] [class*="fe-components-stu-business-login-enter-box-__accountContainer--"] {
        width: 100% !important;
        max-width: 334px !important;
        margin: 0 auto !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginInputWrap} {
        position: relative !important;
        height: 52px !important;
        margin-bottom: 18px !important;
        border-radius: 18px !important;
        border: 1px solid rgba(118, 135, 168, 0.18) !important;
        background: rgba(255, 255, 255, 0.34) !important;
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.72),
          0 12px 28px rgba(37, 53, 88, 0.08) !important;
        backdrop-filter: blur(18px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(18px) saturate(180%) !important;
        transition: transform .22s ease, border-color .22s ease, box-shadow .22s ease, background-color .22s ease !important;
        animation: smu-login-rise .7s cubic-bezier(.2,.8,.2,1) both;
      }

      body[data-smu-page="login"] ${APP.selectors.loginInputWrap}:focus-within,
      body[data-smu-page="login"] ${APP.selectors.loginInputFocus} {
        transform: translateY(-1px);
        border-color: rgba(62, 106, 225, 0.42) !important;
        background: rgba(255, 255, 255, 0.48) !important;
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.78),
          0 0 0 5px rgba(62, 106, 225, 0.10),
          0 16px 32px rgba(62, 106, 225, 0.12) !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginWrong} {
        border-color: rgba(226, 74, 74, 0.50) !important;
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.75),
          0 0 0 5px rgba(226, 74, 74, 0.08) !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginInput} {
        height: 52px !important;
        line-height: 52px !important;
        padding-left: 46px !important;
        padding-right: 36px !important;
        border: none !important;
        background: transparent !important;
        color: #182235 !important;
        font-size: 15px !important;
        font-weight: 600 !important;
        outline: none !important;
        box-shadow: none !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginInput}::placeholder {
        color: rgba(84, 96, 118, 0.62) !important;
        font-weight: 500 !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginIcon} {
        left: 17px !important;
        top: 50% !important;
        transform: translateY(-50%) !important;
        opacity: .68 !important;
        filter: saturate(1.05) !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginButtonWrap} {
        margin-top: 22px !important;
        animation: smu-login-rise .78s cubic-bezier(.2,.8,.2,1) both;
      }

      body[data-smu-page="login"] ${APP.selectors.loginButton} {
        position: relative !important;
        overflow: hidden !important;
        height: 52px !important;
        border-radius: 18px !important;
        border: 1px solid rgba(98, 124, 196, 0.26) !important;
        background:
          linear-gradient(135deg, rgba(76, 119, 232, 0.92), rgba(62, 106, 225, 0.82)) !important;
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.32),
          0 16px 34px rgba(62, 106, 225, 0.28) !important;
        color: #fff !important;
        font-size: 16px !important;
        font-weight: 800 !important;
        letter-spacing: 0 !important;
        transition: transform .22s ease, box-shadow .22s ease, filter .22s ease !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginButton}::before {
        content: "";
        position: absolute;
        inset: 1px;
        border-radius: inherit;
        background: linear-gradient(110deg, rgba(255,255,255,0.38), rgba(255,255,255,0.08) 46%, rgba(255,255,255,0.18));
        opacity: .9;
        pointer-events: none;
      }

      body[data-smu-page="login"] ${APP.selectors.loginButton}:hover {
        transform: translateY(-2px);
        box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.38),
          0 20px 42px rgba(62, 106, 225, 0.34) !important;
        filter: saturate(1.04);
      }

      body[data-smu-page="login"] ${APP.selectors.loginButton}:active {
        transform: translateY(0) scale(.99);
      }

      body[data-smu-page="login"] ${APP.selectors.loginForget} {
        color: rgba(42, 58, 88, 0.70) !important;
        text-decoration: none !important;
        transition: color .2s ease !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginForget}:hover {
        color: var(--smu-primary) !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginFooter} {
        position: static !important;
        left: auto !important;
        right: auto !important;
        bottom: auto !important;
        width: 100% !important;
        height: auto !important;
        margin-top: 20px !important;
        opacity: .82 !important;
        text-align: center !important;
        transform: none !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginDropdown} {
        position: relative !important;
        width: fit-content !important;
        margin: 0 auto !important;
        padding: 5px 12px !important;
        border-radius: 14px !important;
        background: rgba(255,255,255,0.38) !important;
        border: 1px solid rgba(112, 128, 158, 0.14) !important;
        backdrop-filter: blur(12px) !important;
        -webkit-backdrop-filter: blur(12px) !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginDropList} {
        top: auto !important;
        bottom: calc(100% + 8px) !important;
        left: 50% !important;
        transform: translateX(-50%) !important;
        border-radius: 14px !important;
        overflow: hidden !important;
        border: 1px solid rgba(112, 128, 158, 0.14) !important;
        box-shadow: 0 16px 32px rgba(33, 47, 78, 0.12) !important;
      }

      body[data-smu-page="login"] ${APP.selectors.loginDropItem}:hover {
        background-color: rgba(62, 106, 225, 0.92) !important;
      }

      @keyframes smu-login-panel-in {
        from {
          opacity: 0;
          transform: translateY(18px) scale(.985);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @keyframes smu-login-rise {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @media (max-width: 860px) {
        body[data-smu-page="login"] ${APP.selectors.loginContainer} {
          padding: 24px !important;
        }

        body[data-smu-page="login"] ${APP.selectors.loginInfo} {
          grid-template-columns: 1fr !important;
          width: min(440px, calc(100vw - 32px)) !important;
          min-height: auto !important;
        }

        body[data-smu-page="login"] ${APP.selectors.loginSchoolBackground} {
          display: none !important;
        }

        body[data-smu-page="login"] ${APP.selectors.loginInformation} {
          min-height: auto !important;
          padding: 42px 30px 28px !important;
          border-left: none !important;
        }
      }
    `);
  }

  function injectTaskDetailStyles() {
    injectStyleOnce('smu-task-detail-styles', `
      [data-smu-page="task-detail"] {
        background: transparent !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailParent} {
        padding: 28px !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailTop},
      [data-smu-page="task-detail"] ${APP.selectors.detailAttachment},
      [data-smu-page="task-detail"] ${APP.selectors.detailTeacherComment},
      [data-smu-page="task-detail"] ${APP.selectors.detailRemark},
      [data-smu-page="task-detail"] ${APP.selectors.detailSubmitInfo},
      [data-smu-page="task-detail"] ${APP.selectors.detailStuSubmitInfo},
      [data-smu-page="task-detail"] ${APP.selectors.detailAnswer},
      [data-smu-page="task-detail"] ${APP.selectors.detailStudentInfo},
      [data-smu-page="task-detail"] ${APP.selectors.detailRight} {
        border-radius: 24px !important;
        border: 1px solid rgba(112, 128, 158, 0.14) !important;
        background: linear-gradient(145deg, rgba(255,255,255,0.92), rgba(245,248,255,0.80)) !important;
        box-shadow: 0 18px 50px rgba(24, 38, 70, 0.08) !important;
        backdrop-filter: saturate(180%) blur(18px);
        -webkit-backdrop-filter: saturate(180%) blur(18px);
      }

      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailTop},
      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailAttachment},
      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailTeacherComment},
      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailRemark},
      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailSubmitInfo},
      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailStuSubmitInfo},
      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailAnswer},
      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailStudentInfo},
      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailRight} {
        background: linear-gradient(145deg, rgba(26,31,42,0.94), rgba(19,24,35,0.82)) !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailTop} {
        position: relative !important;
        overflow: hidden !important;
        padding: 28px 30px !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailTop}::before {
        content: "";
        position: absolute;
        right: -40px;
        top: -50px;
        width: 180px;
        height: 180px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(126, 167, 255, 0.22) 0%, rgba(126, 167, 255, 0) 70%);
        pointer-events: none;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailTopSub} {
        display: flex !important;
        align-items: flex-start !important;
        justify-content: space-between !important;
        gap: 18px !important;
        margin-bottom: 16px !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailTitle} {
        margin: 0 !important;
        font-size: 30px !important;
        line-height: 1.2 !important;
        font-weight: 800 !important;
        letter-spacing: 0.01em !important;
        color: var(--smu-text) !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailState} {
        flex: 0 0 auto !important;
        min-height: 34px !important;
        padding: 8px 14px !important;
        border-radius: 999px !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.55), 0 8px 20px rgba(36, 53, 92, 0.10) !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailTopInfo} {
        display: flex !important;
        flex-wrap: wrap !important;
        gap: 10px !important;
        margin: 0 0 14px !important;
        padding: 0 !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailTopInfoItem},
      [data-smu-page="task-detail"] ${APP.selectors.detailPublishTime} {
        display: inline-flex !important;
        align-items: center !important;
        min-height: 36px !important;
        padding: 8px 12px !important;
        border-radius: 999px !important;
        background: rgba(255,255,255,0.58) !important;
        border: 1px solid rgba(108, 126, 157, 0.16) !important;
        color: var(--smu-text-2) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.72) !important;
      }

      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailTopInfoItem},
      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailPublishTime} {
        background: rgba(29, 35, 48, 0.64) !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailAttachment},
      [data-smu-page="task-detail"] ${APP.selectors.detailTeacherComment},
      [data-smu-page="task-detail"] ${APP.selectors.detailRemark},
      [data-smu-page="task-detail"] ${APP.selectors.detailSubmitInfo},
      [data-smu-page="task-detail"] ${APP.selectors.detailStuSubmitInfo},
      [data-smu-page="task-detail"] ${APP.selectors.detailAnswer},
      [data-smu-page="task-detail"] ${APP.selectors.detailStudentInfo},
      [data-smu-page="task-detail"] ${APP.selectors.detailRight} {
        padding: 22px 24px !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailFileBox} {
        display: grid !important;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)) !important;
        gap: 14px !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailFileCnt} {
        display: flex !important;
        align-items: center !important;
        gap: 12px !important;
        min-height: 68px !important;
        padding: 14px 16px !important;
        border-radius: 18px !important;
        border: 1px solid rgba(104, 122, 156, 0.14) !important;
        background: linear-gradient(145deg, rgba(255,255,255,0.74), rgba(244,248,255,0.64)) !important;
        box-shadow: 0 10px 24px rgba(40, 59, 96, 0.06) !important;
      }

      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailFileCnt} {
        background: linear-gradient(145deg, rgba(31,37,50,0.84), rgba(24,29,41,0.68)) !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailFileLink} {
        color: var(--smu-primary) !important;
        font-weight: 700 !important;
        text-decoration: none !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailFileLink}:hover {
        text-decoration: underline !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailTeacherCommentItem} {
        padding: 14px 16px !important;
        border-radius: 16px !important;
        background: rgba(246, 248, 253, 0.80) !important;
        border: 1px solid rgba(110, 126, 154, 0.12) !important;
      }

      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailTeacherCommentItem} {
        background: rgba(28, 34, 46, 0.72) !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailTextArea} {
        min-height: 180px !important;
        border-radius: 18px !important;
        border: 1px solid rgba(108, 126, 157, 0.18) !important;
        background: rgba(255,255,255,0.72) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.8) !important;
        padding: 16px 18px !important;
        font-size: 15px !important;
        line-height: 1.7 !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailSubmitFinish} {
        position: sticky !important;
        bottom: 18px !important;
        z-index: 5 !important;
        background: transparent !important;
        box-shadow: none !important;
        border: none !important;
        padding: 0 !important;
        margin-top: 20px !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailSubmitFinishBtn} {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        min-width: 180px !important;
        min-height: 46px !important;
        padding: 0 22px !important;
        border-radius: 999px !important;
        border: 1px solid rgba(131, 156, 214, 0.28) !important;
        background: linear-gradient(135deg, rgba(255,255,255,0.48), rgba(211,225,255,0.24)) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.72), 0 16px 34px rgba(84, 117, 188, 0.18) !important;
        color: #16315f !important;
        font-size: 16px !important;
        font-weight: 800 !important;
        letter-spacing: 0.02em !important;
        backdrop-filter: blur(16px) saturate(180%);
        -webkit-backdrop-filter: blur(16px) saturate(180%);
      }

      [data-smu-theme="dark"] [data-smu-page="task-detail"] ${APP.selectors.detailSubmitFinishBtn} {
        color: #edf4ff !important;
        background: linear-gradient(135deg, rgba(255,255,255,0.14), rgba(117,154,255,0.18)) !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailSubmitFinishBtn}:hover {
        transform: translateY(-1px) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.75), 0 20px 38px rgba(85, 124, 214, 0.24) !important;
      }

      [data-smu-page="task-detail"] ${APP.selectors.detailLeftCn},
      [data-smu-page="task-detail"] ${APP.selectors.detailLeftEn} {
        line-height: 1.8 !important;
        color: var(--smu-text-2) !important;
      }

      @media (max-width: 1100px) {
        [data-smu-page="task-detail"] ${APP.selectors.detailParent} {
          padding: 18px !important;
        }

        [data-smu-page="task-detail"] ${APP.selectors.detailTopSub} {
          flex-direction: column !important;
          align-items: flex-start !important;
        }

        [data-smu-page="task-detail"] ${APP.selectors.detailTitle} {
          font-size: 24px !important;
        }
      }
    `);
  }

  function findTaskCardsByRealSelectors() {
    return Array.from(document.querySelectorAll(APP.selectors.taskCard));
  }

  function buildMetaGroup(card, metaNodes, anchor) {
    if (!metaNodes.length || !anchor || !anchor.parentElement) return;
    let group = card.querySelector('[data-smu-task-meta-group="true"]');
    if (!group) {
      group = document.createElement('div');
      group.dataset.smuTaskMetaGroup = 'true';
      anchor.insertAdjacentElement('afterend', group);
    }

    metaNodes.forEach((node) => {
      if (!node) return;
      node.dataset.smuTaskMeta = 'true';
      group.appendChild(node);
    });
  }

  function enhanceRealTaskCard(card) {
    const cardInner = card.querySelector(APP.selectors.taskCardInner);
    const cardBox = card.querySelector(APP.selectors.taskCardBox);
    const title = card.querySelector(APP.selectors.taskTitle);
    const subject = card.querySelector(APP.selectors.taskSubject);
    const deadline = card.querySelector(APP.selectors.taskDeadline);
    const teacher = card.querySelector(APP.selectors.taskTeacher);
    const bottom = card.querySelector(APP.selectors.taskBottom);
    const button = card.querySelector(`${APP.selectors.taskStartButton}, ${APP.selectors.taskButton}`);
    const corner = card.querySelector(APP.selectors.taskCorner);

    const surface = cardInner || card;
    surface.dataset.smuTaskCard = 'true';

    if (cardBox) {
      cardBox.dataset.smuTaskBox = 'true';
    }

    if (title) {
      title.dataset.smuTaskTitle = 'true';
    }

    if (subject) {
      subject.dataset.smuTaskSubject = 'true';
    }

    if (deadline || teacher) {
      buildMetaGroup(card, [deadline, teacher].filter(Boolean), subject || title || cardBox || surface);
    }

    if (bottom) {
      bottom.dataset.smuTaskBottom = 'true';
    }

    if (button) {
      button.dataset.smuTaskAction = 'primary';
    }

    if (corner) {
      corner.dataset.smuTaskCorner = 'true';
    }
  }

  function getCandidateTextElements(root) {
    return Array.from(root.querySelectorAll('div, p, span, td, li, strong, b')).filter((node) => {
      if (!node || node.children.length > 2) return false;
      const text = cleanText(node.textContent);
      if (!text || text.length < 4 || text.length > 80) return false;
      if (APP.text.taskAction.test(text)) return false;
      if (APP.text.meta.test(text)) return false;
      return true;
    });
  }

  function findActionElements() {
    return Array.from(document.querySelectorAll('button, a, [role="button"], [class*="btn"], xb-common-btn, xb-rest-btn')).filter((node) => {
      const text = cleanText(node.innerText || node.textContent);
      return text && APP.text.taskAction.test(text);
    });
  }

  function findLikelyCard(startEl) {
    let node = startEl;
    let best = null;

    while (node && node !== document.body) {
      const rect = node.getBoundingClientRect ? node.getBoundingClientRect() : null;
      const text = cleanText(node.innerText);
      const looksSized = rect && rect.width >= 240 && rect.width <= window.innerWidth * 0.98 && rect.height >= 100;
      const hasEnoughText = text.length >= 24;
      const hasMeta = APP.text.meta.test(text);

      if (looksSized && hasEnoughText && hasMeta) {
        best = node;
        break;
      }

      if (!best && looksSized && hasEnoughText && node.children.length >= 2) {
        best = node;
      }

      node = node.parentElement;
    }

    return best;
  }

  function findTitleElement(card) {
    const preferred = Array.from(card.querySelectorAll('h1, h2, h3, h4, strong, b, [class*="title"], [class*="name"]')).find((node) => {
      const text = cleanText(node.textContent);
      return text && text.length >= 4 && text.length <= 60 && !APP.text.taskAction.test(text);
    });

    if (preferred) return preferred;

    return getCandidateTextElements(card)[0] || null;
  }

  function findSummaryElement(card, titleEl) {
    return getCandidateTextElements(card).find((node) => {
      if (node === titleEl) return false;
      const text = cleanText(node.textContent);
      return text.length >= 12 && text.length <= 120;
    }) || null;
  }

  function collectMetaElements(card, titleEl, summaryEl) {
    const candidates = Array.from(card.querySelectorAll('div, span, p, li, td')).filter((node) => {
      if (!node || node === titleEl || node === summaryEl) return false;
      if (node.children.length > 1) return false;
      const text = cleanText(node.textContent);
      if (!text || text.length < 4 || text.length > 40) return false;
      if (APP.text.ignoreMeta.test(text)) return false;
      return APP.text.meta.test(text) || /[:：]/.test(text);
    });

    const unique = [];
    const seen = new Set();

    candidates.forEach((node) => {
      const key = cleanText(node.textContent);
      if (seen.has(key)) return;
      seen.add(key);
      unique.push(node);
    });

    return unique.slice(0, 8);
  }

  function ensureMetaGroup(card, metas) {
    if (!metas.length) return;
    let group = metas.find((node) => node.parentElement && node.parentElement.dataset.smuTaskMetaGroup === 'true')?.parentElement;

    if (!group) {
      group = document.createElement('div');
      group.dataset.smuTaskMetaGroup = 'true';
      const anchor = metas[0];
      anchor.parentElement.insertBefore(group, anchor);
    }

    metas.forEach((meta) => {
      meta.dataset.smuTaskMeta = 'true';
      if (meta.parentElement !== group) {
        group.appendChild(meta);
      }
    });
  }

  function enhanceTaskCard(card, actionEl) {
    if (!card) return;

    card.dataset.smuTaskCard = 'true';

    if (actionEl) {
      actionEl.dataset.smuTaskAction = 'primary';
      const actionButton = actionEl.querySelector('button, .btn');
      if (actionButton) {
        actionButton.dataset.smuTaskAction = 'primary';
      }
    }

    const titleEl = findTitleElement(card);
    if (titleEl) {
      titleEl.dataset.smuTaskTitle = 'true';
    }

    const summaryEl = findSummaryElement(card, titleEl);
    if (summaryEl) {
      summaryEl.dataset.smuTaskSummary = 'true';
    }

    const metaEls = collectMetaElements(card, titleEl, summaryEl);
    ensureMetaGroup(card, metaEls);
  }

  function enhanceTaskList() {
    if (!isTaskRoute()) return;

    document.body.dataset.smuPage = 'task-list';
    injectTaskStyles();

    const exactCards = findTaskCardsByRealSelectors();
    if (exactCards.length) {
      exactCards.forEach(enhanceRealTaskCard);
      log(`Task list enhanced with exact selectors: ${exactCards.length} card(s)`);
      return;
    }

    const actionEls = findActionElements();
    const cards = new Map();

    actionEls.forEach((actionEl) => {
      const card = findLikelyCard(actionEl);
      if (card) {
        cards.set(card, actionEl);
      } else {
        actionEl.dataset.smuTaskAction = 'primary';
      }
    });

    cards.forEach((actionEl, card) => enhanceTaskCard(card, actionEl));
    log(`Task list enhanced: ${cards.size} card(s), ${actionEls.length} action(s)`);
  }

  function enhanceTaskDetail() {
    if (!hasTaskDetailPage()) return;
    document.body.dataset.smuPage = 'task-detail';
    injectTaskDetailStyles();
    log('Task detail enhanced');
  }

  function enhanceLoginPage() {
    if (!isLoginRoute()) return;
    document.body.dataset.smuPage = 'login';
    injectLoginStyles();
    log('Login page enhanced');
  }

  let applyTimer = null;

  function applyEnhancements() {
    applyTheme();

    if (isLoginRoute()) {
      enhanceLoginPage();
    } else if (hasTaskDetailPage()) {
      enhanceTaskDetail();
    } else if (isTaskRoute()) {
      enhanceTaskList();
    } else {
      delete document.body.dataset.smuPage;
    }
  }

  function scheduleApplyEnhancements() {
    window.clearTimeout(applyTimer);
    applyTimer = window.setTimeout(applyEnhancements, 80);
  }

  function setupSPAWatcher() {
    let last = currentRoute();

    const observer = new MutationObserver(() => {
      const now = currentRoute();
      if (now !== last) {
        last = now;
      }
      scheduleApplyEnhancements();
    });

    observer.observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener('hashchange', scheduleApplyEnhancements);
    if (darkThemeQuery) {
      if (darkThemeQuery.addEventListener) {
        darkThemeQuery.addEventListener('change', applyTheme);
      } else if (darkThemeQuery.addListener) {
        darkThemeQuery.addListener(applyTheme);
      }
    }
  }

  function init() {
    injectBaseStyles();
    applyEnhancements();
    setupSPAWatcher();
    log(`Initialized v${APP.version}`);
  }

  init();
})();
