/*!
 * Villa Sanahama チャットボット v1.0（AIなし・仕込み回答のみ／日本語・英語）
 * 使い方
 *   サイト：<script src="https://islandexinfo.github.io/sanahama-chatbot/chatbot.js" defer></script>
 *   タブレット：tablet.html を開く（data-mode="tablet" で全画面表示）
 */
(function () {
  if (window.__sanahamaChatbotLoaded) return;
  window.__sanahamaChatbotLoaded = true;

  /* ===== 設定（淡い黄色を地に、文字は紺・線はゴールド。Villa Sanahama公式サイトの色に合わせています） ===== */
  var CONF = {
    siteId: 'サナハマ',
    /* 利用ログの送り先（GASのウェブアプリURL）。空のときは記録しません */
    logUrl: 'https://script.google.com/macros/s/AKfycbyReR84vpFOr4DZMwuDFTW3VkSn01AjQ82pospvE0OrG1ScCpS9VC13BFqxetGWhtvayQ/exec',
    avatar: '__AVATAR__',
    tel: '0980-79-9233',
    mail: 'info@villa-sanahama.com',
    site: 'https://villa-sanahama.com/',
    book: 'https://villa-sanahama.com/villasanahama-reserv',
    line: 'https://lin.ee/VHJQWT7',
    faq: 'https://villa-sanahama.com/faq',
    rooms: 'https://villa-sanahama.com/rooms',
    terms: 'https://villa-sanahama.com/transaction',
    insta: 'https://www.instagram.com/villa_sanahama/',
    yellow: '#fff1b8',
    gold: '#a98733',
    navy: '#1b1d36',
    ink: '#2b2b33'
  };
