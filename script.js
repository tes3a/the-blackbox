const chapters = [
    {
        type: "input",
        title: "الشابتر الأول: وهنا كانت البداية.. الـ سكتش بوك الحي 🚌",
        hint: "وطبعاً الأتوبيس ده شهد على حاجات كتير! قوليلي: إيه أكتر حرف كان مميز جداً ومكتوب في مكان واضح أوي على وشي يومها؟",
        answers: ["h", "H", "حرف الـ h", "حرف h"],
        audio: "chapter1.mp3",
        rewardText: "الحرف ده اتمسح من على أورتي تاني يوم.. بس اتكتب في قلبي من ساعتها. 🤍",
        media: ["alex.jpg", "todo.jpg"]
    },
    {
        type: "subway", // سؤال أولاً ثم اللعبة
        title: "الشابتر الثاني: الهروب في قطارات سابواي 🚇",
        hint: "يوم امتحانات ضغط وصداع.. راشد هرب من الخناقة بـ لعبة إيه بالظبط عشان يهدي أعصابه؟",
        answers: ["سابواي", "لعب سابواي", "subway", "لعبت سابواي"],
        audio: "chapter2.mp3",
        rewardText: "أنا ممكن أهرب من خناقة بـ Subway.. بس مقدرش أهرب منك ومن تفاصيلنا. 😭😂",
        media: ["subway_meme.jpg"]
    },
    {
        type: "choice-mic", // دمج سؤال الاستجواب (نعم/لا) مع المايك والمزيكا في ليفل واحد
        title: "الشابتر الثالث: الموزع العالمي الصاعد 🎹",
        hint: "قبل ما نفتح تشفير أول ريمكس.. جاوبي بصراحة في محضر الاستجواب: لو رجع بيكي الزمن، كنتي هتقفلي الشات في وشي ومندخلش خاص؟",
        audio: "chapter3.mp3",
        rewardText: "البصمة الصوتية طابقت التشفير! الريمكس ده كان أحلى تراك عملته عشان بسببه دخلت قلبك. 😉🔥",
        media: ["chat_cover.jpg"],
        isRemixChapter: true
    },
    {
        type: "darts", // سؤال أولاً ثم لعبة التنشين
        title: "الشابتر Fourth: محترف البولينج المحوّل 🎳",
        hint: "فاكرة يوم الملاهي والبولينج؟ مين البنت اللي لما لعبت معاها في التيم فجأة الحظ ابتسم لي ونكدت عليكي؟ 😂",
        answers: ["جادا", "jada", "Gada", "غادة"],
        audio: "chapter4.mp3",
        rewardText: "لما جيت أنشن على قلبي، عرفت أختار صح ونشنت عليكي إنتي بالذات يا فوزي! 😉",
        media: ["bowling.jpg"]
    },
    {
        type: "input",
        title: "الشابتر الخامس: ليلة العمر ✨",
        hint: "أكتر يوم بحبه في حياتي (يوم البارتي). قوليلي: إيه أكتر حاجة عملناها كتير جداً سوا في اليوم ده ووثقنا بيها الليلة؟",
        answers: ["اتصورنا", "الصور", "تصوير", "صورنا"],
        audio: "chapter5.mp3",
        rewardText: "الصور دي مش مجرد لقطات في موبايل.. دي الحتة اللي أنا عايز أعيش فيها بقية حياتي معاكي.. 🤍",
        media: ["party1.jpg", "party2.jpg", "party3.jpg"],
        isSlideshow: true
    }
];

let currentChapterIndex = 0;
let slideshowInterval;
let subwayAnimationId;
let dartsInterval;
const audioPlayer = document.getElementById('audio-player');
const successSound = document.getElementById('success-sound');

// تأثير آلة كاتبة في الإنترو
const introText = "مرحباً بكِ أيتها المحققة حلا.. هناك قصة بدأت منذ سنوات، واليوم اختفت تفاصيلها في ظروف غامضة. الصندوق الأسود لا يفتح إلا لمن عاش التفاصيل بنفسه.. جهزي نفسك للتحقيق تفاعلياً!";
let introIdx = 0;
function typeWriter() {
    if (introIdx < introText.length) {
        document.getElementById('intro-text-typewriter').innerHTML += introText.charAt(introIdx);
        introIdx++;
        setTimeout(typeWriter, 40);
    }
}
window.onload = () => {
    typeWriter();
    buildAdminDashboard();
};

document.getElementById('start-btn').addEventListener('click', () => {
    playAudio('intro.mp3');
    document.getElementById('intro-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
    loadChapter();
});

function loadChapter() {
    clearInterval(slideshowInterval); 
    clearInterval(dartsInterval);
    cancelAnimationFrame(subwayAnimationId);
    resetAllMechanics();
    
    const ch = chapters[currentChapterIndex];
    document.getElementById('chapter-title').innerText = ch.title;
    document.getElementById('chapter-hint').innerText = ch.hint;
    document.getElementById('answer-input').value = "";

    // التحكم في ظهور العناصر بناءً على اللوجيك الجديد للشابتر
    if (ch.type === "choice-mic") {
        document.getElementById('choice-section').classList.remove('hidden');
        document.getElementById('choice-label').innerText = ch.hint;
    } else {
        // أي شابتر تاني (بما فيهم 2 و 4) يعرض بوكس الإجابة النصية أولاً!
        document.getElementById('input-section').classList.remove('hidden');
    }

    const progressPercent = (currentChapterIndex / chapters.length) * 100;
    document.getElementById('progress-bar').style.width = `${progressPercent}%`;
    playAudio(ch.audio);
}

function resetAllMechanics() {
    document.getElementById('input-section').classList.add('hidden');
    document.getElementById('choice-section').classList.add('hidden');
    document.getElementById('subway-game-section').classList.add('hidden');
    document.getElementById('audio-mic-section').classList.add('hidden');
    document.getElementById('darts-game-section').classList.add('hidden');
    document.getElementById('reward-section').classList.add('hidden');
}

function playAudio(src) {
    audioPlayer.src = src;
    audioPlayer.play().catch(e => console.log("Audio gesture delay"));
}

document.getElementById('submit-btn').addEventListener('click', handleTextSubmit);
document.getElementById('answer-input').addEventListener('keypress', (e) => { if (e.key === 'Enter') handleTextSubmit(); });

function handleTextSubmit() {
    const userInput = document.getElementById('answer-input').value.trim();
    const ch = chapters[currentChapterIndex];
    
    if (ch.answers && ch.answers.includes(userInput)) {
        // لو الإجابة صح، بنشوف هل الشابتر معاه ميني جيم تفتح بعدها ولا نعدي علطول؟
        if (ch.type === "subway") {
            document.getElementById('input-section').classList.add('hidden');
            document.getElementById('subway-game-section').classList.remove('hidden');
            initSubwayGame();
        } else if (ch.type === "darts") {
            document.getElementById('input-section').classList.add('hidden');
            document.getElementById('darts-game-section').classList.remove('hidden');
            initDartsGame();
        } else {
            passChapter(); // الشباتر العادية (شابتر 1 و 5) تفتح الجائزة فوراً
        }
    } else {
        alert("الأقوال غير متطابقة! ركزي يا محققة حلا.. 🕵️‍♀️❌");
    }
}

// لوجيك الاختيارات (نعم/لا) المدمج لشابتر 3
function makeChoice(answer) {
    document.getElementById('choice-section').classList.add('hidden');
    // بعد الإجابة يفتح سيكشن المايك والتحليل الترددي فوراً في نفس الشابتر
    document.getElementById('audio-mic-section').classList.remove('hidden');
    initAudioMic();
}

function initAudioMic() {
    const micBtn = document.getElementById('mic-btn');
    const eq = document.getElementById('eq-container');
    const status = document.getElementById('mic-status');
    
    micBtn.onclick = () => {
        micBtn.innerText = "جاري الاستماع والتحليل الترددي... 🎧";
        eq.classList.remove('hidden');
        status.innerText = "السيستم يطابق البصمة الصوتية مع نبرة الريمكس...";
        
        setTimeout(() => {
            eq.classList.add('hidden');
            micBtn.innerText = "🎤 ابدأ التحليل الصوتي";
            status.innerText = "تمت المطابقة بنجاح!";
            passChapter(); // يظهر الجائزة (الصورة وتراك الريمكس) مرة واحدة وبدون تكرار
        }, 2500);
    };
}

function initSubwayGame() {
    const canvas = document.getElementById('subwayCanvas');
    const ctx = canvas.getContext('2d');
    let score = 0;
    let playerY = 110, isJumping = false, jumpCount = 0;
    let obstacleX = 400;
    document.getElementById('subway-score').innerText = `النقاط: ${score} / 5`;

    function doJump() { if(!isJumping) { isJumping = true; jumpCount = 12; } }
    window.addEventListener('keydown', (e) => { if(e.key === ' ' || e.key === 'Spacebar') doJump(); });
    canvas.onclick = doJump;

    function update() {
        ctx.clearRect(0,0,400,150);
        ctx.strokeStyle = '#3d4349'; ctx.beginPath(); ctx.moveTo(0,130); ctx.lineTo(400,130); ctx.stroke();
        
        if(isJumping) { playerY -= jumpCount; jumpCount -= 1; if(playerY >= 110) { playerY = 110; isJumping = false; } }
        ctx.fillStyle = '#66fcf1'; ctx.fillRect(30, playerY, 20, 20);
        
        obstacleX -= 5; if(obstacleX < -15) { obstacleX = 400; score++; document.getElementById('subway-score').innerText = `النقاط: ${score} / 5`; }
        ctx.fillStyle = '#bc3b3b'; ctx.fillRect(obstacleX, 110, 15, 20);
        
        if(obstacleX > 20 && obstacleX < 50 && playerY > 90) { score = 0; obstacleX = 400; document.getElementById('subway-score').innerText = `النقاط: ${score} / 5`; }
        
        if(score >= 5) {
            cancelAnimationFrame(subwayAnimationId);
            passChapter();
        } else {
            subwayAnimationId = requestAnimationFrame(update);
        }
    }
    update();
}

function initDartsGame() {
    const pointer = document.getElementById('darts-pointer');
    let pos = 0, dir = 1;
    clearInterval(dartsInterval);
    
    dartsInterval = setInterval(() => {
        pos += dir * 2;
        if(pos > 95 || pos < 0) dir *= -1;
        pointer.style.left = pos + '%';
    }, 15);

    document.getElementById('darts-shoot-btn').onclick = () => {
        clearInterval(dartsInterval);
        if(pos >= 42 && pos <= 55) {
            passChapter();
        } else {
            alert("الرمية جات برة تماماً! ركزي ونشّني في الأخضر! 🎯");
            initDartsGame();
        }
    };
}

function passChapter() {
    successSound.play();
    resetAllMechanics();
    
    const ch = chapters[currentChapterIndex];
    const rewardSection = document.getElementById('reward-section');
    document.getElementById('reward-text').innerText = ch.rewardText;
    
    const mediaDiv = document.getElementById('reward-media');
    mediaDiv.innerHTML = "";
    
    if (ch.media && ch.media.length > 0) {
        if (ch.isSlideshow) {
            ch.media.forEach((imgSrc, index) => {
                const img = document.createElement('img');
                img.src = imgSrc; img.classList.add('slide-image');
                if (index === 0) img.classList.add('active');
                mediaDiv.appendChild(img);
            });
            let currentSlide = 0;
            const slides = mediaDiv.querySelectorAll('.slide-image');
            slideshowInterval = setInterval(() => {
                slides[currentSlide].classList.remove('active');
                currentSlide = (currentSlide + 1) % slides.length;
                slides[currentSlide].classList.add('active');
            }, 2500);
        } else {
            ch.media.forEach(imgSrc => {
                const img = document.createElement('img');
                img.src = imgSrc; img.classList.add('slide-image', 'active');
                mediaDiv.appendChild(img);
            });
        }
    }

    if(ch.isRemixChapter) {
        setTimeout(() => { playAudio('remix.mp3'); }, 1500);
    }
    
    rewardSection.classList.remove('hidden');
}

document.getElementById('next-btn').addEventListener('click', () => {
    currentChapterIndex++;
    if (currentChapterIndex < chapters.length) {
        loadChapter();
    } else {
        goToFinalScreen();
    }
});

function goToFinalScreen() {
    document.getElementById('intro-screen').classList.remove('active');
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('final-screen').classList.add('active');
    document.getElementById('progress-bar').style.width = `100%`;
    playAudio('final.mp3');
}

document.getElementById('album-btn').addEventListener('click', () => {
    const albumDiv = document.getElementById('full-album');
    albumDiv.classList.toggle('hidden');
    if(!albumDiv.classList.contains('hidden')) {
        albumDiv.scrollIntoView({ behavior: 'smooth' });
    }
});

/* ========================================================
   ⚙️ لوحة تحكم الماستر السرية المحدثة (Alt + Q) الباسورد: 1515
   ======================================================== */

window.addEventListener('keydown', (e) => {
    // كشف اختصار Alt + Q
    if (e.altKey && (e.key === 'q' || e.key === 'Q' || e.key === 'ض')) {
        e.preventDefault();
        const password = prompt("غرفة تحكم المنتج راشد (ادخل رمز فك التشفير):");
        if (password === "1515") {
            toggleAdminPanel();
        } else if (password !== null) {
            alert("⚠️ الرمز غير صحيح! تم إلغاء الوصول.");
        }
    }
});

function toggleAdminPanel() {
    const adminPanel = document.getElementById('admin-dashboard');
    adminPanel.classList.toggle('hidden');
}

function buildAdminDashboard() {
    const buttonsContainer = document.getElementById('admin-level-buttons');
    const configContainer = document.getElementById('admin-chapters-config');
    
    buttonsContainer.innerHTML = "";
    configContainer.innerHTML = "";

    chapters.forEach((ch, idx) => {
        // 1. أزرار الانتقال الفوري لكل الشباتر
        const btn = document.createElement('button');
        btn.className = "btn";
        btn.innerText = `شابتر ${idx + 1}`;
        btn.onclick = () => {
            currentChapterIndex = idx;
            document.getElementById('intro-screen').classList.remove('active');
            document.getElementById('final-screen').classList.remove('active');
            document.getElementById('game-screen').classList.add('active');
            loadChapter();
            toggleAdminPanel();
        };
        buttonsContainer.appendChild(btn);

        // 2. بناء حقول التعديل الشاملة (عناوين + وصف + إجابات) لكل شابتر
        const block = document.createElement('div');
        block.className = "admin-chapter-block";
        
        let answersField = ch.answers ? `
            <div class="admin-row">
                <label>الإجابات المتاحة (افصلي بفاصلة):</label>
                <input type="text" id="admin-input-ans-${idx}" value="${ch.answers.join(', ')}">
            </div>
        ` : `<p style="font-size:10px; color:#52b788; margin-top:5px;">شابتر استجواب تفاعلي (يفتح تلقائياً بالخيارات والمايك)</p>`;

        block.innerHTML = `
            <h4>🔒 إعدادات الشابتر ${idx + 1}</h4>
            <div class="admin-row">
                <label>عنوان الشابتر:</label>
                <input type="text" id="admin-input-title-${idx}" value="${ch.title}">
            </div>
            <div class="admin-row">
                <label>سؤال / وصف الشابتر (Hint):</label>
                <textarea id="admin-input-hint-${idx}">${ch.hint}</textarea>
            </div>
            ${answersField}
        `;
        configContainer.appendChild(block);
    });

    // زر شاشة النهاية في الانتقال السريع
    const finalBtn = document.createElement('button');
    finalBtn.className = "btn btn-gold";
    finalBtn.innerText = "الاعتراف الأخير 🤍";
    finalBtn.onclick = () => { goToFinalScreen(); toggleAdminPanel(); };
    buttonsContainer.appendChild(finalBtn);
}

function saveAdminChanges() {
    chapters.forEach((ch, idx) => {
        const titleInput = document.getElementById(`admin-input-title-${idx}`);
        const hintInput = document.getElementById(`admin-input-hint-${idx}`);
        const ansInput = document.getElementById(`admin-input-ans-${idx}`);

        if (titleInput) ch.title = titleInput.value.trim();
        if (hintInput) ch.hint = hintInput.value.trim();
        if (ansInput) {
            ch.answers = ansInput.value.split(',').map(a => a.trim()).filter(a => a !== "");
        }
    });
    alert("تم حفظ العناوين، الأسئلة، والإجابات الجديدة بنجاح! 💾");
    buildAdminDashboard(); 
    loadChapter(); // إعادة تحميل المرحلة الحالية لتحديث البيانات فوراً على الشاشة
}