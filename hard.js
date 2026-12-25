// 難問（d・eさん用）。答えは入力式。形は quiz.js と同じで、ほか1・ほか2を null、8番目をヒントにする。
// 正解が複数の書き方を持つときは「/」で区切る。
const HIRAMEKI=`
O T T F F S S □ に入るアルファベットは？|E|英語で数を順に数えた頭文字
J F M A M J J □ に入るアルファベットは？|A|1年は12こ
一、十、百、千、万、□|おく/億|次の位は？（万の1万倍）
睦月、如月、弥生、卯月、□|さつき/皐月/五月|昔の月の呼び方
子、丑、寅、卯、□|たつ/辰|十二支
水、金、地、火、木、□|ど/土/どせい/土星|太陽に近い順
先勝、友引、先負、仏滅、□|たいあん/大安|カレンダーに書いてある
仁、義、礼、智、□|しん/信|5つの徳
甲、乙、丙、□|てい/丁|成績などの順番
い ろ は に ほ へ □|と|昔の五十音
王、飛、角、金、銀、桂、香、□|ふ/歩|将棋
「春夏冬中」と書かれた札。何と読む？|あきないちゅう/商い中|足りない季節は？
世界の真ん中にいる虫は？|か/蚊|「せかい」の文字をよく見る
冷蔵庫の中にいる大きな動物は？|ぞう/象|「れいぞうこ」
さかさまにすると軽くなる海の生き物は？|いるか|「かるい」を逆から
百から一を取ると現れる色は？|しろ/白|漢字の形で考える
「たすたいたかた」。これを持ったたぬきが食べたのは？|すいか|「た」をぬく
上から読んでも下から読んでも同じ、赤い野菜は？|とまと|ひらがなで3文字
99歳のお祝いを何という？|はくじゅ/白寿|百から一を取る
88歳のお祝いを何という？|べいじゅ/米寿|漢字を分けると八十八
「小鳥遊」という名字の読みは？|たかなし|小鳥が遊べるのは何がいないから？
「月見里」という名字の読みは？|やまなし|月がよく見えるのはどんな場所？
「四月一日」という名字の読みは？|わたぬき|衣替えで着物から抜くもの
「八月一日」という名字の読みは？|ほづみ/ほずみ|そのころ稲の何を摘む？
大寒、立春、雨水、□、春分|けいちつ/啓蟄|虫が土から出るころ
白露、秋分、寒露、霜降、□|りっとう/立冬|次の季節が始まる
「山」の上に「風」と書く漢字の読みは？|あらし/嵐|天気の言葉
魚へんに「喜」と書く漢字の読みは？|きす|天ぷらでおなじみ
魚へんに「弱」と書く漢字の読みは？|いわし|すぐ傷む魚
`.trim().split('\n').map(l=>l.split('|'));

const AIUEO='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
const ANGO=['さくら','ひまわり','きつね','たけのこ','くるま','すいか','ほたる','かみなり','なつまつり','あさひ','こまいぬ','たからもの','みかんのき','ふなのり','ひこうせん','ちかてつ','まつのき','ゆきやま','せんたく'];
const q=(ask,pic,right,kind,hint)=>[ask,pic,String(right),null,null,null,kind,hint];
const text=s=>`<div style="font-size:23px;line-height:1.9">${s}</div>`;

const HARD=[
  ()=>{let a,b,c;do{[a,b,c]=shuffle([2,3,4,5,6,7,8,9,11,12,13]).slice(0,3)}while(a*b-c<0);
    return q('●×▲－■ はいくつ？',text(`● ＋ ▲ ＝ ${a+b}<br>▲ ＋ ■ ＝ ${b+c}<br>■ ＋ ● ＝ ${c+a}`),a*b-c,'記号の式','3つの式を全部足すと、●▲■の合計の2倍になります')},
  ()=>{const t=int(0,3);let v,hint;
    if(t===0){let x=int(1,9),d=int(2,5),e=int(2,4);v=[];for(let i=0;i<6;i++){v.push(x);x+=d;d+=e}hint='となりとの差を書き出してみる'}
    else if(t===1){const a=int(2,9),b=int(30,60),d=int(3,7),e=int(2,6);v=[a,b,a+d,b-e,a+2*d,b-2*e,a+3*d];hint='1つおきに見る'}
    else if(t===2){v=[int(1,5),int(3,8)];while(v.length<7)v.push(v.at(-1)+v.at(-2));hint='前の2つに注目'}
    else{let x=int(2,5);const k=int(1,3);v=[];for(let i=0;i<6;i++){v.push(x);x=x*2+(i%2?-k:k)}hint='2倍してから、少し足したり引いたり'}
    return q('□に入る数は？',text(v.slice(0,-1).join('、')+'、□'),v.at(-1),'数列',hint)},
  ()=>{const k=int(1,3),[w,ex]=shuffle(ANGO),enc=s=>[...s].map(ch=>AIUEO[(AIUEO.indexOf(ch)+k)%AIUEO.length]).join('');
    return q('同じ決まりで、元の言葉に戻すと？（ひらがな）',text(`例：${ex} → ${enc(ex)}<br><br><b>${enc(w)} → ？</b>`),w,'暗号','五十音の順で、何文字ずれている？')},
  ()=>{if(R()<.5){const m=[4,5,6,10][int(0,3)],h=int(3,9),s=h*(60-m),H=Math.floor(s/60),M=s%60;
      return q('正しい時刻は午後何時？（数字で）',text(`1時間に${m}分ずつ遅れる時計を<br>正午に合わせました。<br>いま、この時計は<br><b>午後${H}時${M?M+'分':'ちょうど'}</b>です。`),h,'時計の推理',`本当の1時間で、この時計は${60-m}分進みます`)}
    const h=int(1,11),m=int(0,29)*2,d=Math.abs(30*h-5.5*m),ang=Math.min(d,360-d);
    return q(`${h}時${m}分の、長い針と短い針の間の角度は？（小さいほう・数字で）`,face(h,m),ang,'時計の推理','短い針も、1分に0.5度ずつ動きます')},
  ()=>{const o=shuffle(['いぬ','ねこ','さる','くま','しか','うま','ぶた']).slice(0,6);
    const clues=shuffle(o.slice(0,-1).map((x,i)=>R()<.5?`${x}は${o[i+1]}より重い`:`${o[i+1]}は${x}より軽い`)),k=int(2,4);
    return q(`${k}番目に重いのはどれ？（ひらがな）`,text(clues.join('<br>')),o[k-1],'重さの順番','重いほうから1列に並べて書く')},
  ()=>{const p=['けん','まい','りく','ゆみ'];
    for(;;){const st=p.map((_,i)=>{const t=int(0,3);let x=int(0,3);if(x===i)x=(x+1)%4;return t===0?{s:'私ではありません',f:c=>c!==i}:t===3?{s:`${p[x]}ではありません`,f:c=>c!==x}:{s:`犯人は${p[x]}です`,f:c=>c===x}});
      const n=R()<.5?1:3,ok=[0,1,2,3].filter(c=>st.filter(a=>a.f(c)).length===n);
      if(ok.length===1&&new Set(st.map(a=>a.s)).size===4) return q('お菓子を食べた犯人は誰？（ひらがな）',text(st.map((a,i)=>`${p[i]}「${a.s}」`).join('<br>')+`<br><b>本当のことを言うのは${n}人だけ</b>`),p[ok[0]],'うそつき探し','一人ずつ「犯人だったら」と仮定して、本当の人数を数える')}},
  ()=>{for(;;){const T=[8,10,12,15,16,18,20,24,30,32,36],[a,b,c,d]=[0,0,0,0].map(()=>T[int(0,T.length-1)]),n=int(2,12),r=n*a*c/(b*d);
      if(Number.isInteger(r)&&r!==n&&a!==b&&c!==d&&r<100) return q(`Aを${n}回まわすと、Dは何回まわる？`,text(`A（歯${a}）と B（歯${b}）がかみ合う<br>B と C（歯${c}）は同じ軸に固定<br>C と D（歯${d}）がかみ合う`),r,'歯車','同じ軸の歯車は、同じ回数まわります')}},
  ()=>{for(;;){const [x,y]=[[3,5],[3,7],[5,7],[4,7],[5,8],[4,9],[7,9],[5,9]][int(0,7)],t=int(1,y-1);
      const seen=new Set(['0,0']);let cur=[[0,0]],steps=0,found=false;
      while(cur.length&&!found){steps++;const next=[];for(const [a,b] of cur){const p=Math.min(a,y-b),r=Math.min(b,x-a);
          for(const [u,v] of [[x,b],[a,y],[0,b],[a,0],[a-p,b+p],[a+r,b-r]]){if(u===t||v===t)found=true;const k=u+','+v;if(!seen.has(k)){seen.add(k);next.push([u,v])}}}cur=next}
      if(found&&steps>=4&&steps<=10) return q(`${t}L を作るには、最少で何回の操作が必要？`,text(`${x}L と ${y}L の容器があります。<br>できる操作は<br>「満たす」「空にする」<br>「もう一方へ移す」<br>（それぞれ1回と数える）`),steps,'水くみ','大きい方から満たす場合と、小さい方から満たす場合を両方試す')}},
  ()=>{let t=1,f=2,r=3;const names=['右','左','手前','奥'],mv=[];
    while(mv.length<7){const d=int(0,3);if(mv.length&&d===(mv.at(-1)^1))continue;mv.push(d);
      [t,f,r]=d===0?[7-r,f,t]:d===1?[r,f,7-t]:d===2?[7-f,t,r]:[f,7-t,r]}
    return q('転がした後、上の面の数は？',text(`さいころ（向かい合う面の合計は7）<br>はじめは 上1・手前2・右3<br><b>${mv.map(d=>names[d]).join(' → ')}</b><br>の順に転がします。`),t,'さいころ','「上・手前・右」の3つを、1回ごとに書き直す')},
  ()=>{const W=int(3,4),H=int(3,4),bx=int(1,W-1),by=int(1,H-1),n=[];
    for(let y=0;y<=H;y++){n[y]=[];for(let x=0;x<=W;x++)n[y][x]=x===bx&&y===by?0:x===0&&y===0?1:(x?n[y][x-1]:0)+(y?n[y-1][x]:0)}
    const s=56,px=x=>30+x*s,py=y=>30+(H-y)*s;
    let g='';for(let x=0;x<=W;x++)g+=`<path d="M${px(x)} ${py(0)}V${py(H)}" stroke="#000" stroke-width="3"/>`;for(let y=0;y<=H;y++)g+=`<path d="M${px(0)} ${py(y)}H${px(W)}" stroke="#000" stroke-width="3"/>`;
    g+=`<circle cx="${px(0)}" cy="${py(0)}" r="12" fill="#1746c9"/><circle cx="${px(W)}" cy="${py(H)}" r="12" fill="#d93a2c"/><text x="${px(bx)}" y="${py(by)+13}" font-size="38" text-anchor="middle" fill="#d93a2c" stroke="#fff" stroke-width="6" paint-order="stroke">✕</text>`;
    return q('青から赤まで、遠回りせずに行く道は何通り？（✕は通れない）',`<svg viewBox="0 0 ${W*s+60} ${H*s+60}" width="${W*s+60}">${g}</svg>`,n[H][W],'道順','交差点ごとに、そこまでの行き方の数を書いて足していく')}
];

function makeHard(date){
  const n=START_DAY(date),day=Date.parse(date)/864e5|0;
  R=rng(11);const bank=shuffle(HIRAMEKI);
  const list=HARD.map((g,i)=>{R=rng(day*31+i);return g()});
  const h=bank[((n%bank.length)+bank.length)%bank.length];
  // 種類は11あるので、毎日ひとつを順番にお休みにして10問にする
  list.splice(((n%10)+10)%10,1);
  list.splice(5,0,q(h[0],'',h[1],'ひらめき',h[2]));
  return list;
}
