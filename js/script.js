      const SEC = [
        { n: 'Script and Vocabulary', s: 'Script...', k: null },
        { n: 'Conversation and Expression', s: 'Conv...', k: 'c' },
        { n: 'Listening Comprehension', s: 'List...', k: 'd' },
        { n: 'Reading Comprehension', s: 'Read...', k: 'e' },
      ];
      const INS = {
        a: ['Look at the illustration and choose the correct word.', 'Lihat ilustrasi dan pilih kata yang benar.'],
        b: ['Choose the correct reading.', 'Pilih cara baca yang benar.'],
        c: ['Choose the best expression.', 'Pilih ungkapan yang paling tepat.'],
        d: ['Listen and choose the correct answer.', 'Dengarkan, lalu pilih jawaban yang benar.'],
        e: ['Read the text and choose the correct answer.', 'Baca teks, lalu pilih jawaban yang benar.'],
      };
      // Paragraf/percakapan: pisahkan dengan \n (atau tulis soal dengan backtick ` ` dan tekan Enter).
      // Gambar/audio: sisipkan {img:peta.png} atau {audio:dialog.mp3} di bagian teks soal.
      // Jumlah opsi bebas: tambahkan saja |opsi baru di akhir baris.
      // Format: pilihan pertama = jawaban benar (diacak otomatis saat tes dimulai)
      const RAW = [
        [
          '😄|さしみを{食|た}べます|おにぎろを{食|た}べます|すしを{食|た}べます',
          '😭|{お腹|おなか}が{痛|いた}いです|{頭|あたま}が{痛|いた}いです|せきがでます',
          '🍚|{炊飯器|すいはんき}|{電子|でんし}レンジ|{冷蔵庫|れいぞうこ}',
          '🚌|{電車|でんしゃ}|{車|くるま}|{飛行機|ひこうき}',
          '📖|{本|ほん}を{読|よ}みます|{本|ほん}を{書|か}きます|{本|ほん}を{聞|き}きます',
          '🌧️|{雨|あめ}|{雪|ゆき}|{風|かぜ}',
          '{趣味|しゅみ}は**山**に{登|のぼ}ることです|やま|かわ|うみ',
          '{川|かわ}の**水**がきれいです。|みず|ひ|き',
          '{子供|こども}は{毎日|まいにち}**学校**へ{行|い}っています|がっこう|びょういん|がくせい',
          'あさごはんを**食**べますか。|たべます|のべます|えらべます',
          '{父|ちち}の**会社**は{駅|えき}の{近|ちか}くにあります。|かいしゃ|しゃかい|いしゃ',
          '{来週|らいしゅう} {日本|にほん}へ {行|い}く**予定**です。|よてい|よやく|つもり',
        ],
        [
          'A: はじめまして。\nB:[______]|はじめまして。よろしく おねがいします。|さようなら。|いただきます。',
          'ご{飯|はん}を {食|た}べる まえに、 [______]と いいます。|いただきます。|ごちそうさま。|いってきます。',
          'ご{飯|はん}を {食|た}べた あとで、[______] といいます。|ごちそうさまでした。|いただきます。|ただいま。',
          '{家|いえ}を でる とき 、[______]と いいます。|いってきます。|ただいま。|おやすみなさい。',
          'A: ありがとうございます。\nB:[______]|どういたしまして。|すみません。|おねがいします。',
          '{授業|じゅぎょう}に おくれました。「おくれて[______]。」|すみません|ありがとう|おめでとう',
          'A: これは いくらですか。\nB:[______]|500えんです。|あそこです。|3じです。',
          'A: いま {何時|なんじ}ですか。\nB:[______]|3じです。|3にんです。|3つです。',
          'A: お{元気|げんき}ですか。\nB:[______]|はい、げんきです。|はい、おねがいします。|いいえ、どうぞ。',
          'A: {誕生日|たんじょうび} おめでとう。\nB:[______]|ありがとう。|いってきます。|ごめんなさい。',
          'A: もしもし、たなかさんですか。\nB:[______]|はい、そうです。|いただきます。|おやすみなさい。',
          '{寝|ね}る まえに、{何|なん}といいます。|おやすみなさい。|おはようございます。|こんにちは。',
        ],
        [
          'X04_06|{石田|いしだ}さんは{誰|だれ}を{紹介|しょうかい}しますか。|{妹|いもうと}と{弟|おとうと}|{妹|いもうと}と{夫|おっと}|パト',
          'X05_14|わさびが{好|す}きですか。|いいえ、好きじゃありません|はい、好きです|{寿司|すし}が好きです',
          '{東京|とうきょう}に行きますが、{明日|あした}の{天気|てんき}は {雨|あめ}だといいます。|{明日|あした}の {天気|てんき}はどうですか|{雨|あめ}|{晴|は}れ|{雪|ゆき}',
          '{友達|ともだち}と {映画|えいが}を {見|み}ました。|{誰|だれ}と {見|み}ましたか。|{友達|ともだち}|{家族|かぞく}|{先生|せんせい}',
          'Audio01|{加藤|かとう}さんはどの人ですか。|コピーしている人です|コピーする人です|コーピーをのむ人です',
          '{電車|でんしゃ}で {学校|がっこう}へ {行|い}きます。|どうやって {行|い}きますか。|{電車|でんしゃ}|バス|{自転車|じてんしゃ}',
          '{誕生日|たんじょうび}は {5月|ごがつ} {10日|とおか}です。|{誕生日|たんじょうび}は いつですか。|5{月|ごがつ} |10{日|とおか}|5{月|ごがつ} 4{日|よっか}6{月|ろくがつ} 10{日|とおか}',
          '{昨日|きのう} プールで {泳|およ}ぎました。|{昨日|きのう} {何|なに}を しましたか。|{泳|およ}いだ|{走|はし}った|{勉強|べんきょう}した',
          '{銀行|ぎんこう}は {駅|えき}の {前|まえ}です。|{銀行|ぎんこう}は どこですか。|{駅|えき}の {前|まえ}|{駅|えき}の {後|うし}ろ|{公園|こうえん}の {中|なか}',
          '{母|はは}は 7{時|じ}に {帰|かえ}ります。|お{母|かあ}さんは {何|なん}{時|じ}に {帰|かえ}りますか。|7{時|じ}|6{時|じ}|8{時|じ}',
          'カレーは{辛|から}いです。|カレーは どうですか。|{辛|から}い|{甘|あま}い|{冷|つめ}たい',
          '{来週|らいしゅう} {日本|にほん}へ {行|い}きます。|いつ {行|い}きますか。|{来週|らいしゅう}|{先週|せんしゅう}|{今週|こんしゅう}',
        ],
        [
          '{私|わたし}の {名前|なまえ}は マリアです。インドネシアから {来|き}ました。|マリアさんは どこから {来|き}ましたか。|インドネシア|にほん|アメリカ',
          '{毎朝|まいあさ} 6{時|じ}に {起|お}きて、ご{飯|はん}を {食|た}べます。それから、{学校|がっこう}へ {行|い}きます。|{起|お}きてから、{何|なに}を しますか。|ご{飯|はん}を {食|た}べます|{寝|ね}ます|{学校|がっこう}へ {行|い}きます',
          '{昨日|きのう}は{日曜日|にちようび}でした。{仕事|しごと}も{勉強|べんきょう}もしませんでした。{公園|こうえん}で{散歩|さんぽ}しました。|{日曜日|にちようび}に{何|なに}をしましたか。|{散歩|さんぽ}|{仕事|しごと}|{勉強|べんきょう}',
          'この{店|みせ}は9{時|じ}から5{時|じ}までです。{休|やす}みは{月曜日|げつようび}です。|{休|やす}みはいつですか。|{月曜日|げつようび}|{火曜日|かようび}|{日曜日|にちようび}',
          '{田中|たなか}さんはコーヒーが{好|す}きです。でも{牛乳|ぎゅうにゅう}と{お茶|ちゃ}は{好|す}きじゃありません。|{田中|たなか}さんが{好|す}きなのはどれですか。|コーヒー|{牛乳|ぎゅうにゅう}|{お茶|ちゃ}',
          '{明日|あした}はテストがあります。{今日|きょう}はうちで{勉強|べんきょう}します。|{今日何|きょうなに}をしますか。|{うちで勉強|べんきょう}|テスト|{何|なに}もしません',
          '{私|わたし}の{家族|かぞく}は{父|ちち}、{母|はは}、{姉|あね}と{私|わたし}です。|{家族|かぞく}は{何人|なんにん}ですか。|4人|3人|5人',
          '{駅|えき}から{学校|がっこう}まで{歩|ある}いて10{分|ぷん}です。|{学校|がっこう}までどのくらいですか。|{10分|ぷん}|{20分|ぷん}|{1時間|じかん}',
          'スーパーでたまごとパンを{買|か}いました。{全部|ぜんぶ}で300{円|えん}でした。|{何|なに}を{買|か}いましたか。|たまごとパン|たまごと{水|みず}|パンとりんご',
          '{暑|あつ}いですから、{窓|まど}をあけます。|どうして{窓|まど}をあけますか。|{暑|あつ}いから|{寒|さむ}いから|{暗|くら}いから',
          'ゆうべ{友達|ともだち}に{電話|でんわ}をしました。{長|なが}い{時間話|じかんはな}しました。|{ゆうべ何|なに}をしましたか。|{電話|でんわ}|メール|{手紙|てがみ}',
          'この{本|ほん}は{面白|おもしろ}いですが、{少|すこ}し{高|たか}いです。|この{本|ほん}はどうですか。|{面白|おもしろ}いが{高|たか}い|つまらなくて{安|やす}い|{難|むずか}しくて{安|やす}い',
          '{田中|たなか}さん、おつかれさまです。あした(水)の {会議|かいぎ}は 10{時|じ}から です。{場所|ばしょ}は 3かいの {会議室|かいぎしつ}です。{資料|しりょう}を 5{枚|まい} コピーして、9時50分までに {会議室|かいぎしつ}へ もって きて ください。よろしくおねがいします。\nやまだ|{田中|たなか}さんは あした {会議|かいぎ}の まえに {何|なに}を しますか。|{資料|しりょう}を コピーして {持|も}って いく|{会議室|かいぎしつ}を そうじする|10{時|じ}に {会社|かいしゃ}へ {行|い}く|やまださんに {電話|でんわ}する',
          '{img:email.png}|何がいい{経験|けいけん}になりましたか。|天ぷらを作ったこと|{福田|ふくだ}さんの{家族|かぞく}と{会|あ}ったこと|{日本人|にほんじん}の{家|いえ}に{行|い}ったこと',
        ],
      ];

      const TOTAL = 3600;
      // Lokasi folder aset (relatif terhadap file HTML ini)
      const BASE = { img: 'img/', audio: 'audio/' };
      // Nama file otomatis: gambar soal bagian 1 = img/s1q01.png ... ; audio listening = audio/s3q01.mp3 ...
      // Untuk nama lain, isi di sini. Contoh: "0-2":{img:"nasi.jpg"}, "2-0":{audio:"dengar1.mp3"}, "3-4":{img:"peta.png"}
      const MEDIA = {
        '0-0': { img: 'https://www.irodori.jpf.go.jp/assets/img/illust/starter/resize/X_05_2_01_sashimi.png' },
        '0-1': { img: 'https://www.irodori.jpf.go.jp/assets/img/illust/elementary01/resize/Y_15_1_02_onakagaitai.png' },
        '0-2': { img: 'https://www.irodori.jpf.go.jp/assets/img/illust/starter/resize/X_07_2_04_suihanki.png' },
        '0-3': { img: 'https://www.irodori.jpf.go.jp/assets/img/illust/starter/resize/X_13_1_01_densha.png' },
        '0-4': { img: 'https://www.irodori.jpf.go.jp/assets/img/illust/elementary01/resize/Y_02_1_03_hon-o-yomu.png' },
        '0-5': { img: 'https://www.irodori.jpf.go.jp/assets/img/illust/elementary01/resize/Y_03_1_06_ame.png' },
        '2-0': { audio: 'https://www.irodori.jpf.go.jp/assets/data/starter/audio/04/X_[04-06]_kiku4.mp3' },
        '2-1': { audio: 'https://www.irodori.jpf.go.jp/assets/data/starter/audio/05/X_[05-14]_kiku4.mp3' },
        '2-2': { audio: '' },
        '2-3': { audio: 'audio1.mp3' },
        '2-4': { audio: 'audio2.mp3' },
      };
      const pad = (n) => String(n + 1).padStart(2, '0');
      // Nilai di MEDIA boleh nama file (diambil dari BASE) atau URL lengkap https://...
      const U = (b, f) => (/^https?:\/\//i.test(f) ? (f.includes('%') ? f : encodeURI(f)) : b + f);
      let aud = null;
      // === Kirim hasil ke Google Sheets (isi dengan URL Web App Apps Script yang berakhiran /exec) ===
      const SHEET_URL = 'https://script.google.com/macros/s/AKfycbxAaEI3oMjymQr8PHm98LnqVnr6CV-YjfstpzXL7ORU1nbtyiozVei4AjVC8QmOt5I9/exec';
      let sendState = '',
        payload = null;
      function buildPayload(reason) {
        const sc = Q.map((sec, si) => sec.filter((q, k) => A[si][k] != null && q.c[A[si][k]].ok).length);
        const tot = sc.reduce((a, b) => a + b, 0),
          all = Q.reduce((a, b) => a + b.length, 0);
        return {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
          waktu: new Date().toISOString(),
          nama: name,
          script_vocab: sc[0],
          conversation: sc[1],
          listening: sc[2],
          reading: sc[3],
          total: tot,
          jumlah_soal: all,
          persen: Math.round((tot / all) * 100),
          sisa_detik: Math.max(left, 0),
          status: reason,
        };
      }
      async function sendResult(reason) {
        if (!payload) payload = buildPayload(reason);
        if (!SHEET_URL) {
          sendState = 'off';
          return;
        }
        sendState = 'sending';
        upd();
        try {
          const r = await fetch(SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
          const j = await r.json();
          sendState = j.ok ? 'ok' : 'fail';
        } catch (e) {
          sendState = 'fail';
        }
        upd();
      }
      function upd() {
        const e = $('snt');
        if (e) e.innerHTML = stTxt();
      }
      function stTxt() {
        return { sending: '⏳ Mengirim hasil ke Google Sheets...', ok: '✅ Hasil berhasil dikirim.', fail: '⚠️ Hasil belum terkirim. <button class="gb" onclick="sendResult()">Kirim ulang</button>' }[sendState] || '';
      }
      let Q,
        A,
        F,
        P,
        s = 0,
        i = 0,
        left = TOTAL,
        name = '',
        phase = 'intro',
        tmr,
        tr = false,
        fs = 0,
        modal = null;
      const $ = (id) => document.getElementById(id);
      const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
      // Furigana: tulis {漢字|かんじ} di teks soal/opsi. Baris baru (\n) jadi <br>.
      function parseRuby(text) {
        if (!text) return '';
        let s = esc(text);
        s = s.replace(/\{([^|｜{}｝]+)[|｜]([^|｜{}｝]+)[}｝]/g, '<ruby>$1<rt>$2</rt></ruby>');
        s = s.replace(/\/n/g, '\n');
        s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        s = s.replace(/\n/g, '<br>');
        return s;
      }
      // Teks soal: tiap baris = satu paragraf; baris "A: ..." atau "B: ..." tampil sebagai percakapan.
      function paras(text) {
        return String(text || '')
          .replace(/\/n/g, '\n')
          .replace(/[ \u3000]+(?=[A-DＡ-Ｄ][:：])/g, '\n')
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => {
            const m = l.match(/^((?:\{[^{}]*\}|[^:：\s\d{}]){1,8})[:：]\s*(.*)$/);
            return m ? `<p class="dlgl"><b>${parseRuby(m[1])}:</b><span>${parseRuby(m[2])}</span></p>` : `<p>${parseRuby(l)}</p>`;
          })
          .join('');
      }
      // Teks tanpa furigana (untuk TTS / fallback): {母|はは} -> 母
      const plain = (t) =>
        String(t)
          .replace(/\*\*/g, '')
          .replace(/\{([^|{}]+)\|([^|{}]+)\}/g, '$1');
      const shuf = (a) => {
        a = a.slice();
        for (let k = a.length - 1; k > 0; k--) {
          const j = (Math.random() * (k + 1)) | 0;
          [a[k], a[j]] = [a[j], a[k]];
        }
        return a;
      };
      function build() {
        Q = RAW.map((sec, si) =>
          sec.map((r) => {
            // Ambil sisipan {img:...} dan {audio:...}
            const img = [];
            let au = '';
            r = r.replace(/\{(img|audio):([^{}]*)\}/g, (_, type, f) => {
              if (type == 'img') img.push(f.trim());
              else au = f.trim();
              return '';
            });
            const p = r.split(/\|(?![^{}]*\})/).map((t) => t.trim()),
              n = si >= 2 ? 2 : 1;
            const c = shuf(p.slice(n).map((t, k) => ({ t, ok: k == 0 })));
            return { img, au, st: p[0], q: n == 2 ? p[1] : '', c, k: si == 0 ? (/^\p{Extended_Pictographic}/u.test(p[0]) ? 'a' : 'b') : SEC[si].k };
          }),
        );
        A = Q.map((x) => []);
        F = Q.map((x) => []);
        P = [];
      }
      const fmt = (t) => [(t / 3600) | 0, ((t % 3600) / 60) | 0, t % 60].map((v) => String(v).padStart(2, '0')).join(':');
      const listening = () => phase == 'test' && s == 2;

      function start() {
        name = ($('nm').value || '').trim() || 'Peserta';
        build();
        phase = 'test';
        s = 0;
        i = 0;
        tmr = setInterval(() => {
          left--;
          const e = $('tm');
          if (e) e.textContent = fmt(left);
          if (left <= 0) finish();
        }, 1000);
        history.pushState && history.pushState(null, '', location.href);
        render();
      }
      function finish() {
        clearInterval(tmr);
        stopSpeak();
        phase = 'end';
        modal = null;
        sendResult(left <= 0 ? 'waktu habis' : 'selesai');
        render();
      }
      function pick(k) {
        A[s][i] = k;
        render(true);
      }
      function go(d) {
        const n = i + d;
        if (n < 0) return;
        if (n >= Q[s].length) {
          ask();
          return;
        }
        stopSpeak();
        i = n;
        tr = false;
        render();
      }
      function jump(k) {
        if (listening()) return;
        stopSpeak();
        i = k;
        tr = false;
        render();
      }
      function flag() {
        if (listening()) return;
        F[s][i] = !F[s][i];
        render(true);
      }
      function ask() {
        modal = 'fin';
        render();
      }
      function nextSec() {
        modal = null;
        stopSpeak();
        if (s == 3) {
          finish();
          return;
        }
        s++;
        i = 0;
        tr = false;
        render();
      }

      function speak() {
        const k = s + '-' + i;
        P[k] = P[k] || 0;
        if (P[k] >= 2) return;
        P[k]++;
        stopSpeak();
        const f = Q[s][i].au || (MEDIA[k] || {}).audio || 's3q' + pad(i) + '.mp3';
        aud = new Audio(U(BASE.audio, f));
        aud.onended = () => render(true);
        aud.onerror = () => {
          aud = null;
          speakTTS(k);
        };
        aud.play().catch(() => {});
        setTimeout(() => render(true), 80);
        return;
      }
      function speakTTS(k) {
        if (!('speechSynthesis' in window)) return;
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(plain(Q[s][i].st));
        u.lang = 'ja-JP';
        u.rate = 0.85;
        const v = speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
        if (v) u.voice = v;
        u.onend = u.onerror = () => {
          const b = $('snd');
          if (b) b.disabled = P[k] >= 2;
        };
        speechSynthesis.speak(u);
        const b = $('snd');
        if (b) b.disabled = true;
        setTimeout(() => render(true), 50);
      }
      function stopSpeak() {
        try {
          speechSynthesis.cancel();
        } catch (e) {}
        if (aud) {
          aud.onerror = aud.onended = null;
          aud.pause();
          aud = null;
        }
      }

      function render(keep) {
        const app = $('app'),
          st = keep && document.querySelector('.stage'),
          sc = st ? st.scrollTop : 0;
        if (phase == 'intro') {
          app.innerHTML =
            head('-', 'Introduction') +
            `<div class="main"><div class="tabs">${tabs()}</div><div class="stage"><div class="card pad">
 <h2>Tes Bahasa Jepang Dasar (CBT)</h2>
 <p>Tes ini terdiri dari 4 bagian dan berdurasi <b>60 menit</b> secara keseluruhan. Tidak ada batas waktu per bagian.</p>
 <table><tr><th>Bagian</th><th>Soal</th></tr>${SEC.map((x) => `<tr><td>${x.n}</td><td>${RAW[SEC.indexOf(x)].length}</td></tr>`).join('')}</table>
 <ul><li>Di bagian yang sama, Anda boleh kembali, meninjau, dan mengubah jawaban.</li>
 <li>Setelah pindah bagian, Anda <b>tidak dapat kembali</b>.</li>
 <li>Pada <b>Listening</b>, soal tidak bisa dibuka ulang atau dilewati mundur. Audio dapat diputar maksimal 2 kali. Nyalakan suara perangkat.</li>
 <li>Tombol bendera menandai soal yang perlu ditinjau.</li></ul>
 <p><label>Nama peserta<br><input id="nm" placeholder="Nama Anda" autocomplete="off"></label></p>
 <button class="fin" style="font-size:15px;padding:11px 24px" onclick="start()">Mulai tes</button></div></div></div>` +
            foot(true);
          return;
        }
        if (phase == 'end') {
          let tot = 0,
            all = 0;
          const rows = Q.map((sec, si) => {
            const c = sec.filter((q, k) => A[si][k] != null && q.c[A[si][k]].ok).length;
            tot += c;
            all += sec.length;
            return `<tr><td>${SEC[si].n}</td><td>${c} / ${sec.length}</td></tr>`;
          }).join('');
          app.innerHTML =
            head('-', 'Result') +
            `<div class="main"><div class="stage"><div class="card pad"><h2>Tes selesai</h2><p>${esc(name)}, terima kasih telah mengerjakan tes.</p>
 <table><tr><th>Bagian</th><th>Benar</th></tr>${rows}<tr><th>Total</th><th>${tot} / ${all} (${Math.round((tot / all) * 100)}%)</th></tr></table>
 <p id="snt">${stTxt()}</p><button class="fin" onclick="location.reload()">Ulangi tes</button></div></div></div>` +
            foot(true);
          return;
        }
        const q = Q[s][i],
          L = listening(),
          a = A[s][i],
          ins = INS[q.k];
        const mi = MEDIA[s + '-' + i] || {},
          k = s + '-' + i,
          pl = P[k] || 0;
        const files = q.img.length ? q.img : mi.img ? [mi.img] : [];
        if (!files.length && q.k == 'a') files.push('s1q' + pad(i) + '.png');
        const pics = files.map((f) => `<img class="pic" src="${U(BASE.img, f)}" referrerpolicy="no-referrer" alt="${q.k == 'a' ? esc(q.st) : ''}">`).join('');
        const snd = L || q.au || mi.audio ? `<button class="snd" id="snd" onclick="speak()" ${pl >= 2 || (aud && !aud.paused && !aud.ended) ? 'disabled' : ''}>🔊 Putar audio (sisa ${2 - pl}×)</button>` : '';
        let text = '';
        if (s == 3 || s == 1) text = `<div class="rd">${paras(q.st)}</div>`;
        else if (s == 0 && q.k != 'a') text = `<div class="big">${paras(q.st)}</div>`;
        const stim = `<div class="stim">${pics}${snd ? `<div>${snd}</div>` : ''}${text}${q.q ? `<div class="qq">${paras(q.q)}</div>` : ''}</div>`;
        app.innerHTML =
          head(i + 1, SEC[s].n) +
          `<div class="main"><div class="tabs">${tabs()}</div><div class="body">
 <div class="qnav">${Q[s].map((x, k) => `<button class="qn ${k == i ? 'cur' : A[s][k] != null ? 'ans' : ''} ${F[s][k] ? 'fl' : ''}" ${L ? 'disabled' : ''} onclick="jump(${k})">${k + 1}</button>`).join('')}</div>
 <div class="stage" style="font-size:${100 + fs * 12}%"><div class="card"><div class="ins">${ins[0]}</div>
 <div class="lang"><button onclick="tr=!tr;render(true)">🌐 Bahasa Indonesia</button></div>${tr ? `<div class="tr">${ins[1]}</div>` : ''}
 ${stim}<div class="ch">${q.c.map((c, k) => `<button class="opt ${a === k ? 'sel' : ''}" onclick="pick(${k})">${parseRuby(c.t)}</button>`).join('')}</div></div></div></div></div>` +
          foot(false);
        if (keep) {
          const n = document.querySelector('.stage');
          if (n) n.scrollTop = sc;
        } else {
          const n = document.querySelector('.stage');
          if (n) n.scrollTop = 0;
        }
        if (modal == 'fin') showFin();
      }
      function head(n, sec) {
        return `<div class="top"><div><div>Question: <b>${n}</b></div><div>Section: <b>${sec}</b></div></div>
 <div class="clock">🕒<div>Section Time Remaining<br><span id="tm">${fmt(left)}</span></div></div><div class="sp"></div>
 <button class="fin" ${phase == 'test' ? '' : 'disabled'} onclick="ask()">Finish Section</button></div>
 <div class="sub"><span>Test: Japan Foundation Test for Basic Japanese</span><span>Candidate: ${esc(name || '-')}</span></div>`;
      }
      function tabs() {
        return (
          `<div class="tab ${phase == 'intro' ? 'cur' : 'done'}"><span>intro</span><i></i></div>` +
          SEC.map((x, k) => `<div class="tab ${phase == 'test' && k == s ? 'cur' : phase == 'end' || (phase == 'test' && k < s) ? 'done' : ''}"><span>${x.s}</span><i></i></div>`).join('')
        );
      }
      function foot(dis) {
        const L = listening();
        return `<div class="bot"><button class="ib" title="Ukuran huruf" onclick="fs=(fs+1)%3;render(true)">⚙</button>
 <button class="ib" title="Tampilkan/sembunyikan furigana" onclick="document.body.classList.toggle('nf')">ふ</button>
 <button class="ib" title="Daftar soal" onclick="document.querySelector('.qnav')&&document.querySelector('.qnav').scrollIntoView({block:'nearest'})">▦</button><div class="sp"></div>
 <button class="gb ${!dis && F[s][i] ? 'on' : ''}" ${dis || L ? 'disabled' : ''} onclick="flag()" title="Tandai untuk ditinjau">⚑</button>
 <button class="gb" ${dis || L || i == 0 ? 'disabled' : ''} onclick="go(-1)">‹ Back</button>
 <button class="gb" ${dis ? 'disabled' : ''} onclick="go(1)">Next ›</button></div>`;
      }
      function showFin() {
        const un = Q[s].filter((x, k) => A[s][k] == null).length,
          last = s == 3,
          m = document.createElement('div');
        m.className = 'mask';
        m.innerHTML = `<div class="dlg"><h3>${last ? 'Selesaikan tes?' : 'Selesaikan bagian ini?'}</h3><p>${un ? `Masih ada <b>${un}</b> soal belum dijawab. ` : 'Semua soal sudah dijawab. '}Setelah lanjut, Anda <b>tidak dapat kembali</b> ke bagian ini.</p>
 <div class="row"><button class="gb" style="background:#777" id="no">Batal</button><button class="gb" id="yes">${last ? 'Selesai' : 'Lanjut'}</button></div></div>`;
        document.body.appendChild(m);
        $('no').onclick = () => {
          m.remove();
          modal = null;
        };
        $('yes').onclick = () => {
          m.remove();
          nextSec();
        };
      }
      // Cegah refresh tidak sengaja: pull-to-refresh, tombol back, reload
      window.addEventListener('beforeunload', (e) => {
        if (phase == 'test') {
          e.preventDefault();
          e.returnValue = '';
        }
      });
      window.addEventListener('popstate', () => {
        if (phase == 'test') {
          try {
            history.pushState(null, '', location.href);
          } catch (e) {}
        }
      });
      document.addEventListener('keydown', (e) => {
        if (phase == 'test' && (e.key == 'F5' || (e.ctrlKey && e.key.toLowerCase() == 'r'))) e.preventDefault();
      });
      document.addEventListener('contextmenu', (e) => {
        if (phase == 'test') e.preventDefault();
      });
      if ('speechSynthesis' in window) speechSynthesis.getVoices();
      render();
