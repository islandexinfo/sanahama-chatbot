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
    avatar: 'data:image/webp;base64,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',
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
  /* ===== 表示する言語（ready:true の言語だけが画面に出ます） ===== */
  var LANGS = [
    { id: 'ja', label: '日本語', welcome: 'ようこそ', choose: 'ご利用の言語を選んでください', ready: true },
    { id: 'en', label: 'English', welcome: 'Welcome', choose: 'Please choose your language', ready: true }
  ];

  /* ===== 決まり文句 ===== */
  var UI = {
    ja: {
      title: 'Villa Sanahama', sub: 'チャット相談｜ちはる', staff: 'スタッフ', name: 'ちはる',
      greetReply: 'こんにちは。ご質問を入力いただくか、下のボタンからお選びください。', thanksReply: 'どういたしまして。ほかにもお知りになりたいことがございましたら、お気軽にどうぞ。', logNote: 'いただいたご質問は、回答をよりよくするために記録しております。お名前やお電話番号などは入力しないようお願いいたします。', launcher: 'チャットで相談', placeholder: '質問を入力（例：駐車場）', send: '送信', close: '閉じる',
      lang: '言語', home: '最初に戻る',
      welcome: 'ようこそ', chooseLang: 'ご利用の言語を選んでください', soon: '準備中',
      greet: 'こんにちは。Villa Sanahamaスタッフのちはるです。\n知りたいことをボタンから選ぶか、下の欄に質問を入力してください。',
      pick: '知りたいことを選んでください。', more: 'ほかの質問を見る', morePick: 'こちらからお選びください。',
      back: '最初に戻る', solved: '疑問は解決しましたか？', yes: '解決した', no: '解決しない',
      thanks: 'お役に立ててよかったです。ほかにも気になることがあれば、お気軽にどうぞ。',
      maybe: 'こちらの質問でしょうか？', none: 'どれも違う',
      nohit: '申し訳ございません。お答えできる内容が見つかりませんでした。\n言葉を変えて入力するか、下のボタンから選んでください。',
      askStaff: 'スタッフに問い合わせる',
      contactWeb: 'お手数をおかけします。スタッフが直接お答えしますので、こちらからお問い合わせください。\n・[公式LINE]({line})\n・お電話：{tel}\n・メール：{mail}',
      contactTablet: 'お手数をおかけします。スタッフが直接お答えしますので、こちらまでご連絡ください。\n・お電話：{tel}\n・[公式LINE]({line})\nお怪我や体調不良など急ぎの場合は、「滞在中のこと」の「近くに病院はある？」もご覧ください。',
      cats: { yoyaku: '予約・料金', stay: '滞在中のこと', room: 'お部屋・設備', acc: 'アクセス・駐車場', osusume: '周辺・おすすめ' }
    },
    en: {
      title: 'Villa Sanahama', sub: 'Chat | Staff Chiharu', staff: 'Staff', name: 'Chiharu',
      greetReply: 'Hello! Please type your question or choose a topic below.', thanksReply: 'You\'re welcome. If there is anything else you would like to know, please feel free to ask.', logNote: 'Questions are recorded to help us improve our answers. Please do not enter your name, phone number or other personal details.', launcher: 'Chat with us', placeholder: 'Type a question (e.g. parking)', send: 'Send', close: 'Close',
      lang: 'Language', home: 'Start over',
      welcome: 'Welcome', chooseLang: 'Please choose your language', soon: 'Coming soon',
      greet: 'Hi! I\'m Chiharu, a staff member at Villa Sanahama.\nPlease choose a topic below or type your question.',
      pick: 'What would you like to know?', more: 'More questions', morePick: 'Here are more questions.',
      back: 'Back to start', solved: 'Did this answer your question?', yes: 'Yes, thanks', no: 'No',
      thanks: 'Glad I could help! Feel free to ask anything else.',
      maybe: 'Did you mean one of these?', none: 'None of these',
      nohit: 'Sorry, I couldn\'t find an answer to that.\nPlease try other words, or choose from the buttons below.',
      askStaff: 'Contact our staff',
      contactWeb: 'Sorry about that. Our staff will be happy to help. Please contact us here:\n・[Official LINE]({line})\n・Phone: 0980-79-9233 (from outside Japan: +81-980-79-9233)\n・Email: {mail}',
      contactTablet: 'Sorry about that. Our staff will be happy to help. Please contact us here:\n・Phone: 0980-79-9233 (from outside Japan: +81-980-79-9233)\n・[Official LINE]({line})\nIf someone is injured or feeling unwell, please also see "Is there a hospital nearby?" under "During Your Stay".',
      cats: { yoyaku: 'Booking & Prices', stay: 'During Your Stay', room: 'Rooms & Facilities', acc: 'Access & Parking', osusume: 'Local Tips' }
    }
  };

  var CAT_IDS = ['yoyaku', 'stay', 'room', 'acc', 'osusume'];

  /* ===== Q&A
     q / a / kw は言語ごと（ja, en）。a の中の [文字](URL) はリンク、{book} などは上の設定に置き換わります。
     top:1 … カテゴリを開いたときに最初にボタンで出す質問（各カテゴリ4つまで）
     chk:true … 要確認（【要確認】の部分を正しい内容に直してから公開してください） ===== */
  var QA = [
    /* --- 予約・料金 --- */
    { id: 'y1', cat: 'yoyaku', top: 1,
      q: { ja: '料金はいくら？', en: 'How much does it cost?' },
      a: {
        ja: '一棟まるごとの料金です（税込・10名様まで同じ料金）。\n【11月〜4月28日】\n・1泊目：39,000円／2泊目から：29,000円\n・11人目から：1名につき+3,900円\n【4月29日（GW）〜10月】\n・1泊目：55,000円／2泊目から：45,000円\n・11人目から：1名につき+5,500円\n※11人目からのお子様は、小学生+3,000円、幼児（布団あり）+2,000円です。\n\n2027年2月1日以降のご宿泊分から、料金が変わります（宮古島市の宿泊税を含みます）。\n【11月〜4月28日】1泊目45,000円／2泊目から35,000円（11人目から+4,500円）\n【4月29日〜10月】1泊目60,000円／2泊目から50,000円（11人目から+6,000円）\n\n[予約フォーム]({book})で日程と人数を選ぶと、料金の目安が表示されます。',
        en: 'Prices are for the whole villa (tax included, same price for up to 10 people).\n[Nov 1 - Apr 28]\n・First night: 39,000 yen / From the 2nd night: 29,000 yen\n・From the 11th person: +3,900 yen per person\n[Apr 29 (Golden Week) - Oct 31]\n・First night: 55,000 yen / From the 2nd night: 45,000 yen\n・From the 11th person: +5,500 yen per person\n*From the 11th person, children are +3,000 yen (elementary school age) and +2,000 yen (preschool age, with a futon).\n\nNew prices (including the Miyakojima City accommodation tax) apply to stays from February 1, 2027.\n[Nov 1 - Apr 28] First night 45,000 yen / From the 2nd night 35,000 yen (+4,500 yen from the 11th person)\n[Apr 29 - Oct 31] First night 60,000 yen / From the 2nd night 50,000 yen (+6,000 yen from the 11th person)\n\nSelect your dates and number of guests on the [booking form (Japanese)]({book}) to see an estimated price.'
      },
      kw: { ja: ['料金', '値段', 'いくら', '価格', '1泊', '一泊', '宿泊費', '費用', '金額', '宿泊料', '代金', '2027', '値上げ', '改定'], en: ['price', 'cost', 'how much', 'rate', 'fee', 'per night', 'yen', '2027'] } },
    { id: 'y2', cat: 'yoyaku', top: 1,
      q: { ja: '予約・空き状況の確認をしたい', en: 'How do I book or check availability?' },
      a: {
        ja: 'ご予約は[予約フォーム]({book})、または[予約専用の公式LINE]({line})からお申し込みいただけます。予約フォームのカレンダーで、空いている日をご確認いただけます。\n人数や日程のご相談は、お電話（{tel}）でもお受けしています。',
        en: 'You can book using our [booking form (Japanese)]({book}) or our [official LINE for bookings]({line}). The calendar on the booking form shows which dates are available.\nYou are also welcome to call us at 0980-79-9233 (from outside Japan: +81-980-79-9233) to discuss dates or group size.'
      },
      kw: { ja: ['予約', '空き', '空室', '泊まりたい', '申し込', '申込', '満室', 'かれんだー', 'らいん', 'line'], en: ['book', 'reserv', 'availab', 'vacan', 'calendar', 'line '] } },
    { id: 'y3', cat: 'yoyaku', top: 1,
      q: { ja: '支払い方法は？', en: 'How do I pay?' },
      a: {
        ja: 'お支払いは、事前の銀行振込またはクレジットカード決済で承っております。\n・銀行振込：ご予約確定後にお送りするお振込先へお振込みください。\n・クレジットカード：ご予約確定後に、決済用のQRコードを事前にお送りいたします。\nお支払いの期限は、お申し込みから1週間以内です。\nなお、現地でのお支払いは基本的に行っておりません。',
        en: 'Please pay in advance by bank transfer or credit card.\n・Bank transfer: We will send you our bank details after your booking is confirmed.\n・Credit card: After your booking is confirmed, we will send you a QR code for card payment.\nPlease complete payment within one week of making your booking.\nAs a rule, we do not accept payment at the villa.'
      },
      kw: { ja: ['支払', '払い', '振込', '振り込', '入金', 'かーど', 'くれじっと', '現金', '決済', '前払い', '期限', 'QR', 'きゅーあーる', 'カード'], en: ['pay', 'bank', 'transfer', 'card', 'credit', 'cash', 'deadline'] } },
    { id: 'y4', cat: 'yoyaku', top: 1,
      q: { ja: 'キャンセル料は？', en: 'What is the cancellation policy?' },
      a: {
        ja: 'キャンセル料は次のとおりです（宿泊料金に対して）。\n・宿泊日の8日前まで：無料\n・宿泊日の7〜5日前：20％\n・宿泊日の4〜3日前：30％\n・宿泊日の2日前〜前日：50％\n・宿泊日当日：100％\n・ご連絡のない不泊：100％\n※台風などによる航空便・船便の欠航など、やむを得ない事情がある場合は別途対応いたします。お電話（{tel}）か[公式LINE]({line})でご相談ください。',
        en: 'Cancellation fees (based on the accommodation charge):\n・8 or more days before your stay: free\n・7 to 5 days before: 20%\n・4 to 3 days before: 30%\n・2 days before or the day before: 50%\n・On the day of your stay: 100%\n・No-show without notice: 100%\n*If flights or ferries are cancelled because of a typhoon or other unavoidable reasons, we will consider your situation individually. Please call us at 0980-79-9233 or contact us on [LINE]({line}).'
      },
      kw: { ja: ['きゃんせる', '取り消し', '取消', '欠航', '日程変更', '返金', '台風', '何日前'], en: ['cancel', 'refund', 'flight', 'no-show', 'change date'] } },
    { id: 'y5', cat: 'yoyaku',
      q: { ja: '何人まで泊まれる？人数が変わったら？', en: 'How many people can stay? What if our group size changes?' },
      a: {
        ja: '最大20名様までご宿泊いただけます。\n10名様までは一律料金で、人数による変動はありません。11名様以上の場合は、ご宿泊日ごとに実際にお泊まりいただく人数で料金を計算します。滞在の途中で人数が変わる場合も、その日の人数で計算いたします。',
        en: 'Up to 20 people can stay.\nThe price is the same for up to 10 people. For 11 or more, we calculate the price for each night based on the number of people actually staying that night. If your group size changes during your stay, we use the number for each night.'
      },
      kw: { ja: ['何人', '何名', '人数', '定員', '最大', '大人数', '団体', 'ぐるーぷ', '20人', '20名', '11人', '途中'], en: ['how many', 'people', 'guests', 'group', 'capacity', 'maximum', 'max '] } },
    { id: 'y6', cat: 'yoyaku',
      q: { ja: '子どもの料金は？', en: 'Are there child rates?' },
      a: {
        ja: '10名様までは、お子様を含めて一律料金です。\n11人目からは、小学生が1名+3,000円、幼児（布団あり）が1名+2,000円です。\n添い寝のお子様（布団を使わない幼児）は料金がかからないため、人数に含めなくて大丈夫です。',
        en: 'For up to 10 people, the price is the same, including children.\nFrom the 11th person, children are +3,000 yen (elementary school age) and +2,000 yen (preschool age, with a futon) per person.\nYoung children who share a futon with an adult are free, so there is no need to include them in the number of guests.'
      },
      kw: { ja: ['子ども', '子供', 'こども', '子連れ', '赤ちゃん', '幼児', '小学生', '添い寝', '家族'], en: ['child', 'children', 'kid', 'baby', 'infant', 'family'] } },
    { id: 'y7', cat: 'yoyaku',
      q: { ja: '合宿プランはある？', en: 'Do you have a plan for training camps?' },
      a: {
        ja: '高校生以下の合宿限定のプランがございます（税込・10名様まで）。\n・4月29日（GW）〜10月：1泊40,000円\n・11月〜4月28日：1泊30,000円\n11名様以上は追加料金となります。合宿プランでは、タオルと歯ブラシは各自でご持参ください。\n詳しくはお電話（{tel}）か[公式LINE]({line})でお問い合わせください。',
        en: 'We have a special plan for training camps for high school students and younger (tax included, up to 10 people).\n・Apr 29 (Golden Week) - Oct 31: 40,000 yen per night\n・Nov 1 - Apr 28: 30,000 yen per night\nThere is an extra charge for 11 or more people. With this plan, please bring your own towels and toothbrushes.\nFor details, please call us at 0980-79-9233 or contact us on [LINE]({line}).'
      },
      kw: { ja: ['合宿', '部活', 'すぽーつ', '遠征', '学生', '高校', '中学', 'ちーむ'], en: ['camp', 'training', 'team', 'club', 'student', 'school', 'sports'] } },

    /* --- 滞在中のこと --- */
    { id: 's1', cat: 'stay', top: 1,
      q: { ja: 'チェックイン・チェックアウトの時間は？', en: 'What are the check-in and check-out times?' },
      a: {
        ja: 'チェックインは15:00から、チェックアウトは10:00までです。\nキーボックスを設置しておりますので、基本的にはセルフチェックインとなります。\nスタッフは宮古島におりますので、お困りごとがありましたらお気軽にご相談ください。到着予定の時間やフライトに合わせたご相談も承ります（お電話：{tel}／[公式LINE]({line})）。',
        en: 'Check-in is from 15:00 (3 PM), and check-out is by 10:00 (10 AM).\nThere is a key box at the villa, so check-in is usually self check-in.\nOur staff are based on Miyakojima, so please feel free to contact us if you need any help. We can also help you plan your arrival around your flight times (Phone: 0980-79-9233, from outside Japan: +81-980-79-9233 / [LINE]({line})).'
      },
      kw: { ja: ['ちぇっくいん', 'ちぇっくあうと', '何時', '時間', '到着', 'あーりー', 'れいと', '遅く', '早く', 'ふらいと', '飛行機', 'セルフ', 'せるふ', 'スタッフ'], en: ['check-in', 'check in', 'checkin', 'check-out', 'check out', 'checkout', 'what time', 'arrive', 'arrival', 'early', 'late', 'flight'] } },
    { id: 's2', cat: 'stay', top: 1,
      q: { ja: 'バルコニーに出てもいい？', en: 'Can we go out on the balcony?' },
      a: {
        ja: '風が大変強く危険なため、申し訳ございませんが、バルコニーへ出るのはお控えください。',
        en: 'We\'re sorry, but please do not go out on the balcony. The wind there is very strong and it is dangerous.'
      },
      kw: { ja: ['ばるこにー', 'べらんだ', '外に出', '屋上', 'てらす'], en: ['balcony', 'veranda', 'terrace', 'outside', 'rooftop'] } },
    { id: 's3', cat: 'stay', top: 1,
      q: { ja: 'BBQはできる？', en: 'Can we have a barbecue?' },
      a: {
        ja: '海が近く風が強いため、BBQはご遠慮いただいております。\nカセットコンロやホットプレートはございますので、屋内でお鍋やチャンプルーを作って楽しまれる方が多いです。',
        en: 'We\'re sorry, but barbecues are not allowed because the villa is close to the sea and the wind is strong.\nWe do have portable gas stoves and hot plates, and many guests enjoy cooking hot pot or Okinawan champuru (stir-fry) indoors.'
      },
      kw: { ja: ['ばーべきゅー', 'bbq', '焼肉', '炭', '火', 'こんろ', 'ほっとぷれーと', '鍋'], en: ['bbq', 'barbecue', 'grill', 'charcoal', 'stove', 'hot plate', 'hotpot', 'hot pot'] } },
    { id: 's4', cat: 'stay', top: 1,
      q: { ja: 'チェックアウトのときにすることは？', en: 'What should we do when we check out?' },
      a: {
        ja: 'チェックアウトは10:00までにお願いいたします。お帰りの際は、次のことをお願いいたします。\n①宿泊者全員の名簿をご記入ください（外国籍の方は、パスポート番号または在留カード番号もご記入ください）。\n②使ったシーツ・枕カバー・布団・タオルケット・タオル類はすべてはがして、2階の大広間の赤枠の場所にまとめて置いてください。\n③使ったエアコンと電気は、すべて消してください。\n④玄関の鍵を必ずかけて、鍵をキーボックスに戻してください。\nお忘れ物がないかも、あわせてご確認ください。ご協力ありがとうございます。またのお越しをお待ちしております。',
        en: 'Please check out by 10:00 AM. Before you leave, please:\n1. Fill out the guest register for all guests (foreign nationals, please also write your passport or residence card number).\n2. Remove all used sheets, pillowcases, futons, blankets and towels, and leave them together in the area marked with a red frame in the large hall on the 2nd floor.\n3. Turn off all air conditioners and lights you used.\n4. Lock the front door and return the key to the key box.\nPlease also check that you have not left anything behind. Thank you, and we hope to see you again.'
      },
      kw: { ja: ['ちぇっくあうと', '帰る', '出発', '退室', '鍵', 'かぎ', '戸締', '片付け', 'しーつ', '名簿', 'めいぼ', '布団', '片付け', '帰り'], en: ['check out', 'checkout', 'check-out', 'leave', 'leaving', 'key', 'departure'] } },
    { id: 's5', cat: 'stay',
      q: { ja: 'ゴミはどうすればいい？', en: 'What should we do with the trash?' },
      a: {
        ja: 'ゴミの分別にご協力をお願いいたします。ゴミ袋は、キッチンのシンク下のかごに入っています。\n【燃やせるゴミ】生ゴミ（水気をよく切ってください）・発泡スチロール・布製品・プラスチック類\n【資源ゴミ】缶・びん・ペットボトルをそれぞれ分けてください（ペットボトルのキャップとラベルは燃やせるゴミへ）\n分別したゴミは、まとめて室内に置いておいてください。清掃のときに回収いたします。ゴミ袋が複数になる場合は、中身が分かるよう透明の袋をお使いください。\n連泊で生ゴミがたまった場合は、屋外の洗濯機のまわりに置いていただいてもかまいません。ゴミ出しのカレンダーと場所は、冷蔵庫の横に貼ってある資料をご覧ください。',
        en: 'Thank you for helping us separate the trash. Trash bags are in the basket under the kitchen sink.\n[Burnable] Food scraps (please drain well), styrofoam, fabric, plastics\n[Recyclable] Please separate cans, glass bottles and PET bottles (PET bottle caps and labels go in burnable trash).\nPlease leave the sorted trash together inside the villa. We will collect it when we clean. If you have several bags, please use clear bags so the contents can be seen.\nIf food waste builds up during a longer stay, you may leave it outside near the washing machine. The garbage collection calendar and location are posted next to the refrigerator.'
      },
      kw: { ja: ['ごみ', '分別', '捨て', '缶', 'びん', 'ぺっとぼとる'], en: ['trash', 'garbage', 'rubbish', 'waste', 'recycl', 'bin '] } },
    { id: 's6', cat: 'stay',
      q: { ja: 'Wi-Fiは使える？', en: 'Is there Wi-Fi?' },
      a: {
        ja: 'はい、Wi-Fiをお使いいただけます。\n接続先（SSID）とパスワードは、館内のハウスブックの「WiFi／駐車場のご案内」のページに記載しています。',
        en: 'Yes, Wi-Fi is available.\nThe network name (SSID) and password are in the house book in the villa, on the "WiFi / Parking lot Information" page.'
      },
      kw: { ja: ['wifi', 'わいふぁい', 'いんたーねっと', 'ねっと', 'ぱすわーど', '電波'], en: ['wifi', 'wi-fi', 'internet', 'password', 'network'] } },
    { id: 's7', cat: 'stay',
      q: { ja: '虫は多い？', en: 'Are there many insects?' },
      a: {
        ja: '宮古島・伊良部島には、一年を通して虫がいます。また、この宿は昔の窓や建具をそのまま使っているため、建物のつくり上、虫が入ってくることがございます。\n・外出の際は、窓や玄関の戸締まりをお願いいたします。\n・夜はカーテンを下ろしてお過ごしください（明かりに虫が集まります）。\n・玄関の棚に殺虫剤をご用意しています。スタッフが常駐していないため、虫が出たときはお客様ご自身でのご対応をお願いいたします。\n殺虫剤がなくなった場合は、お電話（{tel}）か[公式LINE]({line})でお知らせください。補充いたします。お急ぎで近くのお店で購入された場合は、お知らせいただければ費用をお返しします。',
        en: 'There are insects on Miyako and Irabu Islands all year round. This villa also keeps its original old windows and fittings, so some insects may get in because of the structure of the building.\n・Please lock the windows and front door when you go out.\n・At night, please lower the curtains (lights attract insects).\n・Insect spray is on the shelf at the entrance. As there are no staff on site, please take care of any insects yourselves.\nIf the insect spray runs out, please call us at 0980-79-9233 or contact us on [LINE]({line}) and we will refill it. If you buy some at a nearby shop in a hurry, let us know and we will refund the cost.'
      },
      kw: { ja: ['虫', '蚊', 'ごきぶり', '蚊取', '殺虫', 'やもり', '虫が', '虫除', '殺虫', 'むし'], en: ['insect', 'bug', 'mosquito', 'cockroach', 'gecko', 'spray'] } },
    { id: 's8', cat: 'stay',
      q: { ja: '近くに病院はある？', en: 'Is there a hospital nearby?' },
      a: {
        ja: 'お怪我や体調不良のときは、次の病院をご案内しています。\n【徳洲会伊良部島診療所】\n内科・外科・小児科・総合医療\n伊良部前里添639-2\n月〜金 9:00〜12:00／14:00〜18:00、土曜は午前のみ、日曜休診\n【宮古島市休日夜間救急診療所】\n内科・小児科・外科\n平良字下里427-1（宮古病院の建物内）\n平日（月〜土）17:00〜23:00、日曜・休日13:00〜（受付は22:30まで）\n命に関わる緊急時は、迷わず119番に電話してください。',
        en: 'If someone is injured or feeling unwell, these are the nearest clinics:\n[Tokushukai Irabujima Clinic]\nInternal medicine, surgery, pediatrics, general care\n639-2 Irabu Maezatozoe\nMon-Fri 9:00-12:00 / 14:00-18:00, Sat mornings only, closed Sun\n[Miyakojima City Holiday & Night Emergency Clinic]\nInternal medicine, pediatrics, surgery\n427-1 Hirara Shimozato (inside Miyako Hospital)\nMon-Sat 17:00-23:00, Sun & holidays from 13:00 (last admission 22:30)\nIn a life-threatening emergency, call 119 for an ambulance.'
      },
      kw: { ja: ['病院', '診療所', '医者', 'けが', '怪我', '体調', '熱', '救急', '薬', '119'], en: ['hospital', 'clinic', 'doctor', 'injur', 'sick', 'ill ', 'fever', 'emergency', 'ambulance', 'medical'] } },

    /* --- お部屋・設備 --- */
    { id: 's9', cat: 'stay',
      q: { ja: 'タバコは吸える？', en: 'Can we smoke?' },
      a: {
        ja: '建物の中は禁煙です（加熱式タバコ・電子タバコも含みます）。おたばこは、玄関の外の灰皿をご利用ください。',
        en: 'Smoking is not allowed inside the building (including heated tobacco and e-cigarettes). Please use the ashtray outside the front door.'
      },
      kw: { ja: ['たばこ', 'タバコ', '煙草', '喫煙', '禁煙', '灰皿', 'あいこす', '電子たばこ'], en: ['smok', 'cigarette', 'tobacco', 'ashtray', 'vape', 'iqos'] } },
    { id: 's10', cat: 'stay',
      q: { ja: 'ペットと泊まれる？', en: 'Can we bring pets?' },
      a: {
        ja: '申し訳ございませんが、ペットを連れてのご利用はご遠慮いただいております。',
        en: 'We are sorry, but pets are not allowed.'
      },
      kw: { ja: ['ぺっと', '犬', 'いぬ', '猫', 'ねこ', '動物', '犬を', '犬と', 'いぬ', 'ねこ', '猫と', 'わんちゃん'], en: ['pet', 'dog', 'cat', 'animal'] } },
    { id: 's11', cat: 'stay',
      q: { ja: '泊まらない友人を呼んでもいい？', en: 'Can friends who are not staying visit us?' },
      a: {
        ja: 'ご宿泊の方以外の施設のご利用は、22時までとさせていただいております。\nお申し出のないまま宿泊人数が増えた場合は、お一人につき4,500円を申し受けますので、人数が変わるときは事前にご連絡ください。',
        en: 'Visitors who are not staying with us may use the villa until 10:00 PM.\nIf more people stay overnight than registered, we will charge 4,500 yen per extra person, so please let us know in advance if your group size changes.'
      },
      kw: { ja: ['友人', '友達', 'ともだち', '来客', '訪問', '遊びに', '呼んで', '人数が増'], en: ['visitor', 'friend', 'guest who', 'come over', 'visit us'] } },
    { id: 's12', cat: 'stay',
      q: { ja: '夜に外で飲んだり花火をしてもいい？', en: 'Can we drink outside at night or do fireworks?' },
      a: {
        ja: 'ご近所への配慮のため、夜21時以降の屋外での飲食はご遠慮ください。\nまた、敷地内での花火はできません。ご理解とご協力をお願いいたします。',
        en: 'Out of consideration for our neighbors, please do not eat or drink outdoors after 9:00 PM.\nFireworks are not allowed on the premises. Thank you for your understanding.'
      },
      kw: { ja: ['花火', 'はなび', '騒音', 'うるさ', '夜に外', '外で飲', '屋外', '近所', '花火'], en: ['firework', 'noise', 'loud', 'outside at night', 'drink outside', 'neighbor'] } },
    { id: 's13', cat: 'stay',
      q: { ja: '忘れ物をしたら？', en: 'What if we leave something behind?' },
      a: {
        ja: 'チェックアウトの前に、お忘れ物がないか必ずご確認ください。\n・食品のお忘れ物は、その日のうちに処分いたします。\n・そのほかのお忘れ物は1か月保管し、その間に現地でお渡しできなかった場合は処分いたします。\n郵送は基本的にお受けしておりませんが、どうしてもの場合は着払いで対応いたします。お電話（{tel}）か[公式LINE]({line})でご連絡ください。',
        en: 'Please check that you have not left anything behind before you check out.\n・Food left behind is thrown away the same day.\n・Other items are kept for one month. If they are not picked up at the villa during that time, they will be disposed of.\nAs a rule we do not mail items, but if it is really necessary we can send them by cash on delivery (you pay the shipping cost). Please call us at 0980-79-9233 or contact us on [LINE]({line}).'
      },
      kw: { ja: ['忘れ物', 'わすれもの', '落とし物', '置き忘れ', '郵送', '送って'], en: ['left behind', 'forgot', 'forgotten', 'lost item', 'lost and found', 'mail it'] } },
    { id: 's14', cat: 'stay',
      q: { ja: '鍵はどうなっている？', en: 'How does the key work?' },
      a: {
        ja: '玄関のポストの横にキーボックスがあり、その中に玄関の鍵が入っています。キーボックスの開け方は、館内のハウスブックでご案内しています。\n外出の際は、鍵をなくさないよう、毎回キーボックスに戻してください。戻したあとは、ダイヤルの番号を適当な数字にずらしてください。\n室内は土足禁止です。外靴を脱いでお上がりください。',
        en: 'There is a key box next to the mailbox by the front door, and the front door key is inside it. How to open the key box is explained in the house book in the villa.\nWhen you go out, please return the key to the key box every time so it does not get lost, then scramble the dial numbers.\nPlease take off your shoes before entering the villa.'
      },
      kw: { ja: ['鍵', 'かぎ', 'きーぼっくす', 'キーボックス', '暗証', '開け方', '入れない', '土足', '靴', '鍵を', '鍵の', '鍵が'], en: ['key', 'key box', 'lock', 'unlock', 'code', 'door', 'shoes'] } },
    { id: 's15', cat: 'stay',
      q: { ja: '物を壊してしまったら？困ったときの連絡先は？', en: 'Who should we contact if something breaks or we need help?' },
      a: {
        ja: '施設の物を壊したりなくしたりした場合や、設備で困ったことがある場合は、お電話（{tel}）か[公式LINE]({line})でお知らせください。お電話は5回目のコールからスタッフの携帯に転送されます。\n状況によっては修繕費をお願いすることがございますので、大切にご利用ください。ガラスや陶器を割ってしまった場合は、資源ゴミとして分けてください。',
        en: 'If you break or lose something, or have any trouble with the facilities, please call us at 0980-79-9233 (Japanese only; after the 5th ring the call is forwarded to a staff mobile phone) or contact us on [LINE]({line}).\nRepair costs may be charged depending on the situation, so please handle things with care. If you break glass or ceramics, please put the pieces in the recyclable trash.'
      },
      kw: { ja: ['壊', 'こわし', '割って', '割れ', '破損', '紛失', 'なくし', '故障', '困った', '連絡先', '緊急', '壊し', '壊れ'], en: ['broke', 'broken', 'damage', 'lost', 'not working', 'trouble', 'emergency contact'] } },
    { id: 's16', cat: 'stay',
      q: { ja: '地震や火事のときは？', en: 'What should we do in an earthquake or fire?' },
      a: {
        ja: '地震や火事などの災害が起きたときは、まずご自身の安全を確保してください。\n・避難場所：前里添多目的共同利用施設（宮古島市伊良部前里添536）\n・[伊良部地区のハザードマップ](https://www.city.miyakojima.lg.jp/kurashi/bousai/bousaijyouhou/files/irabu.pdf)\n・消防・救急：119／警察：110\n消火器と火災報知器の使い方は、館内のハウスブックに載っています。',
        en: 'In an earthquake, fire or other disaster, please make sure you are safe first.\n・Evacuation site: Maezato Multi-Purpose Shared Facility (536 Maezato, Irabu, Miyakojima City)\n・[Hazard map for the Irabu area (Japanese)](https://www.city.miyakojima.lg.jp/kurashi/bousai/bousaijyouhou/files/irabu.pdf)\n・Fire / ambulance: 119, Police: 110\nHow to use the fire extinguishers and fire alarms is explained in the house book in the villa.'
      },
      kw: { ja: ['地震', '火事', '火災', '災害', '避難', '津波', '台風', 'はざーど', '消火器'], en: ['earthquake', 'fire', 'disaster', 'evacuat', 'tsunami', 'typhoon', 'hazard', 'extinguisher'] } },
    { id: 'r1', cat: 'room', top: 1,
      q: { ja: 'どんなお部屋がある？', en: 'What rooms are there?' },
      a: {
        ja: '一棟まるごとご利用いただけます（最大20名様）。\n・個室（3F）：6畳、2〜4名\n・個室（2F）：6畳、2名、ベッドあり\n・大洋室（1F）：20畳、6名\n・和室（2F）：ご宿泊も可能で、奥にお食事や作業ができるスペースがあります\n・大和室（2F）：20畳。大きな円卓を囲んで、みんなで集まれます\n・ビュー・ルーム（3F）：海を眺めながら過ごせるスペース\n各部屋にエアコン、タオルがございます。写真は[館内・設備のページ]({rooms})をご覧ください。',
        en: 'You will have the whole villa to yourselves (up to 20 people).\n・Private room (3F): 6 tatami mats, 2-4 people\n・Private room (2F): 6 tatami mats, 2 people, with beds\n・Large Western-style room (1F): 20 tatami mats, 6 people\n・Japanese-style room (2F): for sleeping, with a space for meals or work at the back\n・Large Japanese-style room (2F): 20 tatami mats, with a big round table where everyone can gather\n・View room (3F): a space with an ocean view\nEach room has air conditioning and towels. See photos on the [Rooms & Facilities page (Japanese)]({rooms}).\n*1 tatami mat is about 1.6 m².'
      },
      kw: { ja: ['部屋', '間取り', '個室', '和室', '洋室', 'べっど', '布団', '寝る', '何部屋', '設備', '写真'], en: ['room', 'bedroom', 'bed', 'futon', 'layout', 'sleep', 'photo', 'facilit'] } },
    { id: 'r2', cat: 'room', top: 1,
      q: { ja: 'お風呂（浴槽）はある？', en: 'Is there a bathtub?' },
      a: {
        ja: '浴槽はございませんが、シャワールームをご利用いただけます。シャワールームは1室ですが、シャワーノズルが3か所あるので、ご家族やグループなら同時に使うこともできます。トイレは2Fと3Fに1つずつあります。\n湯船につかりたい方には、お車で30〜40分の[シギラ黄金温泉](https://shigira.com/onsen)（日帰り入浴・プールあり）がおすすめです。',
        en: 'There is no bathtub, but there is a shower room. It is one room with three shower heads, so family members or friends can use it at the same time. There are two toilets, one on the 2nd floor and one on the 3rd floor.\nIf you would like a hot bath, we recommend [Shigira Ogon Onsen](https://shigira.com/onsen), a hot spring with day-use baths and a pool, about 30-40 minutes by car.'
      },
      kw: { ja: ['風呂', '浴槽', '湯船', 'しゃわー', '温泉', 'といれ', '入浴'], en: ['bath', 'tub', 'shower', 'onsen', 'hot spring', 'toilet'] } },
    { id: 'r3', cat: 'room', top: 1,
      q: { ja: '洗濯機・乾燥機はある？', en: 'Is there a washing machine or dryer?' },
      a: {
        ja: 'ございます。どちらも無料でお使いいただけます。\n・洗濯機：浴室にある縦型洗濯機\n・乾燥機：キッチン横のガス乾燥機（8kgほどなら約90分で乾きます）',
        en: 'Yes, both are free to use.\n・Washing machine: a top-loading machine in the bathroom\n・Dryer: a gas dryer next to the kitchen (about 90 minutes for around 8 kg of laundry)'
      },
      kw: { ja: ['洗濯', '乾燥', 'らんどりー', '服', '洗剤'], en: ['wash', 'laundry', 'dryer', 'drying', 'clothes', 'detergent'] } },
    { id: 'r4', cat: 'room', top: 1,
      q: { ja: 'タオル・アメニティはある？持ち物は？', en: 'Are towels and toiletries provided? What should we bring?' },
      a: {
        ja: 'フェイスタオル・バスタオル・歯ブラシを人数分ご用意しています。シャンプー・リンス・ボディソープ・ドライヤーもございます。\n※合宿プランの場合、タオルと歯ブラシは各自でご持参ください。\n洗濯機と乾燥機は無料で使えます。シュノーケルなどのマリングッズも、ご宿泊の方は無料でお借りいただけます。\n必要な備品は、玄関の赤枠のスペースと、大広間のカーテンロールの中に入っています。',
        en: 'We provide face towels, bath towels and toothbrushes for each guest. Shampoo, conditioner, body soap and a hair dryer are also available.\n*With the training camp plan, please bring your own towels and toothbrushes.\nThe washing machine and dryer are free to use, and guests can borrow snorkel gear and other marine equipment for free.\nExtra supplies are in the area marked with a red frame by the entrance and behind the roll curtain in the large hall.'
      },
      kw: { ja: ['たおる', 'あめにてぃ', '歯ぶらし', 'しゃんぷー', 'りんす', 'ぼでぃそーぷ', 'どらいやー', '持ち物', '持っていく', '準備', '備品'], en: ['towel', 'amenit', 'toiletr', 'toothbrush', 'shampoo', 'soap', 'dryer', 'hair dryer', 'bring', 'pack'] } },
    { id: 'r5', cat: 'room',
      q: { ja: 'キッチンで料理できる？', en: 'Can we cook in the kitchen?' },
      a: {
        ja: 'はい。キッチン（2F）には冷蔵庫、包丁、鍋、コップ、調味料など、生活に必要なものが一式そろっています。カセットコンロやホットプレートもございます。\n買い出しには、徒歩2分の地元スーパー「Aコープ」が便利です。',
        en: 'Yes. The kitchen (2F) has everything you need, including a refrigerator, knives, pots, cups and basic seasonings. Portable gas stoves and hot plates are also available.\nFor groceries, the local supermarket "A-COOP" is just a 2-minute walk away.'
      },
      kw: { ja: ['きっちん', '台所', '料理', '自炊', '冷蔵庫', '包丁', '鍋', '食器', '調味料', '電子れんじ'], en: ['kitchen', 'cook', 'fridge', 'refrigerator', 'knife', 'pot', 'dish', 'microwave'] } },
    { id: 'r6', cat: 'room',
      q: { ja: 'マリングッズは借りられる？', en: 'Can we borrow snorkel gear?' },
      a: {
        ja: 'はい。シュノーケル、ショートフィン、マリンシューズ、ライフジャケットを数点、ご宿泊の方に無料でお貸ししています。お気軽にご利用ください。',
        en: 'Yes. We lend snorkels, short fins, marine shoes and life jackets to guests free of charge (limited numbers). Please feel free to use them.'
      },
      kw: { ja: ['まりん', 'しゅのーける', 'ふぃん', 'らいふじゃけっと', 'まりんしゅーず', '海', '泳', 'れんたる', '貸し'], en: ['snorkel', 'fin', 'life jacket', 'marine', 'swim', 'rent', 'borrow', 'beach'] } },
    { id: 'r7', cat: 'room',
      q: { ja: '仕事（ワーケーション）に使える？', en: 'Can we use the villa for work?' },
      a: {
        ja: 'はい。Wi-Fiがあり、海を眺めながら作業できる「ビュー・ルーム」や、大人数でミーティングができる大和室（20畳）もございます。企業のワーケーションや研修、合宿にもご利用いただいています。',
        en: 'Yes. There is Wi-Fi, a "view room" where you can work while looking out at the sea, and a large Japanese-style room (20 tatami mats) for group meetings. The villa is also used for company workcations, training and retreats.'
      },
      kw: { ja: ['仕事', 'わーけーしょん', 'りもーと', 'てれわーく', '研修', '会議', 'みーてぃんぐ', '企業', '社員旅行'], en: ['work', 'workation', 'remote', 'meeting', 'company', 'business', 'retreat', 'office'] } },

    /* --- アクセス・駐車場 --- */
    { id: 'a1', cat: 'acc', top: 1,
      q: { ja: '場所・アクセスは？', en: 'Where is the villa and how do I get there?' },
      a: {
        ja: '住所：沖縄県宮古島市伊良部前里添227（伊良部島の佐良浜エリア）\n・宮古空港から車で約25分\n・下地島空港から車で約12分\n[Googleマップで見る](https://www.google.com/maps/search/?api=1&query=%E6%B2%96%E7%B8%84%E7%9C%8C%E5%AE%AE%E5%8F%A4%E5%B3%B6%E5%B8%82%E4%BC%8A%E8%89%AF%E9%83%A8%E5%89%8D%E9%87%8C%E6%B7%BB227)',
        en: 'Address: 227 Irabu Maezatozoe, Miyakojima City, Okinawa (Sarahama area of Irabu Island)\n・About 25 minutes by car from Miyako Airport\n・About 12 minutes by car from Shimojishima Airport\n[Open in Google Maps](https://www.google.com/maps/search/?api=1&query=%E6%B2%96%E7%B8%84%E7%9C%8C%E5%AE%AE%E5%8F%A4%E5%B3%B6%E5%B8%82%E4%BC%8A%E8%89%AF%E9%83%A8%E5%89%8D%E9%87%8C%E6%B7%BB227)'
      },
      kw: { ja: ['場所', '住所', 'あくせす', '行き方', '空港', '地図', 'まっぷ', '何分', '伊良部', '佐良浜', '下地島'], en: ['where', 'address', 'access', 'airport', 'map', 'location', 'directions', 'get there', 'irabu'] } },
    { id: 'a2', cat: 'acc', top: 1,
      q: { ja: '空港からの送迎はある？', en: 'Do you offer airport pickup?' },
      a: {
        ja: '申し訳ございません。送迎は現在行っておりません。レンタカーのご利用をおすすめします。',
        en: 'We\'re sorry, but we do not offer airport pickup at the moment. We recommend renting a car.'
      },
      kw: { ja: ['送迎', '迎え', 'れんたかー', 'たくしー', 'ばす停', '路線ばす', '移動手段'], en: ['pickup', 'pick up', 'shuttle', 'transfer', 'taxi', 'rental car', 'rent a car', 'bus '] } },
    { id: 'a3', cat: 'acc', top: 1,
      q: { ja: '駐車場はある？', en: 'Is there parking?' },
      a: {
        ja: 'はい、4台まで駐車できます。ご自由にお使いください。\n近隣の方の通り道にもなっていますので、人が通れるスペースは空けて駐車してください。',
        en: 'Yes, there is parking for up to 4 cars. Feel free to use it.\nAs this is also a path for our neighbors, please leave enough space for people to walk through.'
      },
      kw: { ja: ['駐車', 'ちゅうしゃ', '車', 'ぱーきんぐ', '何台'], en: ['parking', 'park ', 'car ', 'cars'] } },

    /* --- 周辺・おすすめ --- */
    { id: 'a4', cat: 'acc',
      q: { ja: 'タクシーや運転代行は呼べる？', en: 'Can we call a taxi or a designated driver?' },
      a: {
        ja: 'はい。伊良部島を中心に走っているタクシー会社は次のとおりです。\n・開発タクシー：0980-78-3774\n・新生タクシー：0980-78-3326\n宮古島のタクシー会社もご利用いただけます（まるちくタクシー 0980-72-2005／協栄タクシー 0980-72-0799／太平タクシー 0980-72-2717／でいごタクシー 0980-74-2053）。\nお酒を飲んだあとの運転代行は、うるか運転代行（090-1948-5310）、運転代行SANSAN（090-6864-3300）、運転代行TOMORI（090-3796-5171）がございます。',
        en: 'Yes. These taxi companies mainly serve Irabu Island:\n・Kaihatsu Taxi: 0980-78-3774\n・Shinsei Taxi: 0980-78-3326\nYou can also use taxis from Miyako Island (Maruchiku Taxi 0980-72-2005 / Kyoei Taxi 0980-72-0799 / Taihei Taxi 0980-72-2717 / Deigo Taxi 0980-74-2053).\nIf you have been drinking, designated driver (daiko) services are available: Uruka 090-1948-5310, SANSAN 090-6864-3300, TOMORI 090-3796-5171. Please note that most of these companies speak Japanese only.'
      },
      kw: { ja: ['たくしー', 'タクシー', '代行', '運転代行', '飲んだ'], en: ['taxi', 'cab', 'designated driver', 'daiko', 'drunk'] } },
    { id: 'o1', cat: 'osusume', top: 1,
      q: { ja: '近くにスーパー・コンビニはある？', en: 'Is there a supermarket or convenience store nearby?' },
      a: {
        ja: 'ございます。伊良部島の地元スーパー「[Aコープ](https://villa-sanahama.com/news/a-coop)」まで徒歩2分です（20:00まで）。徒歩10分ほどのところにコンビニもあります。',
        en: 'Yes. The local supermarket "[A-COOP](https://villa-sanahama.com/news/a-coop)" (Japanese page) is a 2-minute walk away (open until 20:00). There is also a convenience store about a 10-minute walk away.'
      },
      kw: { ja: ['すーぱー', 'こんびに', '買い物', '買い出し', 'こーぷ', '食材', 'お酒', '店'], en: ['supermarket', 'grocer', 'convenience', 'store', 'shop', 'coop', 'alcohol', 'beer'] } },
    { id: 'o2', cat: 'osusume', top: 1,
      q: { ja: 'おすすめの飲食店は？', en: 'Any restaurant recommendations?' },
      a: {
        ja: 'たくさんございます。なかでも、佐良浜港の「おーばんまい食堂」、サナハマから徒歩数分のカフェ「海と小道」、居酒屋「縁と輪」がおすすめです。\nほかのお店は[グルメマップ](https://villa-sanahama.com/news/gourmet_map)にまとめています。',
        en: 'There are many. Our favorites are "Obanmai Shokudo" at Sarahama Port, the cafe "Umi to Komichi" a few minutes\' walk from the villa, and the izakaya (Japanese pub) "En to Wa".\nFor more places, see our [gourmet map (Japanese)](https://villa-sanahama.com/news/gourmet_map).'
      },
      kw: { ja: ['飲食', 'ご飯', 'ごはん', 'らんち', 'でぃなー', '食事', '居酒屋', 'かふぇ', 'ぐるめ', '食堂', '外食'], en: ['restaurant', 'eat', 'food', 'lunch', 'dinner', 'cafe', 'izakaya', 'pub', 'gourmet'] } },
    { id: 'o3', cat: 'osusume', top: 1,
      q: { ja: '近くに温泉はある？', en: 'Is there a hot spring nearby?' },
      a: {
        ja: 'お車で30〜40分ほどの場所に、日帰り入浴ができる[シギラ黄金温泉](https://shigira.com/onsen)（プール併設）がございます。観光やドライブの途中に立ち寄るのもおすすめです。',
        en: '[Shigira Ogon Onsen](https://shigira.com/onsen), a hot spring with day-use baths and a pool, is about 30-40 minutes away by car. It makes a nice stop while sightseeing or driving around.'
      },
      kw: { ja: ['温泉', '銭湯', 'しぎら', '大浴場', 'ぷーる'], en: ['onsen', 'hot spring', 'shigira', 'spa', 'pool'] } },
    { id: 'o4', cat: 'osusume', top: 1,
      q: { ja: 'どんな生き物に会える？', en: 'What animals might we see?' },
      a: {
        ja: '伊良部島の自然の中では、こんな生き物に出会えるかもしれません。\n・ヤモリ：虫を食べてくれる沖縄の人気者。鳴き声もかわいいです\n・ミヤコキンカメムシ：エメラルド色に輝く「生きる宝石」。見られたらラッキーです\n・ミヤコカナヘビ：宮古・八重山諸島にしかいない、小さな恐竜のようなトカゲです\n写真は[よくあるご質問のページ]({faq})でご覧いただけます。',
        en: 'You may meet these creatures in the nature of Irabu Island:\n・Geckos: popular in Okinawa because they eat insects. Their chirping is cute, too.\n・Miyako jewel bug: a shining emerald-green "living jewel". You\'re lucky if you spot one!\n・Miyako grass lizard: found only in the Miyako and Yaeyama Islands. It looks like a tiny dinosaur.\nSee photos on our [FAQ page (Japanese)]({faq}).'
      },
      kw: { ja: ['生き物', '動物', 'やもり', 'かめむし', 'かなへび', 'とかげ', '自然'], en: ['animal', 'wildlife', 'gecko', 'lizard', 'bug', 'creature', 'nature'] } }
  ];
  /* ===== 文字の正規化 ===== */
  function normJa(s) {
    s = (s || '').normalize('NFKC').toLowerCase();
    s = s.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); });
    return s.replace(/[\s\-ー・、。,.!?！？「」『』()（）]/g, '');
  }
  function normEn(s) {
    s = (s || '').normalize('NFKC').toLowerCase().replace(/[^a-z0-9\-]+/g, ' ');
    return ' ' + s.replace(/\s+/g, ' ').trim() + ' ';
  }
  function bigrams(s) {
    var r = {};
    for (var i = 0; i < s.length - 1; i++) r[s.substr(i, 2)] = 1;
    return r;
  }
  var idx = {};
  function index(lang) {
    if (idx[lang]) return idx[lang];
    var en = lang === 'en';
    idx[lang] = QA.map(function (x) {
      var kws = (x.kw[lang] || []).map(function (k) { return en ? normEn(k).trim() + (/ $/.test(k) ? ' ' : '') : normJa(k); })
        .filter(function (k) { return k.length >= 2; });
      return { x: x, kw: kws, nq: en ? normEn(x.q[lang]) : normJa(x.q[lang]) };
    });
    return idx[lang];
  }
  function search(text, lang) {
    var en = lang === 'en';
    var t = en ? normEn(text) : normJa(text);
    if (!t.trim()) return [];
    var tb = bigrams(t);
    var res = index(lang).map(function (o) {
      var sc = 0;
      o.kw.forEach(function (k) {
        var hit = en ? t.indexOf(' ' + k) >= 0 : t.indexOf(k) >= 0;
        if (hit) sc += 2 + Math.min(k.length, 4);
      });
      var qb = bigrams(o.nq), h = 0, n = 0;
      for (var b in qb) { n++; if (tb[b]) h++; }
      if (n) sc += (h / n) * (en ? 4 : 6);
      return { x: o.x, s: sc };
    }).filter(function (r) { return r.s >= 3; });
    res.sort(function (a, b) { return b.s - a.s; });
    return res.slice(0, 3);
  }

  /* ===== 状態 ===== */
  var MODE = (function () {
    var m = (document.currentScript && document.currentScript.getAttribute('data-mode')) || '';
    if (!m) { try { m = new URLSearchParams(location.search).get('mode') || ''; } catch (e) {} }
    return m === 'tablet' ? 'tablet' : 'site';
  })();
  var TAB = MODE === 'tablet';
  var IDLE_MS = 120000; /* タブレット：操作がないと最初の画面に戻るまでの時間 */

  function readyLang(id) { return LANGS.some(function (l) { return l.id === id && l.ready; }); }
  function detectLang() {
    try { var saved = localStorage.getItem('sanahamaChatLang'); if (saved && readyLang(saved)) return saved; } catch (e) {}
    var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'ja').toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('zh') === 0 && readyLang('zh')) return 'zh';
    if (nav.indexOf('ko') === 0 && readyLang('ko')) return 'ko';
    return 'en';
  }
  var L = TAB ? 'ja' : detectLang();
  function U(key) { return (UI[L] && UI[L][key] !== undefined) ? UI[L][key] : UI.en[key]; }
  function fill(s) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return CONF[k] !== undefined ? CONF[k] : m; });
  }

  /* ===== 画面 ===== */
  var host = document.createElement('div');
  host.id = 'sanahama-chatbot';
  document.body.appendChild(host);
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
  var T = CONF.yellow, B = CONF.navy, G = CONF.gold;

  var css = '' +
    ':host{all:initial}' +
    '*{box-sizing:border-box;font-family:"Hiragino Maru Gothic ProN","Hiragino Sans","Noto Sans JP","Noto Sans TC","Noto Sans KR","Yu Gothic",Meiryo,sans-serif;letter-spacing:.02em}' +
    'button{font:inherit}' +
    /* 右下の「チャットで相談」ボタン */
    '.btn{position:fixed;right:20px;bottom:var(--sc-bottom,24px);transition:bottom .25s;z-index:2147483000;display:flex;align-items:center;gap:10px;height:66px;padding:0 22px 0 8px;border:0;border-radius:64px;background:' + T + ';color:' + B + ';cursor:pointer;box-shadow:0 6px 18px rgba(27,29,54,.25),inset 0 0 0 1.5px ' + G + ';transition:transform .2s}' +
    '.btn::after{content:"";position:absolute;right:34px;bottom:-11px;border-style:solid;border-width:12px 0 0 14px;border-color:' + T + ' transparent transparent transparent}' +
    '.btn:hover{transform:translateY(-2px)}' +
    '.btn .av{width:52px;height:52px;border:3px solid #fff}' +
    '.bt small{color:#5b4a1c}' +
    '.bt{display:flex;flex-direction:column;align-items:flex-start;line-height:1.25}' +
    '.bt b{font-size:17px;font-weight:700}' +
    '.bt small{font-size:11.5px;font-weight:400;letter-spacing:.03em;margin-top:2px;display:flex;align-items:center;gap:4px}' +
    '.gl{width:13px;height:13px;flex:none}.cv{width:12px;height:12px;flex:none}' +
    '.btn.hide{display:none}' +
    'button:focus-visible{outline:3px solid ' + B + ';outline-offset:2px}' +
    /* ウィンドウ */
    '.win{position:fixed;right:20px;bottom:24px;z-index:2147483001;width:370px;height:min(620px,calc(100vh - 48px));background:#fffcf0;border-radius:16px;box-shadow:0 12px 40px rgba(27,29,54,.28);display:none;flex-direction:column;overflow:hidden}' +
    '.win.open{display:flex}' +
    '.hd{background:' + T + ';color:' + B + ';border-bottom:1px solid #e8d48f;padding:12px 14px;display:flex;align-items:center;gap:10px}' +
    '.hd .tt{font-size:16px;flex:1;font-weight:700;line-height:1.3;min-width:0}' +
    '.hd .tt span,.hd small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.hd small{font-size:11.5px;font-weight:400;opacity:.95}' +
    '.hd .av{width:42px;height:42px}' +
    '.ib{background:rgba(255,255,255,.75);border:1px solid #e3cf86;color:' + B + ';border-radius:64px;padding:0 10px;height:34px;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap;display:flex;align-items:center;gap:4px;flex:none}' +
    '.ib .gl{width:15px;height:15px}' +
    '.ib:hover{background:#fff}' +
    '.ib:focus-visible,.x:focus-visible{outline:3px solid ' + B + ';outline-offset:1px}' +
    '.x{background:none;border:0;color:' + B + ';font-size:26px;line-height:1;cursor:pointer;width:40px;height:40px;margin:-8px -6px -8px 0}' +
    '.log{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px}' +
    '.av{flex:none;width:38px;height:38px;border-radius:50%;overflow:hidden;background:' + T + ';color:' + B + ';display:flex;align-items:center;justify-content:center;font-weight:700;border:2px solid #fff;box-shadow:0 1px 3px rgba(27,29,54,.18)}' +
    '.av img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.av.hide{visibility:hidden;height:0}' +
    '.row{display:flex;gap:8px;align-items:flex-start;align-self:flex-start;max-width:92%}' +
    '.nm{font-size:11.5px;color:#6e6650;margin:0 0 2px 2px}' +
    '.m{padding:10px 13px;border-radius:8px;font-size:14.5px;line-height:1.7;white-space:pre-wrap;word-break:break-word;color:' + CONF.ink + '}' +
    '.bot{background:#fff;border:1px solid #efe2b8;border-top-left-radius:2px}' +
    '.me{background:' + T + ';color:' + B + ';border:1px solid #e8d48f;align-self:flex-end;max-width:86%;border-top-right-radius:2px}' +
    '.bot a{color:#7a5d17;font-weight:700}' +
    '.chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;margin-left:46px;max-width:calc(96% - 46px)}' +
    '.chip{border:1.5px solid ' + G + ';background:#fff;color:' + B + ';border-radius:64px;padding:8px 14px;font-size:13.5px;cursor:pointer;text-align:left;min-height:38px}' +
    '.chip:not(:disabled):hover{background:' + T + ';color:' + B + '}' +
    '.chip.sub{border-color:#d8cba0;color:#5f5946}' +
    '.chip:disabled{opacity:.45;cursor:default}' +
    '.typing{display:flex;gap:5px;align-items:center;padding:14px 16px}' +
    '.typing i{width:7px;height:7px;border-radius:50%;background:' + G + ';opacity:.35;display:block}' +
    '@media(prefers-reduced-motion:no-preference){.typing i{animation:dot 1s infinite}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}.m,.chips{animation:fi .25s ease}}' +
    '@keyframes dot{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}' +
    '@keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '.ft{display:flex;gap:8px;padding:10px;background:#fff;border-top:1px solid #efe2b8}' +
    '.nt{margin:0;padding:0 12px 9px;background:#fff;font-size:11px;line-height:1.5;color:#7d8a91}.nt:empty{display:none}.tab .nt{font-size:13px;padding:0 max(24px,calc((100% - 860px)/2)) 12px}' +
    '.in{flex:1;border:1.5px solid #ddd2ac;border-radius:8px;padding:10px 12px;font-size:16px;outline:none;min-width:0;color:' + CONF.ink + '}' +
    '.in:focus{border-color:' + G + '}' +
    '.send{border:1.5px solid ' + G + ';background:' + T + ';color:' + B + ';border-radius:64px;padding:0 18px;font-size:14px;font-weight:700;cursor:pointer;min-height:44px}' +
    /* 言語選択画面 */
    '.lang{position:absolute;inset:0;background:#fffcf0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;z-index:2}' +
    '.lang.show{display:flex}' +
    '.lang .av{width:96px;height:96px;border-width:4px}' +
    '.lang h2{margin:4px 0 0;font-size:24px;color:' + B + ';line-height:1.3}' +
    '.lang p{margin:0 0 6px;color:#5f5946;font-size:14px;line-height:1.6}' +
    '.lgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:420px}' +
    '.lb{border:2px solid ' + G + ';background:#fff;color:' + B + ';border-radius:14px;padding:14px 10px;font-size:17px;font-weight:700;cursor:pointer;min-height:64px}' +
    '.lb:not(:disabled):hover,.lb.cur{background:' + T + ';color:' + B + '}' +
    '.lb small{display:block;font-size:11.5px;font-weight:400;margin-top:2px}' +
    '.lb:disabled{border-color:#ddd2ac;color:#a39b80;cursor:default}' +
    '.lx{position:absolute;top:10px;right:10px;background:none;border:0;font-size:26px;color:#5f5946;cursor:pointer;width:44px;height:44px}' +
    '.win{position:fixed}' +
    '.body{position:relative;flex:1;display:flex;flex-direction:column;min-height:0}' +
    '@media(max-width:520px){.win{right:0;bottom:0;width:100%;height:100%;border-radius:0}.btn{right:12px;bottom:var(--sc-bottom-sp,16px);height:58px;padding:0 16px 0 6px}.btn .av{width:46px;height:46px}.bt b{font-size:15px}.bt small{font-size:11px}}' +
    /* タブレット用（全画面・大きい文字） */
    '.tab .win{inset:0;width:100%;height:100%;border-radius:0;box-shadow:none}' +
    '.tab .hd{padding:16px 24px}' +
    '.tab .hd .tt{font-size:21px}.tab .hd small{font-size:13.5px}.tab .hd .av{width:52px;height:52px}' +
    '.tab .ib{height:42px;font-size:15px;padding:0 16px}' +
    '.tab .log{padding:22px max(24px,calc((100% - 860px)/2));gap:14px}' +
    '.tab .m{font-size:18px;padding:14px 18px}.tab .nm{font-size:13.5px}' +
    '.tab .av{width:48px;height:48px}' +
    '.tab .chips{margin-left:58px;gap:10px}' +
    '.tab .chip{font-size:17px;padding:12px 20px;min-height:52px}' +
    '.tab .ft{padding:14px max(24px,calc((100% - 860px)/2))}' +
    '.tab .in{font-size:18px;padding:14px 16px}.tab .send{font-size:17px;padding:0 26px;min-height:54px}' +
    '.tab .lang .av{width:130px;height:130px}.tab .lang h2{font-size:32px}.tab .lang p{font-size:17px}' +
    '.tab .lgrid{max-width:560px;gap:14px}.tab .lb{font-size:22px;min-height:84px}' +
    /* タブレット用の画面をスマホで開いたとき：見出しの名前が隠れないよう、ボタンを小さくして言語ボタンは地球儀だけにする */
    '@media(max-width:600px){.tab .hd{padding:10px 12px;gap:8px}.tab .hd .tt{font-size:16px}.tab .hd small{font-size:11.5px}.tab .hd .av{width:40px;height:40px}.tab .ib{height:36px;font-size:13px;padding:0 10px}.tab .lbtn span{display:none}.tab .lbtn .gl{width:18px;height:18px}.tab .log{padding:14px 12px;gap:10px}.tab .m{font-size:15.5px;padding:10px 13px}.tab .av{width:38px;height:38px}.tab .chips{margin-left:46px;gap:6px}.tab .chip{font-size:14.5px;padding:9px 14px;min-height:42px}.tab .ft{padding:10px}.tab .in{font-size:16px;padding:10px 12px}.tab .send{font-size:14px;padding:0 18px;min-height:44px}.tab .lang .av{width:96px;height:96px}.tab .lang h2{font-size:24px}.tab .lang p{font-size:14px}.tab .lb{font-size:17px;min-height:64px}}' +
    /* サイト版をとても狭い画面で開いたとき */
    '@media(max-width:360px){.lbtn span{display:none}}';

  var GLOBE = '<svg class="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
  var CHEV = '<svg class="cv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  function avHtml() {
    var safe = String(CONF.avatar).replace(/["<>]/g, '');
    return '<span class="av">' + (safe ? '<img src="' + safe + '" alt="">' : 'ち') + '</span>';
  }

  root.innerHTML = '<style>' + css + '</style><div class="wrap' + (TAB ? ' tab' : '') + '">' +
    (TAB ? '' : '<button class="btn" type="button">' + avHtml() + '<span class="bt"><b class="bl"></b><small class="bs"></small></span></button>') +
    '<div class="win" role="dialog">' +
    '<div class="hd">' + avHtml() + '<div class="tt"><span class="t1"></span><small class="t2"></small></div>' +
    '<button class="ib lbtn" type="button"></button>' +
    (TAB ? '<button class="ib hbtn" type="button"></button>' : '<button class="x" type="button">×</button>') +
    '</div>' +
    '<div class="body"><div class="log" aria-live="polite"></div>' +
    '<form class="ft"><input class="in" type="text"><button class="send" type="submit"></button></form><p class="nt"></p>' +
    '<div class="lang">' + (TAB ? '' : '<button class="lx" type="button">×</button>') + avHtml() +
    '<h2 class="lh"></h2><p class="lp"></p><div class="lgrid"></div></div></div>' +
    '</div></div>';

  var $ = function (s) { return root.querySelector(s); };
  var wrap = $('.wrap'), win = $('.win'), log = $('.log'), inp = $('.in'), btn = $('.btn'), langEl = $('.lang');
  var started = false, lastWho = '', gen = 0;

  function applyText() {
    if (btn) {
      /* 今の言語以外で使える言語を、その言語の文字で並べる（例：日本語の画面なら「English OK」） */
      var others = LANGS.filter(function (l) { return l.ready && l.id !== L; }).map(function (l) { return l.label; });
      var hint = others.length === 1 ? others[0] + ' OK' : others.join('・');
      btn.setAttribute('aria-label', U('launcher') + ' (' + hint + ')');
      $('.bl').textContent = U('launcher');
      $('.bs').innerHTML = GLOBE + '<span></span>';
      $('.bs span').textContent = hint;
    }
    win.setAttribute('aria-label', U('title'));
    $('.t1').textContent = U('title');
    $('.t2').textContent = U('sub');
    var cur = LANGS.filter(function (l) { return l.id === L; })[0];
    $('.lbtn').innerHTML = GLOBE + '<span></span>' + CHEV;
    $('.lbtn span').textContent = cur ? cur.label : U('lang');
    $('.lbtn').setAttribute('aria-label', U('lang') + ': ' + (cur ? cur.label : ''));
    if (TAB) $('.hbtn').textContent = U('home'); else $('.x').setAttribute('aria-label', U('close'));
    inp.placeholder = U('placeholder');
    $('.nt').textContent = U('logNote') || '';
    inp.setAttribute('aria-label', U('placeholder'));
    $('.send').textContent = U('send');
    var ready = LANGS.filter(function (l) { return l.ready; });
    $('.lh').textContent = TAB ? ready.map(function (l) { return l.welcome; }).join(' / ') : U('welcome');
    $('.lp').textContent = TAB ? ready.map(function (l) { return l.choose; }).join('\n') : U('chooseLang');
    $('.lp').style.whiteSpace = 'pre-line';
    var grid = $('.lgrid');
    grid.innerHTML = '';
    ready.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lb' + (l.id === L && !TAB ? ' cur' : '');
      b.textContent = l.label;
      b.onclick = function () { setLang(l.id); };
      grid.appendChild(b);
    });
  }

  function showLang(on) {
    langEl.classList.toggle('show', on);
    if (TAB) root.querySelectorAll('.hd .ib').forEach(function (b) { b.style.visibility = on ? 'hidden' : ''; });
  }

  function setLang(id) {
    track('lang', (LANGS.filter(function (l) { return l.id === id; })[0] || {}).label || id);
    L = id;
    if (!TAB) { try { localStorage.setItem('sanahamaChatLang', id); } catch (e) {} }
    applyText();
    showLang(false);
    restart();
  }

  function restart() {
    gen++;
    queue = Promise.resolve();
    log.innerHTML = '';
    lastWho = '';
    home();
  }

  function scroll() {
    try { log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }); } catch (e) { log.scrollTop = log.scrollHeight; }
  }

  /* 表示の順番待ち：ボットの発言は「入力中…」を挟んで1つずつ出す */
  var queue = Promise.resolve();
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function later(fn) {
    var g = gen;
    queue = queue.then(function () { if (g === gen) return fn(); }).catch(function () {});
  }

  function renderText(el, text) {
    text = fill(text);
    var re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(text))) {
      el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = document.createElement('a');
      a.href = m[2]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = m[1];
      el.appendChild(a);
      last = re.lastIndex;
    }
    el.appendChild(document.createTextNode(text.slice(last)));
  }

  function botRow(withName) {
    var el = document.createElement('div');
    el.className = 'row';
    var first = lastWho !== 'bot';
    var tmp = document.createElement('span');
    tmp.innerHTML = avHtml();
    var av = tmp.firstChild;
    if (!first) av.className += ' hide';
    el.appendChild(av);
    var col = document.createElement('div');
    if (first && withName) {
      var nm = document.createElement('div');
      nm.className = 'nm';
      nm.textContent = U('name');
      col.appendChild(nm);
    }
    el.appendChild(col);
    return { el: el, col: col };
  }

  function render(text, who) {
    if (who === 'me') log.querySelectorAll('.chip').forEach(function (x) { x.disabled = true; });
    var d = document.createElement('div');
    d.className = 'm ' + who;
    renderText(d, text);
    if (who === 'bot') {
      var row = botRow(true);
      row.col.appendChild(d);
      log.appendChild(row.el);
    } else {
      log.appendChild(d);
    }
    lastWho = who;
    scroll();
  }

  function say(text, who) {
    who = who || 'bot';
    if (who === 'me') { render(text, 'me'); return; }
    later(function () {
      var row = botRow(false);
      var dots = document.createElement('div');
      dots.className = 'm bot typing';
      dots.innerHTML = '<i></i><i></i><i></i>';
      row.col.appendChild(dots);
      log.appendChild(row.el);
      scroll();
      return wait(550 + Math.min(text.length * 6, 650)).then(function () {
        row.el.remove();
        render(text, 'bot');
      });
    });
  }

  function chips(list) {
    later(function () { return wait(200).then(function () { showChips(list); }); });
  }
  function showChips(list) {
    var w = document.createElement('div');
    w.className = 'chips';
    list.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (c.sub ? ' sub' : '');
      b.textContent = c.label;
      b.onclick = c.go;
      w.appendChild(b);
    });
    log.appendChild(w);
    lastWho = 'chips';
    scroll();
  }

  /* ===== 利用ログ（Googleスプレッドシートへ記録） =====
     CONF.logUrl が空のときは何も送りません。
     電話番号・メールアドレス・長い数字は送る前に「＊＊＊」に置き換えます。 */
  var LOG_MAX = 80, logCount = 0;
  var SID = (function () {
    var s = '';
    try { s = sessionStorage.getItem('scSid') || ''; } catch (e) {}
    if (!s) {
      s = Date.now().toString(36).slice(-5) + Math.random().toString(36).slice(2, 7);
      try { sessionStorage.setItem('scSid', s); } catch (e) {}
    }
    return s;
  })();
  function mask(s) {
    return String(s == null ? '' : s)
      .replace(/[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/g, '＊＊＊')
      .replace(/[0-9０-９][0-9０-９\-－ー‐ 　()（）]{8,}[0-9０-９]/g, '＊＊＊')
      .replace(/[0-9０-９]{7,}/g, '＊＊＊')
      .slice(0, 200);
  }
  function qLabel(id) {
    var x = QA.filter(function (o) { return o.id === id; })[0];
    return x ? id + '｜' + (x.q.ja || x.q.en) : id;
  }
  function track(type, data, result) {
    if (!CONF.logUrl || logCount >= LOG_MAX) return;
    logCount++;
    var demo = /github\.io$|localhost|127\.0\.0\.1/.test(location.hostname);
    var p = {
      site: CONF.siteId || '', place: TAB ? 'タブレット' : (demo ? 'テスト' : 'Webサイト'),   /* タブレット用の画面は、GitHubのページでも「タブレット」として記録する */
      lang: L, sid: SID, type: type, data: mask(data), result: mask(result || ''),
      page: location.hostname + location.pathname
    };
    try {
      fetch(CONF.logUrl, { method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p) }).catch(function () {});
    } catch (e) {}
  }

  function q(x) { return x.q[L] || x.q.en; }
  function a(x) { return x.a[L] || x.a.en; }
  function qChip(x) { return { label: q(x), go: function () { answer(x); } }; }
  function backChip() { return { label: U('back'), sub: true, go: function () { say(U('back'), 'me'); home(); } }; }

  function menu() {
    chips(CAT_IDS.map(function (id) {
      var label = U('cats')[id];
      return { label: label, go: function () { say(label, 'me'); showCat(id); } };
    }));
  }

  function showCat(id) {
    track('cat', (UI.ja.cats && UI.ja.cats[id]) || id);
    say(U('pick'));
    var inCat = QA.filter(function (x) { return x.cat === id; });
    var list = inCat.filter(function (x) { return x.top; }).map(qChip);
    var rest = inCat.filter(function (x) { return !x.top; });
    if (rest.length) {
      list.push({ label: U('more'), sub: true, go: function () {
        say(U('more'), 'me');
        say(U('morePick'));
        chips(rest.map(qChip).concat([backChip()]));
      } });
    }
    list.push(backChip());
    chips(list);
  }

  function answer(x, silent) {
    if (!silent) say(q(x), 'me');
    if (!silent) track('answer', qLabel(x.id));
    say(a(x));
    say(U('solved'));
    chips([
      { label: U('yes'), go: function () { say(U('yes'), 'me'); track('yes', qLabel(x.id)); say(U('thanks')); menu(); } },
      { label: U('no'), sub: true, go: function () { say(U('no'), 'me'); track('no', qLabel(x.id)); contact(); } }
    ]);
  }

  function contact() {
    say(TAB ? U('contactTablet') : U('contactWeb'));
    menu();
  }

  function home() {
    say(U('greet'));
    menu();
  }

  /* あいさつ・お礼だけの入力には、検索せずに返事をする */
  var GREET_RE = /^(こんにちは|こんにちわ|こんばんは|こんばんわ|おはよう(ございます)?|はじめまして|よろしく(おねがいします|お願いします|おねがいいたします|お願いいたします)?|もしもし|はいさい|hello|hi|hey|hiya|goodmorning|goodafternoon|goodevening)$/;
  var THANKS_RE = /^(ありがとう(ございます|ございました)?|ありがと|どうも(ありがとう(ございます|ございました)?)?|thanks?(alot|so much|somuch)?|thankyou(verymuch|somuch)?|thx|ty)$/;
  function smallTalk(text) {
    var t = normJa(text).replace(/[~〜♪☆★…]+/g, '').replace(/(さん|ちゃん|さま|様)$/, '');
    if (GREET_RE.test(t)) return 'greet';
    if (THANKS_RE.test(t)) return 'thanks';
    return '';
  }
  /* 入力した言葉が、1つの回答のキーワードとまったく同じなら、その回答を返す */
  function exactKw(text, lang) {
    var en = lang === 'en';
    var t = en ? normEn(text).trim() : normJa(text);
    if (!t) return null;
    var hit = index(lang).filter(function (o) { return o.kw.some(function (k) { return k.trim() === t; }); });
    return hit.length === 1 ? hit[0].x : null;
  }

  function ask(text) {
    say(text, 'me');
    var st = smallTalk(text);
    if (st) {
      track('free', text, st === 'greet' ? 'あいさつ' : 'お礼');
      say(U(st === 'greet' ? 'greetReply' : 'thanksReply'));
      menu();
      return;
    }
    var ex = exactKw(text, L);
    if (ex) {
      track('free', text, '回答：' + qLabel(ex.id));
      answer(ex, true);
      return;
    }
    var r = search(text, L);
    /* 今の言語で見つからないときは、ほかの言語の言葉でも探す（英語画面で日本語を入力した場合など） */
    if (!r.length) {
      LANGS.forEach(function (l) { if (!r.length && l.ready && l.id !== L) r = search(text, l.id); });
    }
    if (r.length && (r.length === 1 || r[0].s >= r[1].s * 1.5) && r[0].s >= 6) {
      track('free', text, '回答：' + qLabel(r[0].x.id));
      answer(r[0].x, true);
    } else if (r.length) {
      track('free', text, '候補：' + r.map(function (o) { return o.x.id; }).join(', '));
      say(U('maybe'));
      var list = r.map(function (o) { return qChip(o.x); });
      list.push({ label: U('none'), sub: true, go: function () { say(U('none'), 'me'); track('nohit', text, '候補に該当なし'); contact(); } });
      chips(list);
    } else {
      track('free', text, '答えられなかった');
      say(U('nohit'));
      chips([{ label: U('askStaff'), sub: true, go: function () { say(U('askStaff'), 'me'); contact(); } }]);
      menu();
    }
  }

  function toggle(open) {
    win.classList.toggle('open', open);
    if (btn) btn.classList.toggle('hide', open);
    if (open && !started) { started = true; track('open', ''); home(); }
    if (open && !TAB) setTimeout(function () { inp.focus(); }, 50);
    if (!open && btn) btn.focus();
  }

  /* タブレット：一定時間さわらないと言語選択画面に戻る */
  var idleTimer = null;
  function touch() {
    if (!TAB) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      gen++; queue = Promise.resolve(); log.innerHTML = ''; lastWho = ''; inp.value = '';
      showLang(true);
    }, IDLE_MS);
  }

  if (btn) btn.onclick = function () { toggle(true); };
  if (!TAB) {
    $('.x').onclick = function () { toggle(false); };
    $('.lx').onclick = function () { showLang(false); };
    win.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  } else {
    $('.hbtn').onclick = function () { touch(); restart(); };
  }
  $('.lbtn').onclick = function () { touch(); applyText(); showLang(true); };
  $('.ft').onsubmit = function (e) {
    e.preventDefault();
    touch();
    var v = inp.value.trim();
    if (!v) return;
    inp.value = '';
    ask(v);
  };
  ['pointerdown', 'keydown'].forEach(function (ev) { root.addEventListener(ev, touch, true); });

  applyText();
  if (TAB) {
    win.classList.add('open');
    started = true;
    showLang(true);
  }

  /* デモページ用 */
  window.SanahamaChatbot = {
    open: function () { toggle(true); }, data: QA, cats: CAT_IDS, ui: UI, langs: LANGS,
    search: function (t, l) { return search(t, l || L); }, setLang: setLang, mode: MODE, fill: fill
  };
})();
