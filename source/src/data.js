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
