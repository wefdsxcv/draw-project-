const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

//document は ブラウザが自動で用意してくれるオブジェクト 
//現在開いている HTMLページ全体（DOM） を JavaScriptから操作するためのオブジェクト。
//'2d' は 2次元描画用 のコンテキストを指定するための文字列。
//2D描画用のAPI（線を描く、塗りつぶす、文字を書くなど）が使えるように

//状態管理
let drawing = false;
let randommode =false;
let currentmode = "pen";
let last_zahyou = { x: 0, y: 0 };//グローバル変数として宣言しておくことで値を保持

// ランダム用変数
let randomColor = '#000000';
let randomThickness = 2;

// スライダー・カラーピッカー要素取得
const colorpicker = document.getElementById('colorpicker');
const thicknessSlider = document.getElementById('thickness');

//初期値設定
let currentcolor = colorpicker.value;
let currentthickness = thicknessSlider.value;

//ペン、消しゴムモード切替
document.getElementById('pen').addEventListener('click', () => { currentmode = 'pen'; })
document.getElementById('eraser').addEventListener('click', () => { currentmode = 'eraser'; })
document.getElementById('random').addEventListener('click', () => {
    randommode = !randommode;
    if (randommode) {
        random.textContent = 'ランダム：ON';//radom要素のテキスト変更
    }else{
        random.textContent = 'ランダム：OFF';
    }
});

//カラー変更
colorpicker.addEventListener('input', (e) => {
    randomColor = e.target.value; // ユーザー操作で色を固定
});

//太さ変更
thicknessSlider.addEventListener('input', (e) => {
    randomThickness = e.target.value; // ユーザー操作で太さを固定
});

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

//画面サイズに合わせてcanvas領域を確保
function resizeCanvas() {
    canvas.width = window.innerWidth;//windowの横表示領域をcanvasの表示領域とする　　
    canvas.height = window.innerHeight - document.getElementById('toolbar').offsetHeight //windowsの縦表示領域　－　要素の表示上の高さ　
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

//マウスcanvas内座標取得関数（全画面のマウス座標（e.clientX）ー　キャンバス位置（canvas.getBoundingClientRect()）
function getmousepos(e) {
    const canvas_zahyo = canvas.getBoundingClientRect();//その要素（canvas）の「ブラウザ画面上での位置とサイズ」を返すメソッド。
    //left	画面左端から要素の左端までの距離
    //top	画面上端から要素の上端までの距離
    //right	画面左端から要素の右端までの距離
    //bottom	画面上端から要素の下端までの距離
    //width	要素の幅（右-左）
    //height	要素の高さ（下-上）
    return {
        x: e.clientX - canvas_zahyo.left,
        y: e.clientY - canvas_zahyo.top
    };
}

//描画開始処理
canvas.addEventListener('mousedown', startdraw);

function startdraw(e) {//jsは引数にオブジェクトを渡せる
    //画面初期状態をundostackに保存
    savestate();
    drawing = true;
    last_zahyou = getmousepos(e);

    if(randommode){
        // ランダム色と太さを生成（描画中は固定）
        randomColor = getRandomColor();
        randomThickness = getRandomThickness();

        // UIに反映
        colorpicker.value = rgbToHex(randomColor);//rgb形式をhex形式に変換（hex形式じゃアないと、カラーピッカーに反映できない）
        thicknessSlider.value = randomThickness;
    } else{
        // ★ランダムOFF時はユーザー指定値をそのまま使用
        randomColor = colorpicker.value;
        randomThickness = thicknessSlider.value;
    }
}

//描画中処理
canvas.addEventListener('mousemove', mouse_move_drawing);

function mouse_move_drawing(e) {
    if (!drawing) return;//drawingはboolean型(真理値型)  可読性を上げる為、早期return
    const now_zahyou = getmousepos(e);
    if (currentmode === 'pen') {
    if (randommode) {
        ctx.strokeStyle = randomColor; // ランダムモード時は固定済みのランダム色
    } else {
        ctx.strokeStyle = colorpicker.value; // ランダムOFF時はピッカーの色を直接使う
    }
    }else if (currentmode === 'eraser') {
        ctx.strokeStyle = '#FFFFFF';//消しゴムは白色
    }

    ctx.lineWidth = randomThickness;//線の太さはpenモード、消しゴムモード共通
    ctx.lineCap = 'round';//buut=>線の端を四角くする //round=>線の端を丸くする //square=>線の端を四角くする（buttよりも少し長くなる）
    ctx.beginPath();
    ctx.moveTo(last_zahyou.x, last_zahyou.y);
    ctx.lineTo(now_zahyou.x, now_zahyou.y);
    ctx.stroke();
    last_zahyou = now_zahyou;
}

//描画終了処理
canvas.addEventListener('mouseup', finishdraw);
canvas.addEventListener('mouseout', finishdraw);

function finishdraw() {
    drawing = false;
    ctx.beginPath();//前の線とつながらないようにするため
}

//履歴用スタック（配列）
let undostack = [];//undo 一つ戻す
let redostack = [];//redo 一つ進む
const maxhistory = 100;//履歴の最大数

// 初期状態を保存（空キャンバス）
savestate();

function savestate() {
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);//getImageData キャンバスのピクセル情報を全部取得
    undostack.push(data);//配列用のメソッド push() 配列の末尾に要素を追加するメソッド

    if (undostack.length > maxhistory) {
        undostack.shift();//配列の先頭を削除するメソッド
    }

    // 新しい操作があったら redo はリセット
    redostack = [];
}

//undo処理
document.getElementById("undo").addEventListener('click', undo);

function undo() {
    if (undostack.length > 0) {
        //今の状態をredoに追加
        let current = ctx.getImageData(0, 0, canvas.width, canvas.height);
        redostack.push(current);

        //undostackから最後の状態を一つ取り出す
        let prevstate = undostack.pop();
        ctx.putImageData(prevstate, 0, 0);//putImageData undostackから取り出した、ピクセル情報を持つ(prevstateオブジェクト）をキャンバスに描画
    }
}

//redo処理
document.getElementById("redo").addEventListener('click', redo);

function redo() {
    if (redostack.length > 0) {
        //今の状態をundoに追加
        let current = ctx.getImageData(0, 0, canvas.width, canvas.height);
        undostack.push(current);

        //redostackから最後の状態を一つ取り出す
        let nextstate = redostack.pop();
        ctx.putImageData(nextstate, 0, 0);//putImageData redostackから取り出した、ピクセル情報を持つ(nextstateオブジェクト）をキャンバスに描画
    }
}

//保存ボタンを押すと
document.getElementById("savefile").addEventListener('click',() =>{
    document.getElementById("savegamenn").style.display = "block";//保存ボタンをクリックすると、savemodal_spaが表示される
});

//×ボタンがマウスカーソルから逃げる（離れる）処理
const batubtn = document.getElementById("runwayBtn");
document.addEventListener('mousemove',(e) =>{
    if (savegamenn.style.display=== "none" || savegamenn.style.display === ""){
        return;//モーダルの時に早期リターン。
    }
    const Btn_zahyou = batubtn.getBoundingClientRect();//getBoundingClientRect 要素がブラウザの画面上でどこにあるか、どれくらいの大きさかを取得するメソッド 
    const x = e.clientX - (Btn_zahyou.left + Btn_zahyou.width / 2);//マウスカーソルのX座標（ブラウザの表示領域左端からの距離) - Btn_zahyou.left ボタンの左端のX座標（画面左端からボタン左端までの距離）Btn_zahyou.width / 2 ボタンの幅の半分 
    const y = e.clientY - (Btn_zahyou.top + Btn_zahyou.height / 2);//マウスカーソルのY座標（ブラウザの表示領域上端からの距離) - Btn_zahyou.top ボタンの上端のY座標（画面上端からボタン上端までの距離）Btn_zahyou.height / 2 ボタンの高さの半分 画面の上端からボタンの中心までのY距離    つまり画面上部からのマウスのＹ座標位置ー画面上部からのボタンの中心位置までのY座標位置
    const distance = Math.hypot(x,y);//Math は JavaScriptの組み込みオブジェクト（グローバルオブジェクトの1つ）です。hypot() メソッドは、引数として与えられた数値の平方根の合計を返します。2次元空間における2点間の距離を計算するために使用されます。
    //ランダムな位置を生成
    if(distance <100){
        const maxX = window.innerWidth - Btn_zahyou.width;//Btn_zahyouにbtn要素がブラウザのどこにあるか等の情報が入っている（オブジェクトになっている）　　　　　ボタンがはみ出さないように「はみ出さない最大位置」＝「画面サイズ − ボタンのサイズ」
        const maxY = window.innerHeight - Btn_zahyou.height;//window.innerWidth ブラウザの表示領域の幅を取得するプロパティ window.innerHeight ブラウザの表示領域の高さを取得するプロパティ
        batubtn.style.left = `${Math.random() * maxX}px`;//出したはみ出さないようにした最大値をかけてランダム生成
        batubtn.style.top = `${Math.random() * maxY}px`;//randam()は0～1のランダムな小数を生成
        //dom要素.style でJSから直接スタイルを変更する。動的にstyleを変えたい時 に使う
    }
});

const message = document.getElementById('message');

batubtn.addEventListener('click',()=>{
    message.style.display = 'block'; // 表示

    // 1.5秒後にモーダル非表示
    setTimeout(() => {
        document.getElementById("savegamenn").style.display = "none";
        message.style.display = 'none';
    }, 1500);
    // 保存処理
    // 少し待ってから保存実行（描画が反映されるのを待つ）
    setTimeout(() => {
        savecanvas();
        message.style.display = 'none';
    }, 300); // 0.3秒ほど待つと確実
    
});

function savecanvas(){
    const canvas = document.getElementById("canvas");
    const dataURL = canvas.toDataURL("image/png"); //Canvasの中身は ビットマップのピクセルデータ  「画像そのものを文字列（Base64形式）に変換して、それを URL として表現したもの
    
    const filename = prompt("保存するファイル名を入力しろ","my_drawing")//これは「ブラウザの入力ダイアログ」を出す関数です！関数名：prompt()引数：メッセージ文字列（ユーザーに見せる文章）初期値（あらかじめ入力欄に入っている文字列、任意）　
    if(filename){
    const a = document.createElement('a');//HTMLでは「リンク（aタグ）」がもともと「ブラウザに何かを開かせたりダウンロードさせる」ための仕組み
    a.href = dataURL;//href プロパティとは？HTMLの <a> タグにある リンク先 を表す属性
    a.download = `${filename}.png`; // 入力された名前を反映
    a.click();
    }
}

//診断ボタン押したときの処理
const sindanBtn = document.getElementById("sindanBtn");
sindanBtn.addEventListener('click',sindanClick);

const sindan_modal = document.getElementById("sindan-modal");
const loading = document.getElementById("loading");
const result = document.getElementById("result");
const batuBtn = document.getElementById("batuBtn");

function canvasSindan(ctx){
    const canvas_data = ctx.getImageData(0, 0, canvas.width, canvas.height);//キャンバス全体の RGBAピクセルデータ を持つオブジェクトを返す。
    const data = canvas_data.data;//そのオブジェクトのdataプロパティの値を変数に代入。dataプロパティは配列（一次元配列　例；[255, 0, 0, 255, 0, 255, 0, 255]）

    let red_count= 0;
    let green_count= 0;
    let blue_count= 0;

    for(let i=0;i<data.length;i+=4){
        const r = data[i];//0
        const g = data[i+1];//1
        const b = data[i+2];//2
        //このアプリではまだ透明度は実装していないので、取得しない
        //i += 4して次のredPixelの値を代入
        if(r>200){//最大値255
            red_count++;
        }
        if(g>200){
            green_count ++;
        }
        if(b>200){
            blue_count ++;
        }
        
    }

    const total = red_count + green_count +  blue_count ;

    if(total === 0) {
        return "あなたは病んでいる可能性がある。心療内科受診をオススメします(>_<)";
    } else if(red_count >= green_count && red_count >= blue_count) {
        return "赤多いね。松岡修三タイプ🔥";
    } else if(green_count >= red_count && green_count >= blue_count) {
        return "あなたは自然体で穏やかなタイプ🌿";
    } else if(blue_count >= red_count && blue_count >= green_count) {
        return "あなたは冷静で思慮深いタイプ❄️";
    } else {
        return getRandomResult();
    }
}

function getRandomResult(){
    const result = [
        "あなたは冒険心旺盛タイプ🗺️",
        "あなたはクリエイティブタイプ🎨",
        "あなたは分析好きタイプ📊",
        "あなたは自由気ままタイプ🕊️",
        "今日の天気は晴れでしょう",
        "明日の天気は曇りでしょう",
        "あなたは怠け者タイプ"
    ];
    return result[Math.floor(Math.random()*result.length)];//Math.randomは少数。のため、1.23とかになると配列のアクセスができない。そのため、「Math.floor() は 小数点以下を切り捨てて整数にする関数
}

function batuBtn_click(){
    sindan_modal.style.display = "none";
}

function sindanClick() {
    result.textContent = ""; // ここでリセット
    sindan_modal.style.display = "block";
    loading.style.display = "block";//まずローディングモーダルを表示
    //３秒後にcanvasSindan関数を動かす
    setTimeout( () => {//「指定した時間が経過したあとに、その中の処理を実行してね」と予約する関数
        const resultText = canvasSindan(ctx);//文字列でかえって来る想定
        loading.style.display = "none";//ローディングモーダル非表示
        result.style.display ="block"//resultモーダルを表示
        result.textContent = resultText; //たぶんこれで文字列表示されるはず。
    },3000);

    batuBtn.addEventListener('click',batuBtn_click);//バツボタンをクリックすると元のcanvas領域の画面に戻る
}

//お絵描きマッチング機能（cpuがcanvas内をランダムで描写）

const mattinguBtn = document.getElementById("mattinguBtn");

mattinguBtn.addEventListener("click",mattingu);

const mattingu_modal = document.getElementById("mattingu_modal");
const mattigu_loading_modal =document.getElementById("mattigu_loading_modal");
const mattingu_profile_modal =document.getElementById("mattingu_profile_modal");

//状態管理
let cpuDrawing = false;
let cpuinterval_id;
let cpuChatinterval_id;

function mattingu (){
    //もし、cpuDrawingがtrue（マッチング中）ならstopcpuDrawing関数を走らせ、
    if(cpuDrawing){
        mattinguBtn.textContent = "お絵描きマッチング開始!!（他のplayerと一緒に書けるよ）";
        cpuDrawing = false;
        stopcpu();
        stopcpu_chat();
        return ;
    }
    mattingu_modal.style.display = "block";

    //<select id="genderSelect">のどれかの要素をクリックすると、mattigu_loading_modalを表示
    //if(){      いったんコメントアウト

    //}

    mattigu_loading_modal.style.display = "block";

    //ランダムでプロフィール出すための二次元配列
    const profile = [
        { name: "城本", age: 11, gender: "女", address: "東京", phone: "0120-107-929" },
        { name: "竹本", age: 30, gender: "男", address: "大阪", phone: "080-9876-5432" },
        { name: "次郎", age: 22, gender: "女", address: "名古屋", phone: "070-1111-2222" },
        { name: "美咲", age: 28, gender: "女", address: "福岡", phone: "090-3333-4444" }
    ];

    const randomProfile = profile[Math.floor(Math.random()*profile.length)];//変数に代入（オブジェクト化）

    //ランダム時間までmattigu_loading_modalを表示
    const waitTime =3000 + Math.random()*2000;
    setTimeout( () =>{
        mattigu_loading_modal.style.display = "none";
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

        mattingu_profile_modal.style.display = "block";
    },waitTime);

    // 8秒後に非表示
    setTimeout(() => {
        mattingu_profile_modal.style.display = "none";
        //元のvanvas要素の画面に戻って、cpuが動く
        mattingu_modal.style.display = "none";
        cpuDrawing = true;
        cpuinterval_id = setInterval(startCpuDrawing,2000);
        cpuChatinterval_id = setInterval(startChating,5000);
        //ボタン要素をマッチング終了に変化
        mattinguBtn.textContent = "マッチング終了！"
    }, 8000); // 8000ミリ秒 = 8秒
}
// CPUランダム描画関数
function startCpuDrawing() {
    //拡張案として、ここは直線で白かランダム色、ランダム太さで描画するだけだが、○、星、♡とかの図形かけたらいいよね
    if(cpuDrawing){
        //20%の確率で白で描画。残り80%の確率の内ランダムで色、太さを決めて、canvas内座標ピクセルを計算し、描画する（ランダムモードからコード持ってくる。）、描画の仕方として、まる、しかく、直線、星形とかもできたら面白い。ランダムモードで追加予定のモーション（動作）ありのものをこの機能に流用したい。
        const erase = Math.random() <0.2//randomメソッドは０～１までの少数を返す。random < 0.2 ってやると、ランダムで生成された値が0.2未満の時、真理値型を返す。そのためeraseはbool型
        if(erase){
            ctx.strokeStyle="rgb(255, 255, 255)";//白で固定
            ctx.lineWidth= getRandomThickness();//返り値number//線の太さを設定
           
            //二点のランダムcanvas内座標取得
            const x1=Math.random()*canvas.width;
            const y1=Math.random()*canvas.height;
            const x2=Math.random()*canvas.width;
            const y2=Math.random()*canvas.height;
            
            ctx.beginPath();//パスをリセット
            ctx.moveTo(x1,y1);//x1,y1座標を現在のペンの位置に設定
            ctx.lineTo(x2,y2);//x2,y2まで直線のパスを追加。その後現在のペン位置としてx2,y2を設定
            ctx.stroke();//現在のパス情報をcanvasに描画
        }else{
            zukei = ["line","maru","sikaku"];
            const random_zukei = zukei[Math.floor(Math.random() * zukei.length)];

            switch (random_zukei){//式
                case "line"://値 式と値が一致した時の処理
                    mattingu_cpu_random_drawing_line();
                    break;
                case "maru":
                    mattingu_cpu_random_drawing_maru();
                    break;
                case "sikaku":
                    mattingu_cpu_random_drawing_sikaku();
                    break;
            }    
        }
    }
}

function mattingu_cpu_random_drawing_line(){
    //既に存在するランダムで色、太さを返す関数
    ctx.strokeStyle= getRandomColor();//返り値string//rgb(${r},${g},${b})`形式の文字列を線の色として設定
    ctx.lineWidth= getRandomThickness();//返り値number//線の太さを設定
    //二点のランダムcanvas内座標取得
    const x1=Math.random()*canvas.width;
    const y1=Math.random()*canvas.height;
    const x2=Math.random()*canvas.width;
    const y2=Math.random()*canvas.height;
    //
    ctx.beginPath();//パスをリセット
    ctx.moveTo(x1,y1);//x1,y1座標を現在のペンの位置に設定
    ctx.lineTo(x2,y2);//x2,y2まで直線のパスを追加。その後現在のペン位置としてx2,y2を設定
    ctx.stroke();//現在のパス情報をcanvasに描画
}
function mattingu_cpu_random_drawing_maru(){
    //既に存在するランダムで色、太さを返す関数
    ctx.strokeStyle= getRandomColor();//返り値string//rgb(${r},${g},${b})`形式の文字列を線の色として設定
    ctx.lineWidth= getRandomThickness();//返り値number//線の太さを設定
    //半径rをランダム取得
    const x =Math.random()*canvas.width;
    const y=Math.random()*canvas.height;
    const r=Math.random() * 40 +10;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);//x,y,r,描き始めの角度（ラジアン）,描き終わりの角度（ラジアン）0～2PIで円 Math.PIは円周率π
    ctx.stroke();
}
function mattingu_cpu_random_drawing_sikaku(){
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const w = Math.random() * 60 + 10;  // 幅
    const h = Math.random() * 60 + 10;  // 高さ
    ctx.beginPath();
    ctx.rect(x, y, w, h);               // 四角形パス追加
    ctx.stroke();
}
//startCpuDrawing関数停止用関数
function stopcpu(){
    clearInterval(cpuinterval_id);
    console.log("ooooooooo");
}

const chatText = document.getElementById("chatText");

function startChating(){
    // ここに、ランダムでテキストを送るような処理書きたい。
    const chat_text = ["絵うまいね","うーん","すまん","間違えた","これどう？","！","？","え？",];
    //chat_textの?番目の文字列を.textContextに反映
    chatText.textContent=chat_text[Math.floor(Math.random()*chat_text.length)];
    // 一度クラスを外す（二回目以降にモーションをつけるため、#chatText.showから#chatTextに）
    chatText.classList.remove('show');
    void chatText.offsetWidth; // offsetWidth プロパティを読むと、ブラウザは「要素のレイアウト情報を計算して返す」＝reflow（再レイアウト）
    //.show cssスタイルを反映
    chatText.classList.add('show');
}

//startChating止める用関数
function stopcpu_chat(){
    clearInterval(cpuChatinterval_id);
}

//賭博お絵描き機能実装(保存処理は別タグ出したくなかったからモーダル使った。マッチング（一緒に書ける。cpuランダム描画のみ）機能も元のcanvas領域使うからモーダルでやった。診断機能は、、特にモーダルでやる意味はないが、慣れてるのでそのままやっちゃた。今回はルール説明のみモーダルで行い、ゲーム画面（名前入力用画面はgama.htmlでモーダルとしてやる。そうすることでゲーム内の処理でplayernameを扱える）は別画面（game.html)に遷移して行うことにする。)
const startBtn = document.getElementById("start_bet_Btn");
const rule_modal =document.getElementById("rule_modal");
//start_bet_Btn押したときの処理
startBtn.addEventListener("click",()=>{
    rule_modal.style.display="block";
    setTimeout(()=>{
        rule_modal.style.display = "none"; // 8秒後に閉じる
        // 次の画面（プレイヤーネーム入力）へ遷移
        window.location.href="../bet-client/game.html" // ゲーム画面用ファイルへ遷移
    },8000);
});//アロー関数って実際の業務とかだと、使われるのかな？簡単に書けるけど、可読性の面とかだとどうなんだろうか？簡単な処理なのでアロー関数で書く




