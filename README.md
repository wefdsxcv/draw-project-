学校の課題でお絵描きアプリを制作しました。１.描画できる。２.描画する際に色を選択できる。３.消しゴム機能（白で消せる）。４.undo,redo。5.png保存。

機能；
1,ランダムモード（太さ、色をクリックすると、ランダムで変わる）　
2,お絵描きマッチング機能（お絵描きマッチング開始ボタンを押すと、他のplayerと一緒に描画できる風。実際はcpuが描画。コメント文もcpuが送っているので、サーバーなどは立てていません。）
3,性格診断機能（canvas内に描画されたrgb方式の赤、緑、青、の数値によって条件分岐。表示されるテキストが変わります）
4,保存ボタンを押すとバツボタンが逃げる機能（保存ボタンを押すと、モーダルが出現し、×ボタンが現れ、逃げ惑う（ランダム座標）。バツボタンを押せないと、保存できない。鬼畜仕様
5,賭博ゲーム機能(なんの図形が描画されるか当て、高スコアを目指すゲームモード)

時間的にサーバー実装はできませんでした。そのため、フォルダ分け、やpakacge.json　は本アプリの動作に関係ありません。


拡張案。
複数人お絵描き機能
複数人賭博機能
いらない権限リクエスト

git hub 公開方法

0⃣git hub 上で新しいリポジトリ作成
⓵公開したいデレクトリに移動
⓶git init でgit で管理したいデレクトリに
⓷git add 追加したいファイル名、フォルダ名　をステージに入れる
git status ステージ確認git reset　ステージ内容を消去
⓸git commit
⓹git remote add origin プロジェクトのurl.git
⓺git push -u origin main
git	Gitコマンドを使う、という宣言。
push	ローカル（自分のPC）の変更をリモート（GitHubなど）に送信する。
-u	「このブランチ（main）とGitHub上のmainを今後自動で紐づける」オプション。
origin	送る先のリモート名（さっきgit remote addで登録したGitHubのURLに対応）。
main	送るブランチ（通常はmainブランチ）。

＊git push -u origin feature-loginこの名前のブランチが作られる。main にマージしたくなったら（GitHub上で）

１GitHubのリポジトリを開く

２「Compare & Pull Request」ボタンをクリック

３内容を確認して「Merge」する

コードの解説は大体chat gptに質問した内容から自分でまとめたりしている。また参考にしたwebサイト等のurlも記載。

https://progdoor.com/example/　html基本の書きかた参照

https://qiita.com/Nossa/items/3fb1f1e4c429cacd3365 if文のコードの書きかた等

https://www.choge-blog.com/web/css-class-write/#toc4　cssの書きかた。設計手法（cssある程度書き終えた所で調べた）

.htmlファイル
1⃣<title>お絵描きアプリ</title>

ブラウザのタブに表示される内容

2⃣<link rel="stylesheet" href="style.css">

rel="stylesheet" スタイルシート（css）だと伝えている。 href="style.css"パス名

外部スタイルシート（外部css）をhtmlに適応するには<link> タグを <head>タグ内に書く。

3⃣<button id="loadFile" disabled>ファイル読み込み</button>

<butoon>はデフォルトでtype ="submit"。id をつけると、一意の名前が付く。dom要素を取得する際に必要。

4⃣ <input type="color" id="colorPicker" value="#000000">

<input type="color"はカラーピッカー を表示して、ユーザーが色を選べるようにする。
ブラウザによっては、クリックすると 色を選ぶパレットやスライダーが表示される。

5⃣<lavel は説明をつけれる

6⃣<input type="range" id="thickness" min="1" max="20" value="2">

<input type="raneg"はスライダー（横に動かせるバー）を表示して 数値を選択 できる

7⃣<select id="stamp" disabled>
<option value="">なし</option>
</select>

<selectタグはHTMLで ドロップダウンリスト（選択メニュー） を作るタグ
<option> … 選べる項目 1 つ
value … 選んだときに JavaScript 側で取得できる値

8⃣<canvas

HTMLの 描画用のキャンバス（画布） タグ。JavaScriptで描くことができる領域を作れる。


.jsファイル
1⃣getElementByIdの説明
htmlの一意のidからjsにdom要素として渡す。

const canvas = document.getElementById('canvas');
ctx = canvas.getContext('2d');

document … ページ全体を操作する特別なオブジェクト（DOMツリー）

getContext('2d') … 2D描画用APIを取得

2⃣let constの違い
let 再代入可能
const 再代入不可（オブジェクトや配列の中身は変更可能）

3⃣ addEventListenerの説明
ある要素（や window / document）に「このイベントが起きたらこの関数を呼んでね」 と登録するもの

；基本の書き方
target.addEventListener(type, listener, options);

type: イベント名（例 'click'）

listener: 実行される関数（引数にイベントオブジェクト（通常 e）が入る）

options: 省略可（キャプチャや1回限り実行など指定できる）

；イベントオブジェクト（e）

listener（実行される関数）に渡される e　はそのイベントの情報を持ちます。

；よく使うプロパティ／メソッド

e.type — イベントの種類（例 'click'）

e.target — 実際にイベントが発生した要素（クリックされた要素）

e.currentTarget — リスナーを登録した要素（this と同じ）

e.clientX, e.clientY — マウス座標

e.key — キー押下イベントのキー

e.touches — タッチイベントの情報（モバイル）

e.preventDefault() — デフォルト動作を止める（例：リンク移動、フォーム送信）

e.stopPropagation() / e.stopImmediatePropagation() — イベントの伝播を止める

；this と arrow関数の違い

普通の関数を渡すと this は e.currentTarget（登録した要素）を指します。

btn.addEventListener('click', function(e) {
  console.log(this === btn); // true
});


アロー関数は外側のスコープの this を使う（要注意）。

btn.addEventListener('click', (e) => {
  console.log(this); // アロー関数の外側の this（多くの場合 window か undefined）
});

4⃣window　プロパティやメソッドまとめ
ウィンドウの情報系

window.innerWidth / window.innerHeight → ウィンドウの表示領域のサイズ

window.outerWidth / window.outerHeight → ブラウザ全体のサイズ（ツールバー込み）

タイマー

window.setTimeout(fn, ms) → 一度だけ遅延実行

window.setInterval(fn, ms) → 一定間隔で繰り返し実行 返り値はidが返ってくるので、そのidを保有してclearintervalでリセット
fn関数、ms

window.clearTimeout(id) / window.clearInterval(id)

位置や履歴

window.location → URL関連（href で現在URLを取得/変更）

window.history → 履歴（戻る/進む）

5⃣アロー関数について、無名関数、コールバック、コンストラクタの意味
() => { currentMode = 'pen'; }
関数名がない→無名関数
アロー関数自体は 自分専用の this を持たない。外側（定義された場所）の this をそのまま使う。

コールバック.addEventListener('change',(e)=>{}　まさしくこれ待機している関数

コンストラクタ　クラスからインスタンスを生成する際に自動的に呼び出される特殊な関数です。この関数は、インスタンスの初期化を行い、必要な初期値を設定する役割を持っています
//クラスの定義

//コンストラクタの定義
function Person(name, age) {
  this.name = name; // オブジェクトのフィールドにプロパティを追加
  this.age = age;
}

// new を使ってインスタンス生成
const alice = new Person('Alice', 25);
const bob = new Person('Bob', 30);

console.log(alice.name); // Alice
console.log(bob.age);   // 30

6⃣document.getElementById('colorpicker').addEventListener('input',(e)=>{
    curentcolor =e.target.value;
});
'input'　input要素の値が変更した瞬間に発火するイベント

7⃣document.getElementById('pen').addEventListener('click',() =>{currentmode = 'pen'})
'click'　ユーザーがマウスで要素をクリックした瞬間に発火するイベント

8⃣domイベント考え方
特定の要素にだけ反応させたい場合

👉 document.getElementById(...) などでその要素を取得して、addEventListener を付ける。

// ボタンがクリックされた時だけ反応
const btn = document.getElementById("myButton");
btn.addEventListener("click", () => {
  console.log("ボタンが押された！");
});


→ この場合は「そのボタンだけ」が対象。

🌍 2. ページ全体に反応させたい場合

👉 window や document に直接イベントを付ける。

// 画面全体でキー押下を検知
document.addEventListener("keydown", (e) => {
  console.log("キー押された:", e.key);
});

// 画面全体でスクロールを検知
window.addEventListener("scroll", () => {
  console.log("スクロールされた！");
});

// ウィンドウサイズの変更を検知
window.addEventListener("resize", () => {
  console.log("サイズ変わった！");
});


window: ブラウザ全体に関わるイベント（resize, scroll, load など）

document: HTML文書全体に関わるイベント（keydown, DOMContentLoaded など

；イベントまとめ
イベント名	発火するタイミング
click	要素をクリックしたとき
dblclick	ダブルクリックしたとき
mouseover	要素の上にマウスが乗ったとき
contextmenu	右クリックメニューを開いたとき

mousedown

マウスのボタンを押したときに発火

mousemove

マウスを動かしたときに発火

mouseup

マウスボタンを離したときに発火

mouseout

マウスが要素の外に出たときに発火

touchstart

画面を指で触ったときに発火（マウスの mousedown 相当）

touchmove

指をスライドさせたときに発火（マウスの mousemove 相当）

touchend

指を離したときに発火（マウスの mouseup 相当）

キーボード関連
イベント名	発火するタイミング
keydown	キーを押した瞬間（押しっぱなしで連続発火）
keyup	キーを離した瞬間

フォーム関連
イベント名	発火するタイミング
input	入力欄の内容が変わった瞬間（1文字ごとに発火）
change	値が変わってフォーカスが外れたとき（確定したとき）
focus	フォーム要素にフォーカスが当たったとき
blur	フォーム要素からフォーカスが外れたとき
submit	フォームが送信されたとき

ウィンドウ / ドキュメント関連
イベント名	発火するタイミング
load	ページや画像などの読み込み完了時
DOMContentLoaded	HTMLの構造が読み込み完了した時（画像やCSSの読み込みを待たない）
resize	ウィンドウサイズが変わったとき
scroll	ページをスクロールしたとき
beforeunload	ページを離れる前

9⃣canvas.addEventListener('mousedown',startdraw);
mousedownイベントが発火すると、stardraw関数が呼ばれる。
function startdraw(e　イベントの情報を引数で受け取る){
    drawing =true;状態をtrueに。
    描画するには現在のマウス座標が必要。e.clientXやe.clientYでブラウザ全体の座標は取れるが、canvas内座標にする必要あり→getmousepos関数を定義→canvas.getBoundingClientRect()　このメソッドでcanvasの位置と大きさを取得→e.clientXやe.clientYから引くことでcanvas座標取得を実現
}
🔟ローカル変数、グローバル変数
ローカル変数はスコープ内でしか保持できない
関数を一度実行し終わると、ローカル変数は自動的に値を消去

⑾canvas getContext('2d')　用のプロパティ、メソッドまとめ
ほとんどのcanvasrenderingcontext 2dのメソッドは返り値を持たない（void)

ctx.fillStyle : 塗りつぶしの色やパターンを設定（"#ff0000" など）

ctx.strokeStyle : 線の色を設定(想定される型、文字列（'red',RGB形式を16進数で表したもの(HEX)'#ff00aa'、"rgb(255, 0, 0)"赤255, 緑0, 青0　で表したもの)

ctx.lineWidth : 線の太さを設定（受け取れる型、数値。変数=ctx.lineWidthは現在設定されている数値を代入できる）

ctx.lineCap : 線の端の形（"butt", "round", "square"）

ctx.font : テキスト描画用のフォント指定（例 "20px Arial"）

ctx.textAlign : テキストの配置位置（"left", "center", "right"）

ctx.globalAlpha : 透明度（0.0〜1.0）

ctx.globalCompositeOperation : 合成モード（重ね方）

✏️ 主なメソッド（よく使うやつ）
パス系

ctx.beginPath() : 新しいパス（現在のパスをリセットし、新しいパスとして追加）

ctx.moveTo(x, y) : ペンを移動（描画開始位置）現在のペンの位置を設定

ctx.lineTo(x, y) : 線を引く　現在のペン位置からx,yまで直線をパスに追加。その後現在のペン位置をx,yに更新

ctx.arc(x, y, r, start, end) : 円や弧を描く

ctx.rect(x, y, w, h) : 四角形のパスを追加

ctx.closePath() : パスを閉じる

ctx.stroke() : パスをもとにcanvasに描画

ctx.fill() : パスを塗りつぶし

図形系（パスを使わず一発描画）

ctx.fillRect(x, y, w, h) : 塗りつぶし四角形

ctx.strokeRect(x, y, w, h) : 枠線だけの四角形

ctx.clearRect(x, y, w, h) : 四角形範囲を透明にする（消しゴム的）

テキスト

ctx.fillText(text, x, y) : 塗りつぶしテキスト

ctx.strokeText(text, x, y) : 枠線テキスト

ctx.measureText(text) : テキストの幅を測る

画像

ctx.drawImage(img, x, y) : 画像を描画

ctx.drawImage(img, x, y, w, h) : サイズを指定して描画

変形・状態管理

ctx.save() : 今の状態（色、太さ、変形など）を保存

ctx.restore() : 保存した状態に戻す

ctx.translate(x, y) : 原点を移動

ctx.rotate(angle) : 回転

ctx.scale(x, y) : 拡大縮小

⑿function finishdraw(){
    drawing =false;
    ctx.beginPath();これを呼ぶ理由
}
理由1：線を途切れさせる

Canvas の線は 前回の線とつながる 特性があります

beginPath() を呼ばないと、次に描き始めた線が 前の線とつながってしまう

結果的に「線が勝手に繋がるバグ」が起こる

理由2：線ごとにスタイルを分けやすくなる

lineWidth や strokeStyle はパス単位で反映されます

beginPath() を呼ぶことで、次の線は新しいスタイルで描画可能

⒀　js配列のメソッドまとめ
要素の追加・削除
メソッド	動作	例
push(x)	配列の末尾に要素を追加	[1,2].push(3) → [1,2,3]
pop()	配列の末尾の要素を取り除き返す	[1,2,3].pop() → 3, 残り [1,2]
unshift(x)	配列の先頭に要素を追加	[2,3].unshift(1) → [1,2,3]
shift()	配列の先頭の要素を取り除き返す	[1,2,3].shift() → 1, 残り [2,3]
🔹 要素の取得・検索
メソッド	動作	例
indexOf(x)	要素 x が最初に出現する位置を返す	["a","b","c"].indexOf("b") → 1
lastIndexOf(x)	要素 x が最後に出現する位置を返す	[1,2,1].lastIndexOf(1) → 2
includes(x)	要素 x が含まれるか真偽値を返す	[1,2,3].includes(2) → true
find(fn)	条件に合う最初の要素を返す	[1,2,3].find(n=>n>1) → 2
findIndex(fn)	条件に合う最初の要素の位置を返す	[1,2,3].findIndex(n=>n>1) → 1
🔹 要素の並べ替え・操作
メソッド	動作	例
reverse()	配列を逆順に並べ替える（破壊的）	[1,2,3].reverse() → [3,2,1]
sort(fn)	配列をソート（文字列比較がデフォルト）	[3,1,2].sort() → [1,2,3]
splice(start, deleteCount, ...items)	任意の位置で要素を削除/追加	arr.splice(1,1,"x")
slice(start, end)	部分配列をコピー（元は変化しない）	[1,2,3,4].slice(1,3) → [2,3]
🔹 要素をまとめる（高階関数系）
メソッド	動作	例
map(fn)	各要素に処理をして新しい配列を返す	[1,2,3].map(n=>n*2) → [2,4,6]
filter(fn)	条件を満たす要素だけ残す	[1,2,3].filter(n=>n>1) → [2,3]
reduce(fn, init)	累積計算して1つの値を返す	[1,2,3].reduce((a,b)=>a+b,0) → 6
forEach(fn)	各要素に処理を実行（戻り値なし）	[1,2,3].forEach(n=>console.log(n))
every(fn)	全要素が条件を満たすか判定	[2,4,6].every(n=>n%2===0) → true
some(fn)	少なくとも1つが条件を満たすか判定	[1,3,5].some(n=>n%2===0) → false
🔹 文字列的な結合・変換
メソッド	動作	例
join(sep)	配列を文字列に結合	["a","b","c"].join("-") → "a-b-c"
toString()	配列を文字列化	[1,2,3].toString() → "1,2,3"
concat(arr)	配列を結合して新しい配列を返す	[1,2].concat([3,4]) → [1,2,3,4]
flat(depth)	ネストを指定レベルまで平坦化	[1,[2,[3]]].flat(2) → [1,2,3]
flatMap(fn)	map + flat(1) を同時に行う	[1,2,3].flatMap(n=>[n,n*2]) → [1,2,2,4,3,6]

⒁jsの配列のプロパティ、jsの配列の考え方
length
配列の要素数を表す数値（読み書き可能）
let arr=[1,2,3]; arr.length → 3
arr.length=1; arr → [1]

length は普通のプロパティと違い、配列のサイズを自動的に反映

JavaScript の配列は内部的にはオブジェクトで、要素アクセスで使っている「添字（インデックス）」も実体は文字列プロパティ名
let arr = [10, 20, 30];

内部的にはこんなオブジェクト構造：
{
  "0": 10,
  "1": 20,
  "2": 30,
  length: 3
}

css 基礎
1⃣#toolbar{
    background-color: #f0f0f0; /* ツールバーの背景色 */           /* ツールバーの内側の余白 */
    padding: 10px;              /* ツールバーの内側の余白 */
}
padding: 10px;    
内側の余白 を作るプロパティ
今回は<div>id=toolbar</div>としているので、<div> の境界（ボーダーや背景の範囲）から 中の子要素（ボタンなど）までの距離 を作ります。

今回だと、ボタンや input が div の端にくっつかず、上下左右10pxの空白ができる

2⃣#canvas {
  border-top: 2px solid #333;    /* 上線 */
  border-left: 2px solid #333;   /* 左線 */
  border-right: 2px solid #333;  /* 右線 */
  border-bottom: 2px solid #333; /* 下線 */
  display: block;                 /* キャンバスをブロック要素にする */
}

HTMLの要素のデフォルトの表示形式

<canvas> のデフォルトは inline（インライン要素） です。
→ 横に他の要素と並ぶ性質があります。

インライン要素は width や height が効きにくい場合がある、上下のマージンやボーダーの扱いも少し特殊。

display: block の効果

ブロック要素は 幅いっぱいに広がる、改行される要素です。

canvas のボーダーや余白、幅・高さの指定が思い通り反映されやすくなる。

他の要素（toolbarなど）の下にしっかりと 縦に並ぶようになる。

3⃣|要素                                                | デフォルト `display`| 説明                                       |
| --------------------------------------------------- | --------------- | ---------------------------------------- |
| `<div>`                                             | block           | コンテナ用。幅いっぱいに広がり、改行される。                   |
| `<p>`                                               | block           | 段落用。上下に余白がある。                            |
| `<h1>`〜`<h6>`                                       | block           | 見出し用。上下に余白がある。                           |
| `<ul>` / `<ol>` / `<li>`                            | block           | リスト用。                                    |
| `<header>` / `<footer>` / `<section>` / `<article>` | block           | セクション用のコンテナ。                             |
| `<span>`                                            | inline          | テキストや小さな部分に使う。横に並ぶ。                      |
| `<a>`                                               | inline          | リンク用。                                    |
| `<strong>` / `<em>`                                 | inline          | 強調用。                                     |
| `<button>`                                          | inline-block    | ボタン。テキストサイズに合わせて幅が変わる。ブロックとインラインの中間的な扱い。 |
| `<input>`                                           | inline-block    | フォーム入力。ブロックとインラインの中間。                    |
| `<canvas>`                                          | inline          | 描画領域。横に並ぶ性質があるので、必要に応じて `block` にする。     |

これで基本の３機能（黒で線を描く、色の選択（カラーパレット）、消すことができる（白で描画）＋αの線の太さ変更（スライダー））の実装完了。タッチ操作非対応 pcのみ　機能を絞って、分かりやすくした。全機能を画面上部にまとめることで、使いやすく。

① canvas.toDataURL() を使う方式（画像スナップショット保存）
history.push(canvas.toDataURL());

仕組み

キャンバス全体を PNG画像(Base64文字列) として保存する

戻したいときに drawImage() で復元

特徴

✅ 実装が簡単（文字列を配列に入れるだけ）

✅ PNGなので「縮小拡大してもOK」「別の場所に保存しやすい」

❌ メモリ消費が大きい（画像をBase64文字列化 → サイズ数百KB〜数MBになる）

❌ 描画が遅い（画像の読み込み→描画が必要）

→ 小さいお絵描きアプリや学習用なら十分使えるけど、大きなキャンバスだと重いです。

② ctx.getImageData() を使う方式（ピクセルデータ保存）
let data = ctx.getImageData(0, 0, canvas.width, canvas.height);
undoStack.push(data);

仕組み

getImageData() で canvas の生ピクセルデータ（Uint8ClampedArray） を保存

putImageData() でそのまま復元

特徴

✅ メモリ効率が良い（純粋なバイナリデータ、Base64より軽い）

✅ 描画が速い（文字列変換なしで直接復元できる）

❌ データサイズはそれなりに大きい（幅×高さ×4バイト → 1000x1000で約4MB）

❌ 大きな履歴数を持つとメモリを圧迫しやすい

❌ 画像として保存・外部出力はそのままではできない（別途 toDataURL が必要）

→ 「描画アプリ」や「軽快なUndo/Redo重視」ならこっちがおすすめです。

③ 操作履歴を記録する方式（ベクターベース）
actions.push({ type: "line", start: [x1,y1], end: [x2,y2], color, thickness });

仕組み

実際に描いた「操作（線・四角・テキスト）」の情報だけを履歴として保存

Undo/Redo → 全部描き直す

特徴

✅ メモリ効率が最も良い（線や座標だけを保存）

✅ 拡大縮小しても綺麗（ベクター情報）

✅ 後から編集もしやすい（「この線だけ消す」とか可能）

❌ 実装が複雑（ペン・消しゴム・スタンプ・塗りつぶし…全部の操作を自作する必要あり）

❌ 高速な「ラフスケッチ」より「CADっぽい描画」に向いている

→ 「イラストエディタ」や「ベクター系アプリ」ではこの方式が多いです。

結論（どれを選ぶ？）

学習用・簡単なお絵描きアプリ → toDataURL 方式
実装が楽。履歴は画像として保存できるので分かりやすい。

実用的なお絵描きアプリ → getImageData 方式
軽くて速いので、スナップショット保存の中ではベスト。

本格的なドロー系アプリ → 操作履歴方式
ベクター編集や後編集を考えるなら必須。

描画速度を加味して、 getImageData 方式　　での実装とする。

1⃣function savestate(){
    const data = ctx.getImageData(0,0,canvas.width,canvas.height);//getImageData キャンバスのピクセル情報を全部取得
    undoStack.push(data);

    if(undostack.length > maxhistory){
        undostack.shift();//配列の先頭を削除するメソッド
    }

    // 新しい操作があったら redo はリセット
    redoStack = [];
}

// 新しい操作があったら redo はリセット
    redoStack = []; これの意味
undoStack: [state1, state2]
redoStack: []

-- Undo --
undoStack: [state1]
redoStack: [state2]

-- 新しい描画 --
undoStack: [state1, state3]
redoStack: []   ← state2 は破棄

2⃣ctx.getImageData(); ctx.putImageData();
ctx.getImageData();
Canvas のピクセル単位データを取得・描画するメソッド
取得結果は ImageData オブジェクト 
基本形式；
let data = ctx.getImageData(x, y, width, height);

x, y … 左上の座標（0,0 が左上）
width, height … 取得する矩形の幅・高さ

ctx.putImageData();
取得した ImageData をキャンバスに描画 する
指定した座標に ピクセル単位で復元
基本形式；
ctx.putImageData(prevState, 0, 0);

prevState … getImageData で取得した ImageData オブジェクト
(0,0) … 左上から描画開始

3⃣redo,undoの安定化
mousedown で savestate() を呼ぶ。
描画を始める前の状態を保存しています。

初期状態も undostack に保存

！ここで急に方向性変更！
描画したものの保存（とりあえずローカルで） 保存できなかったら、お絵描きアプリとして意味ないから。

オリジナル要素案

既存の機能ばっかで面白くないし、既存の機能なら世の中にいっぱいあるので、ジョークお絵描きアプリに方向性を変更する。使いやすさは考えない

・1⃣色がランダムで変わる、太さがランダムで変わる
・2⃣ボタンがマウスカーソルから逃げる（保存ボタンとかかな）
パチモン　の広告(画像)を表示させて、❌ボタンを小さく、マウスカーソルから逃げるように動かすみたいな
・5⃣ペン、消しゴムモード切替ボタンのほかに、意味わからんモードボタン追加（マウスクリックして描画しようとすると、アニメーションが描画される（高難易度））できたら
・3⃣
お絵かき　性格診断
お絵かき　マッチングアプリ

このアプリのコンセプトはジョークお絵かきアプリ
機能性や、利便性は完全に捨て、ユーザーに楽しんでもらえるようなジョーク(おふざけ)お絵かきアプリにする。
普通の(世の中にあるお絵かきアプリ)にはない(いらない)
機能をたくさん詰め込み、ユーザーが楽しく面白がってくれるようにする！

オンラインで、一緒にかけるよ！！だともう既にある。

これは、ジョークお絵かきアプリなので、マッチングしてる風に見せかける！
性別を選択してもらって、ランダム(マッチング時間ランダム、配列に何個か、女性、男性のプロフィール画像とかを登録？？？しておく？)で、異性のプロフィール画面表示。からのマッチング成功！→一緒に同じキャンバスでかける風(相手の方はcpu(ランダムでcanvas上に描画&ランダムでcanvas上を白で描画(消去))
&ランダムでテキストを送ってくるとか) 
Canvas内に描画箇所の上に診断ボタンを用意、診断ボタンを押すと、(できたら、画像認識でこの模様が入ってたらこれ、みたいにやりたい)別ページに遷移し、(spa設計的な感じで、同じページ内で)ランダムで配列などに登録してある文字列が、ブラウザに表示される機能を作りたい。



書いたものを音声読み上げ？？書いたものから、web検索するとかも、1機能として、追加する文にはいいか？？(aiの画像認識がいるからできるかは不明) 
yuyu7962 — 2025/10/07 18:26
お絵かきアプリを起動した最初にあなたは人間ですか？のキャプチャのやつがでるようにする
Ai判定中　ローディングの🌀　　みたいなのを表示させて、表示するまでにタイムラグをつけたい
yuyu7962 — 15:17
書いたものをaiで画像認識させて、ゲームの中に入れる。
(マリオのステージをかくとできるー？？みたいな？)
「ラクガキ キングダム」のようなオリジナルの絵をキャラクターとして育成するRPG　。あった。がサ終してるから、いけるか？？ 
yuyu7962 — 15:24
くそムズそうだけど、書いたものや、テキストから、類似している、ものをweb検索　→あったUnofficial Google Image Search by Drawing 
yuyu7962 — 15:38
メモお絵かきアプリ
そのアプリ内で、メモとして、お絵かきを残せる。
そのアプリを開けば、メモの内容が分かる。普通のテキストのみのメモアプリじゃないから、絵をみて、判断をできていいのでは？？

既にありそう、、。→あった 
遭難したときよう、お絵かきアプリ


書いた星座や、その星座がある方向から、おおよその北、南、西、東、の方角が分かる。ローカルで動くようにパターン登録しまくれば、ネット環境なくてもいける。。。かも、、どうやって判定すんねん
絵をどうやって判定するん。てか、どっちの方向かかいても、判定できんくね、、。


→これはなかったが、技術的に可能か？？ 
yuyu7962 — 15:49
あるとおもうけど、canvas内をジグゾーパズル化して、当てはめゲームできる。
クリアタイムとか、ポイントとか？？　保存できたら、おもろいか？？→あった 
これもあるけど、特定の物を見つけろ！みたいな、ウィーリィを探せてきな→あった
yuyu7962 — 16:27
あるかもしれんが、家の内装を描くと(写真をとると)、おすすめの家具の配置を返してくれる(ai画像認識)


→これはなさそうー！ 
動物とか、のお題を元に一部をかいていって、(動物なら、足とか手とか、ユーザーごとに交代)して、絵を最後に完成させたのを見る！→ある。お絵かきの森 



・4⃣お絵かきアプリを起動した最初にあなたは人間ですか？のキャプチャのやつがでるようにする
・6⃣既存の一つ戻る、一つ進む、色、太さ、ペンモード、消しゴムモードをランダムで違う機能にする（むずそう）

とかかな　　意図的にくそUIにするのもあり

1⃣ランダムモードボタン（<button id="random">）をONにし、canvas領域をクリックする(mousedownイベント発火する)とfunction getRandomColor関数とfunction getRandomThickness関数が　動く。getRandomColor ではrgb方式なのでhexに変換して（rgbToHex関数）UIに反映。

//カラー変更（ランダム）
document.getElementById('colorpicker').addEventListener('input', (e) => {
    randomColor = e.target.value;
});

//太さ変更（ランダム）
document.getElementById('thickness').addEventListener('input', (e) => {
    crandomThickness = e.target.value;
});

// ランダム生成関数
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

function getRandomThickness() {
    return Math.floor(Math.random() * 20) + 1; // 1〜20px
}

// RGB文字列からHEXに変換（カラーピッカー用）
function rgbToHex(rgb) {
    const result = rgb.match(/\d+/g);
    const r = parseInt(result[0]).toString(16).padStart(2,'0');
    const g = parseInt(result[1]).toString(16).padStart(2,'0');
    const b = parseInt(result[2]).toString(16).padStart(2,'0');
    return `#${r}${g}${b}`;
}

追加

currentcolor →randomColor  に変更
currentthickness →randomThickness　に変更

startdraw関数に
if(randommode){
        // ランダム色と太さを生成（描画中は固定）
        randomColor = getRandomColor();
        randomThickness = getRandomThickness();

        // UIに反映
        colorpicker.value = rgbToHex(randomColor);
        thicknessSlider.value = randomThickness;
    } else{
        // ★ランダムOFF時はユーザー指定値をそのまま使用
        randomColor = colorpicker.value;
        randomThickness = thicknessSlider.value;
    }
を追加


// ランダム生成関数(rgb形式,赤・緑・青)
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);//0〜255
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

// ランダム生成関数
function getRandomThickness() {
    return Math.floor(Math.random() * 20) + 1; // 1〜20px
}

// RGB文字列からHEXに変換（カラーピッカー用）
function rgbToHex(rgb) {
    const result = rgb.match(/\d+/g);
    const r = parseInt(result[0]).toString(16).padStart(2,'0');
    const g = parseInt(result[1]).toString(16).padStart(2,'0');
    const b = parseInt(result[2]).toString(16).padStart(2,'0');
    return `#${r}${g}${b}`;
}
を追加

；追加点コード説明
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);//0〜255
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

Math.random()

0以上1未満のランダムな小数を生成

Math.random() * 256

0〜255.999… の範囲の小数になる

Math.floor()

小数点以下を切り捨てて整数にする（0〜255）

r, g, b

赤・緑・青の値をそれぞれランダムに生成

`rgb(${r},${g},${b})`

CSSやCanvasで使える rgb(〇,〇,〇) 形式の文字列に変換して返す

`文字列${変数や式}`　　変数を埋め込める

function getRandomThickness() {
    return Math.floor(Math.random() * 20) + 1; // 1〜20px
}

Math.random() * 20

0〜19.999… の小数を生成

Math.floor()

小数を切り捨てて 0〜19 の整数にする

+ 1

最小値を 1 にすることで、線の太さは 1〜20px になる

function rgbToHex(rgb) {
    const result = rgb.match(/\d+/g);
    const r = parseInt(result[0]).toString(16).padStart(2,'0');
    const g = parseInt(result[1]).toString(16).padStart(2,'0');
    const b = parseInt(result[2]).toString(16).padStart(2,'0');
    return `#${r}${g}${b}`;
}

rgb は文字列　`rgb(${r},${g},${b})`が引数として渡される

rgb.match(/\d+/g)

；；.match()について
・.match() は JavaScript の 文字列（String）メソッド
・返り値は「配列 か null」
① 普通の文字列を検索する場合
"hello world".match("world"); // ["world"]

👉 ただの部分一致検索。

🟢 ② 正規表現を渡す場合（今回のケース）
"rgb(123,45,67)".match(/\d+/g);

ここで /\d+/g は「正規表現（RegExp）」という特別なパターン指定の書き方。

/ ... /	正規表現リテラル（この中にパターンを書く）
\d	数字（0〜9）を意味する　を見るってこと
+	直前のパターンが「1回以上」繰り返す　　　今回は数字を見ているので数字が一回以上ループの時ってこと
g	global（全文検索：全部見つける）オプション　で全部

正規表現
記号	意味	　　　　　　　　　　　　　　
なし	ちょうど1回	　　　　　　　　　　　
+	　　1回以上ループ（1文字〜連続する限り）	　
*	　　0回以上ループ　　　　　　　　　　　
?	　　0回または1回	　　　　　　　　　

parseInt(result[0])

文字列を整数に変換

.toString(16)

10進数を16進数に変換

.padStart(2,'0')

16進数の文字列を必ず2桁に揃える（例: "0a"）

`#${r}${g}${b}`

HEX形式（#rrggbb）の文字列にまとめて返す

2⃣保存ボタン（button id ="savefile"）をクリックするとstyle.display = "block"にしてモーダルを表示。mousemove イベントが発火した時、×ボタンの位置情報を取得し(batubtn.getBoundingClientRect())、マウスの位置（e.clientX、e.clientY）　ー　ばつボタンの左端からのX座標距離、上部からのY座標距離　＋　ボタン要素の幅、高さ÷２　を計算し（マウス座標X,Yーバツボタンの座標ｘ、ｙ）（Btn_zahyou.left + Btn_zahyou.width / 2、Btn_zahyou.top + Btn_zahyou.height / 2、)、X、Y変数に代入　それを平方根を取り、一定以下の距離だと、ランダムでボタンの位置が変わる。そのバツぼたんをクリックすると、id =messageモーダルが表示、savecnvas関数でcavas内をbase64形式で文字列エンコードし、（canvas.toDataURL()）aタグの hrefにエンコードした文字列を設定し、（a.download = `${filename}.png`;）クリックする（js内で）ことでユーザーのローカル内に保存。

バツボタンをクリックすると、保存処理

index.html に基本画面を作る

キャンバスや「保存」ボタンなど通常のUI

保存ボタンを押すとモーダルを表示

モーダル内に逃げる❌ボタンを配置

マウスが近づくと位置をランダムに変更する

❌ボタンを押すと保存処理を実行

モーダルを閉じる

これでユーザーは「ボタンを押さないと保存できない」体験をする

　→　かなりのくそ機能、普通のお絵描きアプリにない機能をどんどん追加していきたい。

～canvas内の保存処理～

;PNGの仕組み;

;toDataURL() の戻り値;

Base64エンコード文字列に変換して返す

たとえば、小さなキャンバスを変換するとこうなります👇

data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQ...
長～～い文字列ですが、構造はこう：

部分	意味
data:	データURLスキーム（「ファイルじゃないけどデータを直接埋め込みます」って意味）
image/png	MIMEタイプ（画像の種類）
;base64,	「この後はBase64形式ですよ」と宣言
iVBORw0KGgoAAAANSUhE...	PNGバイナリをBase64文字列に変換したデータ

Base64とは？

バイナリ（0と1の生データ）を、
文字（A〜Z, a〜z, 0〜9, +, /）だけで表現した形式 のこと。

例：

元のバイナリ	Base64文字列
01001000 01001001	SEk=

→ これをやると、テキストとして安全に送信・保存できる。
（HTMLやJSONに埋め込んでも壊れない）

;function savecanvas();

const filename = propmt("保存するファイル名を入力しろ","my_drawing")
    if(filename){

これは「ブラウザの入力ダイアログ」を出す関数です！関数名：prompt()引数：メッセージ文字列（ユーザーに見せる文章）初期値（あらかじめ入力欄に入っている文字列、任意）　

prompt() の返り値には3パターンあります：

ユーザーの操作	戻り値	型
文字を入力して「OK」	その文字列（例："drawing1"）	string
何も入力せず「OK」	空文字 ""	string
「キャンセル」ボタン	null	null

JavaScriptは if (値) と書いたとき、
その「値」を 自動で真偽値（boolean）に変換 します。
これを truthy / falsy（トゥルーシー／フォルシー） と呼びます。

💡 falsy（偽になる値）

以下の値は全部「偽（false）」とみなされます：

値	説明
false	明示的なfalse
0	数値のゼロ
-0	負のゼロ
""	空文字列
null	無（存在しない）
undefined	定義されていない

なので入力が空の時以外はtrueなる。

const a = document.getElementById("a");
<a href="image.png" download>画像を保存</a>
こう書くと、「リンクをクリックしたときに image.png をダウンロード」します

じゃあなぜ「URL」って名前なの？

理由は「ブラウザがURL形式として理解できる」からです。

ブラウザにとっては：

https://... → 外部リソース

data:... → 文字列内のデータ

どちらも「URL」として扱えるので、
HTMLタグに同じように使えるんです👇

<img src="data:image/png;base64,iVBORw0K..." />


a.download = `${filename}.png`; 
    a.click();
.download という（プロパティ）を追加すると、
「このリンク先を開くんじゃなくて、ダウンロードしてほしい」という命令になります
今回のコードでの動き

あなたのコードでは、サーバー上の画像ではなくて
JavaScriptで生成したPNGデータ（＝dataURL） を直接 href に入れています👇

a.href = dataURL; // data:image/png;base64,〜〜
a.download = `${filename}.png`;
a.click();


<a> タグの基本動作
<a href="画像URL">リンク</a>


クリックするとブラウザは href の URL を開こうとします。

画像やファイルならブラウザによって「表示」されることもあります。

2️⃣ download 属性の役割
a.download = "my_drawing.png";


これを設定すると、クリックしたときに ブラウザが「開く」ではなく「ダウンロード」 するようになります。

プロパティに指定した文字列が 保存されるファイル名 になります。

つまり、<a href="..." download="my_drawing.png"> と同じ意味です。

3⃣性格診断ボタンをクリックすると、前回の文字列をリセット。診断用画面モーダルと、判定ローディング中のモーダルを表示。一定時間（３秒）後、canvasSindan(ctx)関数を走らせて、red,blue,greenのピクセル要素から多いピクセル要素ごとに文字列を返し、ローディングモーダルを非表示にし、resultモーダルを表示。resultモーダルに返ってきた文字列をいれて表示。

メソッド名：getImageData(x, y, width, height)
🔹 役割：

Canvas上の指定領域（矩形範囲）から、各ピクセルの色情報（RGBA値）をすべて取得します。

🔹 引数：
引数	型	意味
x	number	取得範囲の左上のX座標
y	number	取得範囲の左上のY座標
width	number	横幅（ピクセル数）
height	number	高さ（ピクセル数）

返り値のオブジェクトが持つ
プロパティ名	型	内容
width	number	取得範囲の幅（ピクセル数）
height	number	取得範囲の高さ（ピクセル数）
data	Uint8ClampedArray	各ピクセルのRGBA値を格納した配列

.data の配列には、Canvas上の全ピクセルのRGBA値が1次元で詰まっています。

例えば：2ピクセルだけあった場合
ピクセル	R	G	B	A（透明度）
ピクセル1	255	0	0	255
ピクセル2	0	255	0	255

このデータは配列にこう入ります👇

[255, 0, 0, 255, 0, 255, 0, 255]

.textContent とは

DOM 要素の 中のテキスト を取得したり、書き換えたりできるプロパティ
<span id="demo">こんにちは</span>

const demo = document.getElementById("demo");
console.log(demo.textContent); // => "こんにちは"

demo.textContent = "おはよう";
console.log(demo.textContent); // => "おはよう"

<span>は「特別な意味を持たない」。
<p>基本的な特徴

→ 前後に自動で改行が入り、幅は基本的に親要素いっぱいに広がる。
→ 文書構造上、「段落」を表すため、スクリーンリーダーやSEOでも認識されやすい。
→ 基本的にテキストやインライン要素（<span>や<a>など）を中に入れる。

4⃣次の実装機能案は、マッチングお絵描き機能（他のユーザーとcanvas内を自由に書ける。実装が難しかったら、cpuで適当に書かせる）　か、canvas内をジグソーパズル化して、ゲームみたいにする。

性別を選択してもらって、ランダム(マッチング時間ランダム、配列に何個か、女性、男性のプロフィール画像とかを登録？？？しておく？)で、異性のプロフィール画面表示。からのマッチング成功！→一緒に同じキャンバスでかける風(相手の方はcpu(ランダムでcanvas上に描画&ランダムでcanvas上を白で描画(消去))
&ランダムでテキストを送ってくるとか) 　　とりあえず次はこの機能を実装する。
できたら
1⃣WEBsoketでリアルタイム通信をし、本当のplayerと一緒に描けるようにする。（機能的にいいとか、すごいとかは置いといて、ユーザーが楽しくなるようなものを追加する）というお絵描きアプリコンセプト、機能性や利便性は捨て、楽しんでもらいたい。）
2⃣じぐぞーパズル化して、ゲーム風（コンセプトにあう）
3⃣効果音をつける。　（楽しくなるので、コンセプトにあう）
4⃣ボタンをクリックすると、他のurlに飛ばす。（ランダムurlを生成し、そのurlに飛ばす。機能を最初考えた。面白いアイデアだが、授業内課題なので、やばいurlに飛ぶと危険なので却下）
5⃣ランダムモード派手化（今のままじゃ地味、私は、面白みに欠けると感じた。花火や、派手なモーション、3⃣効果音をつける　を実装できれば、楽しいか？）
このどれかを実装する。


4⃣お絵描きマッチング機能
mattinguBtnをクリックすると、mattingu 関数が動く→mattingu_modal.style.display = "block"にし→ランダム時間の間、mattigu_loading_modalを表示→既に登録してある配列からrandomProfileオブジェクト化し、 = profile[Math.floor(Math.random()*profile.length)] mattingu_profile_modal.textContentに反映。8秒間mattingu_profile_modalを表示→mattingu_modal.style.display = "none";にし、setInterval(startCpuDrawing,2000),setInterval(startChating,5000)それぞれの時間ごとに動かす→mattinguBtn.textContent = "マッチング終了！"ボタン要素のテキストを変更→cpuDrawing = trueにしてあるので、再度ユーザーがボタンをクリック（クリックイベントが発火）した時、if(cpuDrawing){
        mattinguBtn.textContent = "お絵描きマッチング開始!!（他のplayerと一緒に書けるよ）";
        cpuDrawing = false;
        stopcpu();
        stopcpu_chat();
        return ;
    }につかまり、clearInterval(cpuinterval_id),clearInterval(cpuChatinterval_id)し、cpuinterval_id = setInterval(startCpuDrawing,2000);
        cpuChatinterval_id = setInterval(startChating,5000);を停止。

        
// ランダムプロフィール表示
        mattingu_profile_modal.innerHTML = 
        `
        プロフィール<br>
        名前: ${randomProfile.name}<br>
        年齢: ${randomProfile.age}<br>
            性別: ${randomProfile.gender}<br>
        住所: ${randomProfile.address}<br>
        電話: ${randomProfile.phone}<br>
        の player とマッチングしました！<br>
        一緒にお絵かきを楽しもう！
        `;

改行を反映させる3つの方法
✅ 方法①：innerHTML ＋ <br> タグを使う（もっとも一般的）
mattingu_profile_modal.innerHTML = `
  プロフィール<br>
  名前: ${randomProfile.name}<br>
  年齢: ${randomProfile.age}<br>
  性別: ${randomProfile.gender}<br>
  住所: ${randomProfile.address}<br>
  電話: ${randomProfile.phone}<br>
  の player とマッチングしました！<br>
  一緒にお絵かきを楽しもう！
`;
→ <br> タグがHTMLとして解釈されるので、きちんと改行される ✨

✅ 方法②：CSSで「改行文字をそのまま表示」させる

もし textContent のまま使いたいなら、
CSSに以下を指定すればOKです👇

#mattingu_profile_modal {
  white-space: pre-line;
}


📘 white-space: pre-line は
「\n を改行として表示し、余計な空白は無視する」設定です。

✅ 方法③：innerText を使う（軽めの方法）
mattingu_profile_modal.innerText = `プロフィール
名前: ${randomProfile.name}
年齢: ${randomProfile.age}
性別: ${randomProfile.gender}
住所: ${randomProfile.address}
電話: ${randomProfile.phone}
のplayerとマッチングしました！
一緒にお絵かきを楽しもう！`;


innerText は \n を改行として扱ってくれるので、
見た目でもちゃんと改行されます。
innerHTML	要素の中身をHTMLとして扱う	✅ 有効	❌（<br>で改行）
innerText	要素の中身を「テキスト」として扱う	❌ 無効	✅ 改行OK
textContent	テキスト内容（隠し要素含む）	❌ 無効	✅ 改行OK

JSでは、追加・削除して見た目やアニメーションを切り替えるのが一般的。

bubble.classList.add('show');   // 出現
bubble.classList.remove('show'); // 消える

次の案（今のやりたい気持ち順）
1⃣pcuがランダムで図形書く
2⃣いっそのこと他のplayerとできるようにする。（websocketやってみたいだけ）
4⃣ボタンやmousedownイベントに効果音追加
3⃣new cpuがお絵描きする図形を当てる。持ち点があって0になるか5ターン経過すると終了。一番持ち点が多いやつが勝ち。図形を当てるとプラス。外すとマイナス。（これも複数playerでできるといいなーってことでwebcsoket）
5⃣canvasジグゾーパズル化

2⃣を実装する
Node.js が入っているか確認。
node -v
npm -v
package.json を生成
npm init -y
必要なライブラリをインストール
npm install express socket.io

オリジン(origin) とは、Webブラウザから見た「プロトコル + ドメイン + ポート」の組み合わせのことです。
例：

http://localhost:3000

http://127.0.0.1:3000

https://example.com
これらはすべて オリジンが異なる と見なされます。

CORS (Cross-Origin Resource Sharing) は、ブラウザが「異なるオリジンから来た通信を許可するかどうか」を決める仕組みです。

cors: { origin: "*" } を指定すると、どのオリジンからの接続でも許可する、という意味になります。

ngorkを使う時に、このオプション設定がいる理由

ngrokで動かす場合の状況

普段はローカルで http://localhost:3000 にアクセスしている

ngrokを使うと、外部に公開されたURL（例：https://abcd1234.ngrok.io）からアクセスできるようになる

つまり、ブラウザから見た接続元のオリジンが変わるわけです：

元は：http://localhost:3000（サーバー側オリジン）

ngrok経由：https://abcd1234.ngrok.io（クライアント側オリジン）

ブラウザはオリジンが違うと「別オリジン通信」と判断して、普通は拒否します。

2️⃣ CORSオプションの必要性

ここで cors: { origin: "*" } を指定すると、サーバーは「どのオリジンから来てもOKだよ」と宣言してくれるわけです。

ローカルだけなら必要ないこともある

ngrokや別PCから接続する場合は必須

import express from "express";//node.jsでwebサーバーが簡単に立てれる用のライブラリ（バックエンド用のライブラリ）
import http from "http";
import { Server } from "socket.io";//リアルタイム通信を可能にする（websocket）用のライブラリ
import path from "path";//osによって違うパス区切りを吸収
import { fileURLToPath } from "url";//import.meta.url（ファイルURL）を実際のファイルパスに変換

const __filename = fileURLToPath(import.meta.url);//import.meta.urlで現在のファイルurl（全体）を取得。 fileURLToPath()でファイルパスに変換。変換したものを__filenameに代入
const __dirname = path.dirname(__filename);//そのファイルパスのフォルダパスのみ取得。__dirnameに代入。

//サーバー設定
const app=express();
const server=http.createServer(app);//expressのappを渡してhttpサーバーを生成
const io =new Server(server,{ cors: {origin:"*"} } );//インスタンス生成。引数にserverを渡すことで同じポート番号でsocket.io通信可能。引数にどのurlからでも接続okにするオプションを渡す(ngorkや同じwifiでやる時にブラウザが「別のオリジンからの接続」をブロックしないようにするため)オリジン→README
//mainpage-clientフォルダ以下の静的ファイルを配信→静的ファイル（動的に生成されない）
app.use(express.static(path.join(__dirname,"mainpage-client")))//express.static は、Expressが 指定したフォルダの中身を「そのままブラウザに返す」機能。path.join(__dirname, "public") → public フォルダの絶対パスを作成

//onは受信。emitは送信
//ioはwebsocket全体を管理するインスタンス（オブジェクト）
//socketを引数に渡すことで、そのクライアント専用の通信線オブジェクトとなる
//よって初回接続時はio.on("conection",関数(socket){})でそのクライアント専用のオブジェクトとなり、{}の中にこれ以降socket.on emit でイベント処理。切断処理が入るまでこの関数が動くイメージ。これにより総横行通信が可能
io.on("conection",(socket) =>{
    console.log("接続成功！",socket.id);

    socket.on("startmattingu",(gender)=>{
        console.log(`${socket.id}がマッチング処理を開始${gender}`);
        // 仮に1部屋にまとめる（人数制限は後で追加）
        const room = "mattinguRoom";
        socket.join(room);//Socket.io の「ルーム」機能」 を使うときに呼ぶメソッド。Socket.io では全員に一斉送信することもできますが、特定のグループ（ルーム）だけに送信したいことがあります。socket.join("room1") を呼ぶと、そのソケットが "room1" というルームに所属するようになります。
        socket.emit("matched", room); // クライアントにルーム通知
        console.log(`${socket.id} がルームに参加: ${room}`);
    });

    // 描画データ受信
    socket.on("draw", (data) => {
        // 同じルームの他のユーザーに送信
        socket.to(data.room).emit("draw", data);
    });

    socket.on("disconnect", () => {
        console.log("切断:", socket.id);
    });
})

この機能は断念。

3⃣を実装（複数人対応の双方向性通信をやってみたかったから）

したかったが、時間的に不可能か？

賭博機能仕様書
https://chatgpt.com/share/68f4b72c-4304-8013-9b61-53856b3dee6d

🧩 1. Node.js のインストール

※ すでにインストール済みだが、一応。手順を載せる（chat gptコピペ）

✅ 手順

公式サイト
👉 https://nodejs.org/ja

LTS（推奨版）をダウンロードしてインストール。

インストール後、ターミナルまたはコマンドプロンプトで確認：

node -v
npm -v


出力例：

v22.3.0
10.5.0


両方表示されればOKです。

📦 2. npm について

npm（Node Package Manager）は Node.js に 標準で同梱 されています。

なので、別途インストール不要です。
すでに npm -v が動くなら準備完了です。

🧰 3. プロジェクトの作成

作業用フォルダを作り、そこでプロジェクトを初期化します。

mkdir websocket-demo
cd websocket-demo
npm init -y


これで package.json が自動生成されます。
（プロジェクト設定ファイル）

🚀 4. Express と Socket.IO のインストール
npm install express socket.io


これで、サーバー側のモジュールが入りました。

🧠 5. サーバーコード作成

server.js というファイルを作って、以下を記述します：

// server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public")); // publicフォルダ内を公開

io.on("connection", (socket) => {
  console.log("🟢 ユーザーが接続しました:", socket.id);

  socket.on("chat message", (msg) => {
    console.log("💬 受信:", msg);
    io.emit("chat message", msg); // 全員に送信
  });

  socket.on("disconnect", () => {
    console.log("🔴 ユーザーが切断しました:", socket.id);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`✅ サーバー起動中：http://localhost:${PORT}`);
});

💬 6. クライアント側（public/index.html）

プロジェクトフォルダに public フォルダを作り、index.html を置きます。

<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <title>Socket.IO チャット</title>
</head>
<body>
  <h2>チャットルーム</h2>
  <ul id="messages"></ul>
  <input id="input" autocomplete="off" /><button id="sendBtn">送信</button>

  <!-- Socket.IO クライアントライブラリ -->
  <script src="/socket.io/socket.io.js"></script>
  <script>
    const socket = io();

    const input = document.getElementById("input");
    const btn = document.getElementById("sendBtn");
    const messages = document.getElementById("messages");

    btn.addEventListener("click", () => {
      const msg = input.value;
      if (msg) {
        socket.emit("chat message", msg);
        input.value = "";
      }
    });

    socket.on("chat message", (msg) => {
      const li = document.createElement("li");
      li.textContent = msg;
      messages.appendChild(li);
    });
  </script>
</body>
</html>

▶️ 7. サーバー起動
node server.js


出力：

✅ サーバー起動中：http://localhost:3000


ブラウザで http://localhost:3000 を開けば、
チャットが動作します（複数タブで確認可能）。

🧾 8. npm を使う理由

外部ライブラリ（Express, Socket.IO など）を 簡単に導入・管理できる

package.json に依存関係を自動記録できる

他の人が npm install だけで同じ環境を再現できる

つまり、npm は必須です（自動でNode.jsとセットなので安心）。

発表用メモ
今回私はヘンテコお絵描きアプリを開発しました。
まず基本機能は以下の５つで、色や太さを選んで描けるペンモード、白色固定の消しゴムモード、そしてUNDO/REDO機能、PNG形式でローカル保存できる保存ボタンなど、最低限のお絵描き機能は保持しています。
しかし、このアプリの本質はここからです。
まず、
１つ目と２つ目の機能として、　太さ変更とランダム機能です。
このように色と太さを毎回ランダムで描画できます。
３つ目の機能として、　お絵描きマッチング機能です。
この機能は、他のプレイヤーと一緒にお絵描きをしている気分を味わえる機能です。実際はcpuなので、一人でも安心して使えます！
４つ目の機能として、　性格診断機能です。
この機能はcanvas内に描画されている色をもとに性格診断を表示するという、何の根拠もない機能です。
５つ目の機能として、　保存しようとすると、×ボタンが逃げる機能です。
この機能は保存しようとすると、保存するためのバツボタンが逃げるという機能です。最悪のユーザー体験を味わることができます。
最後に６つ目の機能として、　賭博機能です。
この機能は、描画される図形を当てて、高得点を目指して戦う機能です。

このアプリはユーザーがなんだこれと思わず思ってくれるような面白い機能をたくさん追加しました。このアプリを通じてユーザーが笑顔になってくれると嬉しいです。

