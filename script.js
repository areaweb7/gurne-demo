const questions = [
    {
        text: "夜10時、上司から「至急」でチャットが届いた。どうする？",
        options: [
            { text: "即座に既読をつけて対応する", score: { resilient: 10, angel: 0, satori: 0, tamer: 5 } },
            { text: "既読をつけずに翌朝まで寝たふりをする", score: { resilient: 0, angel: 5, satori: 10, tamer: 5 } },
            { text: "「確認しました、明日一晩でやります」と牽制する", score: { resilient: 5, angel: 0, satori: 5, tamer: 10 } },
            { text: "通知オフにして、そもそも気づかない", score: { resilient: 0, angel: 0, satori: 12, tamer: 0 } }
        ]
    },
    {
        text: "会議が1時間を過ぎても結論が出ない。グーネの心境は？",
        options: [
            { text: "「時間の無駄だな」と虚空を見つめる", score: { resilient: 0, angel: 0, satori: 10, tamer: 0 } },
            { text: "「私が発言してまとめなきゃ！」とハッスルする", score: { resilient: 10, angel: 0, satori: 0, tamer: 5 } },
            { text: "前のめりな姿勢を見せつつ、晩ごはんのことを考える", score: { resilient: 5, angel: 0, satori: 5, tamer: 8 } },
            { text: "なぜか自分が怒られているような気分になり萎縮する", score: { resilient: 0, angel: 10, satori: 0, tamer: 0 } }
        ]
    },
    {
        text: "同僚が自分の手柄を横取りした。どう反応する？",
        options: [
            { text: "笑顔で「手伝ってくれて助かったよ」と刺す", score: { tamer: 12, resilient: 5, angel: 0, satori: 5 } },
            { text: "トイレで静かに涙を流す", score: { angel: 12, resilient: 0, satori: 0, tamer: 0 } },
            { text: "「徳を積んだ」と思って忘れる", score: { satori: 12, resilient: 5, angel: 5, tamer: 0 } },
            { text: "証拠を揃えてさらに上の上司に報告する", score: { resilient: 12, tamer: 5, satori: 0, angel: 0 } }
        ]
    },
    {
        text: "ランチ代。みんなと合わせて1500円のランチへ。本当は？",
        options: [
            { text: "コミュニケーション投資だと思って割り切る", score: { tamer: 8, resilient: 8, satori: 0, angel: 0 } },
            { text: "3日間の晩ごはんを抜く覚悟で食べる", score: { resilient: 5, angel: 10, satori: 0, tamer: 0 } },
            { text: "「お腹空いてない」と言ってコンビニおにぎりで粘る", score: { satori: 10, resilient: 0, angel: 0, tamer: 5 } },
            { text: "気づいたら奢らされそうになっている", score: { angel: 15, resilient: 0, satori: 0, tamer: 0 } }
        ]
    },
    {
        text: "目の前に、廃車寸前のボロボロな車が。査定依頼が来たら？",
        options: [
            { text: "「愛が詰まってますね」と100円つける", score: { tamer: 10, angel: 5, resilient: 5, satori: 5 } },
            { text: "真顔で「0円です。むしろ引取料が必要です」と通告", score: { resilient: 10, satori: 10, tamer: 5, angel: 0 } },
            { text: "ルーペで3時間見て、10円アップさせる", score: { resilient: 15, angel: 5, tamer: 0, satori: 0 } },
            { text: "とりあえず一緒に泣く", score: { angel: 15, resilient: 0, satori: 0, tamer: 0 } }
        ]
    }
];

const results = {
    resilient: {
        title: "社畜の星（レジリエンス・マスター）",
        desc: "あなたはどんな理不尽も跳ね返す、驚異の忍耐力の持ち主です。どんなに叩かれても翌朝には出社するその姿は、同僚から半分尊敬、半分心配されています。でも、たまにはお腹を出して寝る時間も作ってくださいね。"
    },
    tamer: {
        title: "猛獣使いディレクター",
        desc: "面倒な上司、厄介なクライアント。彼らを手のひらで転がすのがあなたの真の能力です。表向きは「はい、承知しました」と言いつつ、裏でしっかり自分のペースに持ち込んでいます。ある意味、職場で最強はこのタイプかもしれません。"
    },
    satori: {
        title: "虚無・サトリ世代の賢者",
        desc: "昇進？ボーナス？いえ、定時退社がすべてです。会社は人生の一部であって全てではない、とクールに割り切っています。その超然とした態度は、一部の熱血上司からは『何を考えてるかわからない』と恐れられている可能性も。"
    },
    angel: {
        title: "お疲れさまエンジェル",
        desc: "あなたは純粋すぎて、時にこの職場というジャングルには眩しすぎます。誰かの失敗を自分のせいだと思ってしまったりしていませんか？周囲の『心のケア』には最適ですが、あなた自身のケアをグーネちゃんに任せてください。"
    }
};

let currentQuestion = 0;
let userScores = { resilient: 0, tamer: 0, satori: 0, angel: 0 };

function startQuiz() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('question-text').innerText = q.text;
    document.getElementById('question-count').innerText = `Q ${currentQuestion + 1} / ${questions.length}`;

    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;

    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn fade-in';
        btn.style.animationDelay = `${index * 0.1}s`;
        btn.innerText = opt.text;
        btn.onclick = () => handleAnswer(opt.score);
        optionsDiv.appendChild(btn);
    });
}

function handleAnswer(score) {
    for (let type in score) {
        userScores[type] += score[type];
    }

    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');

    let maxScore = -1;
    let finalType = 'resilient';

    for (let type in userScores) {
        if (userScores[type] > maxScore) {
            maxScore = userScores[type];
            finalType = type;
        }
    }

    const result = results[finalType];
    document.getElementById('result-title').innerText = result.title;
    document.getElementById('result-desc').innerText = result.desc;
}

function submitLead() {
    const email = document.getElementById('email').value;
    if (!email || !email.includes('@')) {
        alert('正しいメールアドレスを入力してください。');
        return;
    }
    alert(`${email} 宛に壁紙と詳細レポートを送信しました！（デモ）`);
}
