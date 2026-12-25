// 毎日の10問を日付から組み立てる。問題の形：[問い, 図や言葉, 正解, ほか1, ほか2, 先に覚える画面(任意), 種類]
// 追加するときは下の一覧に「問題|正解|ほか|ほか」を1行足す。
const lines=s=>s.trim().split('\n').map(l=>l.split('|'));

/* ことわざ：□に入る言葉 */
const KOTOWAZA_E=lines(`
犬も歩けば□に当たる|棒|石|人
石の上にも□年|三|五|十
七転び□起き|八|九|六
急がば□|回れ|走れ|休め
笑う門には□来る|福|鬼|客
早起きは三文の□|徳|損|金
塵も積もれば□となる|山|川|海
雨降って□固まる|地|石|空
鬼に□|金棒|刀|弓
花より□|団子|お茶|ごはん
猫に□|小判|魚|まり
豚に□|真珠|着物|帽子
馬の耳に□|念仏|手紙|歌
三人寄れば□の知恵|文殊|仏|殿様
好きこそ物の□なれ|上手|名人|得意
失敗は成功の□|もと|敵|先
転ばぬ先の□|杖|傘|靴
井の中の□大海を知らず|蛙|亀|鯉
能ある鷹は□を隠す|爪|羽|目
出る杭は□|打たれる|抜かれる|折られる
良薬は口に□し|苦|甘|辛
腐っても□|鯛|鮭|鰻
海老で□を釣る|鯛|鮪|蛸
灯台□暗し|下|上|横
百聞は一見に□|しかず|あらず|おなじ
郷に入っては郷に□|従え|帰れ|学べ
習うより□|慣れよ|教えよ|休めよ
備えあれば□なし|憂い|悩み|迷い
覆水□に返らず|盆|桶|壺
火のない所に□は立たぬ|煙|噂|風
`);
const KOTOWAZA_H=lines(`
覆水□に返らず|盆|器|甕
紺屋の□|白袴|白足袋|青着物
情けは人の□ならず|ため|恩|徳
蒔かぬ□は生えぬ|種|芽|苗
一寸の虫にも五分の□|魂|命|意地
枯れ木も山の□|にぎわい|彩り|飾り
瓢箪から□|駒|酒|鯉
立つ鳥□を濁さず|跡|水|池
青菜に□|塩|水|油
糠に□|釘|杭|針
焼け石に□|水|風|砂
暖簾に□押し|腕|手|肩
濡れ手で□|粟|米|麦
海千□千|山|川|陸
弘法も□の誤り|筆|字|墨
医者の□|不養生|不摂生|不用心
人の噂も□日|七十五|四十九|百八
果報は□て待て|寝|立っ|座っ
待てば□の日和あり|海路|空路|旅路
明日は明日の□が吹く|風|笛|嵐
朱に交われば□くなる|赤|黒|白
三つ子の魂□まで|百|千|十
身から出た□|さび|かび|あか
雀百まで□忘れず|踊り|歌|餌
猿も木から落ちる、と似た意味は？□の川流れ|河童|魚|亀
思い立ったが□|吉日|大安|縁日
楽あれば□あり|苦|涙|汗
捨てる神あれば□神あり|拾う|救う|招く
二階から□|目薬|手紙|団子
取らぬ狸の□算用|皮|毛|金
`);
/* 漢字の読み */
const KANJI_E=lines(`
桜|さくら|うめ|もも
梅|うめ|まつ|ふじ
松|まつ|すぎ|たけ
菊|きく|らん|ゆり
朝顔|あさがお|ゆうがお|ひるがお
西瓜|すいか|うり|かぼちゃ
苺|いちご|びわ|ぶどう
蜜柑|みかん|きんかん|ゆず
大根|だいこん|ごぼう|れんこん
人参|にんじん|ねぎ|いも
胡瓜|きゅうり|へちま|なす
玉葱|たまねぎ|らっきょう|にら
豆腐|とうふ|なっとう|こうや
煎餅|せんべい|まんじゅう|ようかん
味噌|みそ|しお|こうじ
醤油|しょうゆ|さとう|みりん
鯨|くじら|いるか|まぐろ
鰯|いわし|さんま|あじ
蛙|かえる|とかげ|へび
蛍|ほたる|せみ|はち
蝶々|ちょうちょう|とんぼ|ばった
兎|うさぎ|りす|きつね
亀|かめ|かに|たこ
燕|つばめ|すずめ|はと
団扇|うちわ|せんす|ふうりん
風呂敷|ふろしき|てぬぐい|ざぶとん
布団|ふとん|まくら|もうふ
財布|さいふ|かばん|てぶくろ
眼鏡|めがね|かがみ|とけい
郵便|ゆうびん|しんぶん|でんわ
`);
const KANJI_H=lines(`
紫陽花|あじさい|すいせん|しゃくやく
向日葵|ひまわり|たんぽぽ|なのはな
秋桜|こすもす|ききょう|はぎ
百日紅|さるすべり|ひゃくにちそう|もくれん
蒲公英|たんぽぽ|すみれ|れんげ
山茶花|さざんか|つばき|さつき
女郎花|おみなえし|なでしこ|りんどう
南瓜|かぼちゃ|とうがん|すいか
牛蒡|ごぼう|れんこん|うど
蒟蒻|こんにゃく|かんてん|ところてん
蓮根|れんこん|くわい|ごぼう
茗荷|みょうが|しょうが|わさび
筍|たけのこ|わらび|ぜんまい
秋刀魚|さんま|たちうお|さば
海月|くらげ|ひとで|うに
海老|えび|しゃこ|かに
蝸牛|かたつむり|なめくじ|みみず
蜻蛉|とんぼ|かげろう|かまきり
啄木鳥|きつつき|かっこう|うぐいす
案山子|かかし|こけし|だるま
炬燵|こたつ|いろり|ひばち
急須|きゅうす|どびん|ゆのみ
箪笥|たんす|つづら|ながもち
草鞋|わらじ|ぞうり|げた
時雨|しぐれ|みぞれ|こさめ
五月雨|さみだれ|ゆうだち|はるさめ
七夕|たなばた|ひがん|せっく
師走|しわす|むつき|きさらぎ
土産|みやげ|ちそう|おくり
梅雨|つゆ|あられ|かすみ
`);
/* 仲間はずれ：最初が正解 */
const NAKAMA_E=lines(`
だいこん|りんご|みかん
すずめ|まぐろ|いわし
はし|くつ|げた
ばら|まつ|すぎ
ぶた|つる|はと
しょうゆ|ようかん|まんじゅう
たいこ|はさみ|ほうちょう
でんしゃ|たんす|つくえ
なべ|ふとん|まくら
かえる|ちょう|とんぼ
ごはん|おちゃ|みず
ざぶとん|ぼうし|てぶくろ
くじら|うし|うま
なす|もも|かき
ほうき|ちゃわん|さら
ゆき|さくら|うめ
えんぴつ|やかん|きゅうす
とけい|たい|ひらめ
ふね|ばす|じどうしゃ
てぬぐい|くつした|たび
`);
const NAKAMA_H=lines(`
くじら|さめ|たい
こうもり|つばめ|うぐいす
ほうれんそう|だいこん|にんじん
くり|すいか|メロン
もみじ|まつ|すぎ
大阪|青森|秋田
富士山|信濃川|利根川
大みそか|ひな祭り|七夕
夏目漱石|徳川家康|織田信長
ペンギン|からす|とんび
くも|せみ|あり
ピアノ|三味線|琴
いちょう|ばら|つばき
豆腐|ヨーグルト|チーズ
うるし|すず|てつ
睦月|春分|立夏
ラジオ|掃除機|洗濯機
かぼす|びわ|あんず
かぶと虫|かに|えび
将棋|お手玉|けん玉
`);
const WORDS_E=['さくら','すいか','みかん','たまご','こたつ','つくえ','めがね','とけい','きつね','たぬき','うさぎ','いちご','ふとん','はさみ','かえる','くじら','すずめ','なっとう','てがみ','ざぶとん','きゅうり','にんじん','だいこん','あさがお','ひまわり','かみなり','そろばん','ゆかた','ようかん'];
const WORDS_H=['あじさい','かたつむり','ふろしき','せんぷうき','こいのぼり','とうもろこし','すべりだい','かざぐるま','もみじがり','はごいた','ゆきだるま','たけのこ','ひなまつり','おしょうがつ','まめまき','なつまつり','じゃがいも','ほうれんそう','さつまいも','ちゃわんむし','まつたけ','かきごおり','ふうりん','せんこう','うぐいす','つりがね','みずでっぽう','かるたとり','ぼんおどり','ゆうやけ'];

/* ===== ここから下は日付から自動で作る ===== */
const rng=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
let R=Math.random;
const int=(a,b)=>a+Math.floor(R()*(b-a+1));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const near=(n,step=1)=>shuffle([n-step,n+step,n+2*step,n-2*step].filter(x=>x>=0)).slice(0,2);
const big=s=>`<div style="line-height:1.8">${s}</div>`;
const face=(h,m)=>{const p=(deg,l)=>[110+l*Math.sin(deg*Math.PI/180),110-l*Math.cos(deg*Math.PI/180)];
  return `<svg viewBox="0 0 220 220" width="180"><circle cx="110" cy="110" r="106" fill="#fff" stroke="#000" stroke-width="4"/>${[...Array(12)].map((_,i)=>{const [x,y]=p((i+1)*30,83);return `<text x="${x}" y="${y+10}" font-size="29" text-anchor="middle">${i+1}</text>`}).join('')}<path d="M110 110L${p(h*30+m/2,48)}" stroke="#000" stroke-width="10"/><path d="M110 110L${p(m*6,70)}" stroke="#000" stroke-width="5"/><circle cx="110" cy="110" r="7"/></svg>`};
const hm=(h,m)=>`${(h+11)%12+1}時${m===0?'':m===30?'半':m+'分'}`;

const GEN={
  calc(H){
    if(H){const a=int(3,9),b=int(3,9),c=int(2,15),plus=R()<.5||a*b<c,n=plus?a*b+c:a*b-c;return ['計算しましょう',`${a} × ${b} ${plus?'＋':'－'} ${c}`,n,...near(n,int(1,2))]}
    const a=int(5,30),b=int(2,a-1),plus=R()<.5,n=plus?a+b:a-b;return ['計算しましょう',`${a} ${plus?'＋':'－'} ${b}`,n,...near(n)];
  },
  money(H){
    const price=H?int(12,88)*10:int(2,9)*10, price2=int(5,30)*10, pay=H?2000:100, total=H?price+price2:price, n=pay-total;
    return [`${pay}円を出すと、おつりは？`,big(H?`パン ${price}円<br>牛乳 ${price2}円`:`あめ ${price}円`),n+'円',...near(n,H?100:10).map(x=>x+'円')];
  },
  clock(H){
    const h=int(1,12),m=H?int(0,11)*5:int(0,1)*30;
    if(!H) return ['何時ですか？',face(h,m),hm(h,m),hm(h+1,m),hm(h,30-m)];
    const d=[20,30,40,50][int(0,3)],t=h*60+m+d,f=x=>hm(Math.floor(x/60),x%60);
    return [`この時計の ${d}分後は？`,face(h,m),f(t),f(t+10),f(t+60)];
  },
  week(H){
    const w='日月火水木金土',i=int(0,6),list=H?[['3日後',3],['5日後',5],['10日後',10],['4日前',-4]]:[['あした',1],['あさって',2],['きのう',-1]];
    const [label,d]=list[int(0,list.length-1)],day=x=>w[((x%7)+7)%7]+'曜日';
    return [`${label}は何曜日？`,`今日は${day(i)}`,day(i+d),day(i+d+1),day(i+d-1)];
  },
  sequence(H){
    const d=H?int(3,9):int(1,5),down=H&&R()<.4,s=down?int(50,90):int(1,20),v=[0,1,2,3,4].map(k=>s+(down?-d:d)*k);
    return ['□に入る数は？',v.slice(0,3).join('、')+'、□、'+v[4],v[3],...near(v[3])];
  },
  count(H){
    const marks=['★','●','▲'],target=marks[int(0,2)],n=H?int(5,8):int(3,6),rest=(H?20:12)-n;
    const cells=shuffle([...Array(n).fill(target),...[...Array(rest)].map(()=>marks.filter(x=>x!==target)[int(0,1)])]);
    return [`${target} はいくつ？`,`<div style="display:grid;grid-template-columns:repeat(${H?5:4},1.5em);gap:4px">${cells.map(c=>`<span>${c}</span>`).join('')}</div>`,n+'こ',...near(n).map(x=>x+'こ')];
  },
  color(H){
    const c=[['あか','#d31f1f'],['あお','#1746c9'],['くろ','#000']],p=shuffle(c);
    const ink=p[0],word=p[1],ask=H&&R()<.5?'書いてある言葉は？':'文字の色は何色？';
    const right=ask[0]==='書'?word[0]:ink[0];
    return [ask,`<span style="color:${ink[1]};font-size:72px">${word[0]}</span>`,right,...c.map(x=>x[0]).filter(x=>x!==right)];
  },
  memory(H){
    const items=shuffle(['りんご','時計','めがね','ねこ','かさ','電話','さかな','帽子','はさみ','バナナ','いす','たいこ','つくえ','くつ','ろうそく','やかん','すいか','手紙','かぎ','ほうき']);
    const shown=items.slice(0,H?5:3),memo=big(shown.join('<br>'));
    if(H) return ['さっき出て<b>こなかった</b>のは？','？',items[9],shown[int(0,1)],shown[int(2,4)],memo];
    return ['さっき出てきたのは？','？',shown[int(0,2)],items[10],items[11],memo];
  },
  anagram(H){
    const list=H?WORDS_H:WORDS_E,[w,...others]=shuffle(list);
    // まぎらわしくなるよう、ほかの選択肢は文字数の近い言葉にする
    const [x,y]=others.sort((p,q)=>Math.abs(p.length-w.length)-Math.abs(q.length-w.length));
    let s=w;for(let k=0;k<20&&s===w;k++)s=shuffle([...w]).join('');
    return ['並べかえると何になる？',[...s].join(' '),w,x,y];
  },
  arrow(H){
    const names=['上','右','下','左'],d=int(0,3),turn=H?[1,2,3][int(0,2)]:0;
    const pic=`<span style="display:inline-block;font-size:120px;line-height:1;transform:rotate(${d*90}deg)">⬆</span>`;
    const ask=!H?'矢印はどちら向き？':turn===2?'矢印の反対の向きは？':`矢印を${turn===1?'右':'左'}に1回まわすと？`;
    const right=names[(d+turn)%4];
    return [ask,pic.replace('⬆','⬆︎'),right,...shuffle(names.filter(n=>n!==right)).slice(0,2)];
  }
};

const KINDS={calc:'計算',money:'おつり',clock:'時計',week:'曜日',sequence:'数の並び',count:'数える',color:'色の文字',memory:'記憶',anagram:'並べかえ',arrow:'矢印'};
const tag=(q,kind)=>{const a=q.slice(0,6);a[6]=kind;return a};
const START_DAY=date=>Math.round((Date.parse(date)-Date.parse('2026-12-25'))/864e5);
// 1日分：ことわざ・漢字・仲間はずれ・生活の問題を1問ずつ＋自動の6問
function makeDay(date,level){
  if(level==='muzukashii') return makeHard(date);
  const H=level==='shikkari',n=START_DAY(date),at=(a,i)=>a[((i%a.length)+a.length)%a.length];
  // 一覧は一巡するまで同じ問題を出さない（順番は固定でまぜる）
  R=rng(H?7:3);
  const [kt,kj,nk]=[H?KOTOWAZA_H:KOTOWAZA_E,H?KANJI_H:KANJI_E,H?NAKAMA_H:NAKAMA_E].map(shuffle);
  // 以前の問題のうち、上の一覧と重なるものは外す
  const misc=shuffle(LEVELS[level].flatMap(p=>p[1]).filter(q=>!kt.some(k=>k[0]===q[1])&&!kj.some(k=>k[0]===q[1])&&!(q[0].includes('仲間はずれ')&&nk.some(m=>m[0]===q[2]))));
  const k=at(kt,n),j=at(kj,n),m=at(nk,n), extra=at(misc,n);
  const fixed=[['□に入るのは？',k[0],k[1],k[2],k[3]],['何と読みますか？',j[0],j[1],j[2],j[3]],['仲間はずれはどれ？','',m[0],m[1],m[2]],extra].map((q,i)=>tag(q,['ことわざ','漢字','仲間はずれ','いろいろ'][i]));
  R=rng((Date.parse(date)/864e5|0)*7+(H?1:0));
  const types=Object.keys(GEN),six=[0,1,2,3,4,5].map(i=>{const t=at(types,n*6+i);return tag(GEN[t](H).map((v,x)=>x>1&&x<5?String(v):v),KINDS[t])});
  // 知識の問題と考える問題を交互に
  return [six[0],fixed[0],six[1],fixed[1],six[2],fixed[2],six[3],fixed[3],six[4],six[5]];
}
