
/* 純自動輪播 (按鈕本身不需任何 JS) */
const track = document.querySelector('.carousel-track');
if (track) {
    setInterval(() => {
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
            track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
            track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
        }
    }, 4000);
}

// 統一切換位置 (可傳數字設定指定頁，或傳方向 step)
function setSlide(target) {
    if (typeof target === 'number') {
        slideIndex = target;
    } else {
        slideIndex = (slideIndex + target + bannerData.length) % bannerData.length;
    }
    updateSlide();
    startAutoSlide(); // 自動重設計時器
}

// 供 HTML 呼叫的上一張/下一張
const changeSlide = step => setSlide(step);
const goToSlide = index => setSlide(index);

// 自動輪播控制
function startAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => setSlide(1), 5000);
}

// ==========================================
// 2. 頁面互動功能（選單、無障礙、表單）
// ==========================================

// 手機版漢堡選單切換
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// 無障礙字型切換
function changeFontSize(size, btnElement) {
    const body = document.body;
    body.classList.remove('font-small', 'font-medium', 'font-large');
    body.classList.add(`font-${size}`);

    const buttons = document.querySelectorAll('.accessibility-bar .font-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');
    }
}

// 健康管理清單狀態保存
function saveHealthStates() {
    const h1 = document.getElementById('heal1')?.checked;
    const h2 = document.getElementById('heal2')?.checked;
    const h3 = document.getElementById('heal3')?.checked;
    localStorage.setItem('health_states', JSON.stringify({ h1, h2, h3 }));
}

// 儲存樂活日記
function saveDiary() {
    const diaryContent = document.getElementById('diary-box').value;
    if (diaryContent.trim() === '') {
        alert('請先寫下今天的開心小事喔！');
        return;
    }
    localStorage.setItem('user_diary', diaryContent);
    alert('🎉 日記已成功儲存！隨時可以再來分享 your 心情。');
}

// 活動報名表單處理
function handleRegistration(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const eventName = document.getElementById('reg-event').value;
    
    alert(`感謝 ${name} 的報名！我們已收到您對「${eventName}」的預約，專人將於 3 個工作天內聯繫您。`);
    e.target.reset();
}   const win = document.getElementById('w');
        const input = document.getElementById('i');
        const msgBox = document.getElementById('m');

        const ans = [
            "💡 營業時間：週一至週五 09:00 - 18:00。", 
            "🚀 我們提供專業的網頁設計與系統開發服務。", 
            "📞 歡迎直接撥打 02-1234-5678 與我們聯絡！"
        ];

        // 修改點：切換 Class 名稱即可觸發 CSS 動畫
        function aWindow() {
            win.classList.toggle('active');
        }

        function send() {
            const txt = input.value.trim();
            if (!txt) return; 

            input.value = ''; 
            msgBox.innerHTML += `<div class="u">${txt}</div>`; 
            msgBox.scrollTop = msgBox.scrollHeight; 

            setTimeout(() => { 
                const reply = ans[Math.floor(Math.random() * ans.length)];
                msgBox.innerHTML += `<div class="b">${reply}</div>`; 
                msgBox.scrollTop = msgBox.scrollHeight; 
            }, 200);
        }