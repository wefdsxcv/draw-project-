//関数名は＿で区分け
const ok_btn =document.getElementById("ok_btn");
const name_modal =document.getElementById("name_modal");
const game_screnn =document.getElementById("game_screnn");
const line_btn = document.getElementById("line");
const maru_btn = document.getElementById("maru");
const sikaku_btn = document.getElementById("sikaku");
const score=document.getElementById("score");
const timer=document.getElementById("timer");
const canvas=document.getElementById("game_canvas");
const ctx = canvas.getContext("2d");
const result_modal =document.getElementById("result_modal");
const player_name_input = document.getElementById("player_name");
const ranking_list = document.getElementById("ranking_list");
const game_over_modal = document.getElementById("game_over_modal");
const finish_btn = document.getElementById("finish_btn");
const turn = document.getElementById("turn");


let player_name="";//グローバル変数で宣言
let player_score=0;//グローバル変数で宣言

ok_btn.addEventListener("click",()=>{
    // プレイヤー名を保持
    player_name =player_name_input.value;
    if(player_name===""){
        player_name ="名無しの挑戦者";
    }
    
    console.log("クリックされた！");
    name_modal.style.display="none";

    // 非表示→表示。中央揃えにするため flex を指定
    game_screnn.style.display="flex";
    coice_sikou_time();//メインゲーム画面を表示したら、呼び出し
});

let timercount=10;//選択思考時間　10秒
let timerInterval_id;
let user_choice =null;//文字列
turn.textContent ="1";//初期ターン　１

line_btn.addEventListener("click", () => {
    user_choice = "line";
    console.log("直線を選択:", user_choice);
    user_choice = "line";
});

maru_btn.addEventListener("click", () => {
    user_choice = "maru";
    console.log("丸を選択:", user_choice);
    user_choice = "maru";
});

sikaku_btn.addEventListener("click", () => {
    user_choice = "sikaku";
    console.log("四角を選択:", user_choice);
    user_choice = "sikaku";
});

function coice_sikou_time(){    
    //ありえんが動いてたら停止
    clearInterval(timerInterval_id);
    
    timerInterval_id = setInterval(()=>{
        timercount -=1;
        timer.textContent =timercount;//ここでtimercountの値を画面に反映
        if(timercount <0){
            timer.style.display="none";
            clearInterval(timerInterval_id);
            alert("選択時間終了！");
            //選択ボタンを非表示
            line_btn.style.display="none";
            maru_btn.style.display="none";
            sikaku_btn.style.display="none";
            
            //CPUのランダム描画と、正誤判定
            randomDrawingCpu_checkAnswer();
            //結果表示用処理
            random_cpu_score_result_show();
        }
    },1000);//1000msで1秒

    //「JavaScriptは、今実行中のスコープ（＝同期処理）を全部終えてから、非同期処理を実行する」という動きになってます。
    //「非同期処理（Promiseを返す処理）は、基本的に『同期コードの実行が終わってから』実行される」
    //ただし、await を使うと「結果を待ってから次へ進む」という特別な動きをする。

    
   
}

function randomDrawingCpu_checkAnswer(){
    zukei = ["line","maru","sikaku"];
    const random_zukei = zukei[Math.floor(Math.random() * zukei.length)];

    switch (random_zukei){//式
        case "line"://値 式と値が一致した時の処理
            game_cpu_random_drawing_line();
            break;
        case "maru":
            game_cpu_random_drawing_maru();
            break;
        case "sikaku":
            game_cpu_random_drawing_sikaku();
            break;
    }
    //図形と選択したものがあっているか判定→得点に反映
    if(score.textContent==""){
        score.textContent="0";
    }
    if(user_choice==random_zukei){
        score.textContent=parseInt(score.textContent)+2000;
        player_score= parseInt(score.textContent);
    }else if(user_choice==null){
        score.textContent=parseInt(score.textContent)-2000;
        player_score= parseInt(score.textContent);
    }else{
        score.textContent=parseInt(score.textContent)-2000;
        player_score= parseInt(score.textContent);
    }

}
function game_cpu_random_drawing_line(){
    ctx.beginPath();//パスをリセット
    ctx.strokeStyle = "#000";
    ctx.moveTo(100, 200);
    ctx.lineTo(400, 200);
    ctx.stroke();//現在のパス情報をcanvasに描画
}
function game_cpu_random_drawing_maru(){
    ctx.beginPath();//パスをリセット
    ctx.strokeStyle = "#000";
    ctx.arc(250, 200, 80, 0, Math.PI * 2);
    ctx.stroke();//現在のパス情報をcanvasに描画
}
function game_cpu_random_drawing_sikaku(){
    ctx.beginPath();//パスをリセット
    ctx.strokeStyle = "#000";
    ctx.rect(170, 120, 160, 160);
    ctx.stroke();//現在のパス情報をcanvasに描画
}

// CPU 名を決定（初回のみ）
const cpuNames = ["yuki","oguri","daisuke","oowaki"];

// cpuがゲーム全体で保持するオブジェクト
//ターンごとにcpuの名前と関係ずけて、スコア値を決定。
const cpuResult = cpuNames.map(name => ({//.map メソッドの.map(ここは一時的な変数名。現在の配列要素がここに入る,ここは配列の各要素に実行させたい関数の処理内容を書く)
    name:name, //name プロパティにcpuNames配列の各要素（name)を代入
    score: Math.floor(Math.random() * 5000) // 0〜4999 の乱数　//scoreプロパティにランダムの値を追加
}));//array.map() は、「元の配列の各要素に対して関数を実行し、その結果で新しい配列を作る 非破壊的メソッド]

//htmlでol要素に入れるためにplayerResultとcpuResultをまとめて格納しておくためのオブジェクト　グローバル宣言
let allResults = [];

//ランダムでcpu名とスコア値を決定。result用モーダルを表示（ランキング表示画面を表示）
function random_cpu_score_result_show(){

    // 前回の内容をクリア
    ranking_list.innerHTML = ""; //ランキングリストの中身を空にする

    


    // プレイヤー結果
    const playerResult = { name: player_name, score: player_score };

    //cpuResultオブジェクトとplayerResultオブジェクトをに降順にソートして追加
    const allResults = [...cpuResult, playerResult]; // スプレッド構文で結合
    // スコアで降順ソート
    allResults.sort((a, b) => b.score - a.score);

    // OL に追加
    allResults.forEach( (gennzai,index) => {//forEach とは配列の各要素に対して、順番に同じ処理を実行 mapとは違い、戻り値はない（新しく配列を作ったり、元の配列を変更したりしない（非破壊）
        const li = document.createElement("li");
        li.textContent = `${gennzai.name} : ${gennzai.score}`;
        ranking_list.appendChild(li);
    });

    // 🟡 CPUが描画した図形3秒見せる
    setTimeout(() => {
        //game_scrennを非表示
        game_screnn.style.display = "none";

         // 🟥 終了条件のチェック
        if (parseInt(turn.textContent) > 5 || player_score <= 0) {
            game_over_modal.style.display = "block";
            // 結果表示
            result_modal.style.display = "block";
            return; // 処理を終了
        }
        // 結果表示
        result_modal.style.display = "block";

        // --- 次のターン準備 ---
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        user_choice = null;
        timercount = 10;
        turn.textContent = parseInt(turn.textContent) + 1;

        
        // 3秒間結果モーダルを見せる
        setTimeout(() => {
            result_modal.style.display = "none";
            game_screnn.style.display = "flex";
            line_btn.style.display = "inline-block";
            maru_btn.style.display = "inline-block";
            sikaku_btn.style.display = "inline-block";
            timer.style.display = "block";
            coice_sikou_time(); // 次のターンを開始
        }, 3000);
        

    }, 3000); // ← 3秒後に実行    
}

finish_btn.addEventListener("click",()=>{
    window.location.href="../mainpage-client/index.html" //元の画面に
});

