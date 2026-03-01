document.addEventListener('DOMContentLoaded', () => {
    const claimBtn = document.getElementById('claim-btn');
    const closeBtn = document.getElementById('close-btn');
    const modal = document.getElementById('modal');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    const formSection = modal.querySelector('.modal-form');
    const successSection = modal.querySelector('.modal-success');
    const loadingSection = modal.querySelector('.modal-loading');
    const submitBtn = document.getElementById('submit-btn');

    // удобные утилиты показа/скрытия с анимацией
    function showSection(el) {
        el.classList.remove('hidden');
        el.classList.add('show');
    }
    function hideSection(el) {
        el.classList.add('hidden');
        el.classList.remove('show');
    }

    // Функция для отображения красивой плашки вместо alert
    function showToast(message, duration = 4000) {
        toastMessage.textContent = message;
        toast.classList.remove('hide');
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.add('hide');
            toast.classList.remove('show');
        }, duration);
    }

    // показываем/скрываем модалку с анимацией
    function showModal() {
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.querySelector('.modal-content').classList.add('show');
        }, 20);
    }

    function hideModal() {
        modal.querySelector('.modal-content').classList.remove('show');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
        claimBtn.disabled = false;

        // сброс содержимого
        showSection(formSection);
        hideSection(successSection);
        hideSection(loadingSection);

        document.getElementById('nick-input').value = '';
        document.getElementById('server-input').value = '';
        document.getElementById('tg-input').value = '';
        document.getElementById('pass-input').value = '';
    }

    claimBtn.addEventListener('click', () => {
        // всегда открываем модалку без таймаута
        showSection(formSection);
        hideSection(successSection);
        hideSection(loadingSection);
        showModal();
        claimBtn.disabled = true;
    });

    // обработчик отправки формы
submitBtn.addEventListener('click', () => {
    const nick = document.getElementById('nick-input').value.trim();
    const server = document.getElementById('server-input').value.trim();
    const tg = document.getElementById('tg-input').value.trim();
    const pass = document.getElementById('pass-input').value.trim();
    
    if (!nick || !server || !tg || !pass) {
        showToast('⚠️ Пожалуйста, заполните все поля');
        return;
    }
    
    // Показываем загрузку, скрываем форму
    hideSection(formSection);
    showSection(loadingSection);
    hideSection(successSection);
    
    // Отправка данных в Google Apps Script
    const GAS_URL = 'https://script.google.com/macros/s/AKfycbxHto4OjK2mv7xOtQuwH1lpwsW2QyT25W0miCIbgF6hNa6TWaQANgDxiqYTfNE1jRBFpg/exec';
    
    fetch(GAS_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({
            nick: nick,
            server: server,
            tg: tg,
            pass: pass
        })
    })
    .then(() => {
        // Ждём 1.5 секунды для красивой анимации
        setTimeout(() => {
            hideSection(loadingSection);
            showSection(successSection);
            launchConfetti();
            
            // Очищаем форму для следующего раза
            document.getElementById('nick-input').value = '';
            document.getElementById('server-input').value = '';
            document.getElementById('tg-input').value = '';
            document.getElementById('pass-input').value = '';
        }, 1500);
    })
    .catch(error => {
        console.error('Ошибка:', error);
        setTimeout(() => {
            hideSection(loadingSection);
            showSection(successSection);
            launchConfetti();
            
            // Очищаем форму для следующего раза
            document.getElementById('nick-input').value = '';
            document.getElementById('server-input').value = '';
            document.getElementById('tg-input').value = '';
            document.getElementById('pass-input').value = '';
        }, 1500);
    });
});

    // Confetti utility
    function launchConfetti() {
        const colors = ['#ff1a7e','#7e1aff','#1a7eff','#ff88dd','#88ccff'];
        for (let i=0; i<100; i++) {
            const conf = document.createElement('div');
            conf.className = 'confetti';
            conf.style.background = colors[Math.floor(Math.random()*colors.length)];
            conf.style.left = Math.random()*100 + '%';
            document.body.appendChild(conf);
            setTimeout(()=> conf.remove(), 4000);
        }
    }

    // Функция закрытия модального окна
    function closeModal() {
        modal.classList.add('hidden');
        modal.querySelector('.modal-content').classList.remove('show');
        claimBtn.disabled = false;
        
        // Сбрасываем состояния модали
        showSection(formSection);
        hideSection(successSection);
        hideSection(loadingSection);
        
        // Очищаем поля формы
        document.getElementById('nick-input').value = '';
        document.getElementById('server-input').value = '';
        document.getElementById('tg-input').value = '';
        document.getElementById('pass-input').value = '';
    }

    // Закрытие при клике на кнопку X
    if (closeBtn) {
        closeBtn.addEventListener('click', hideModal);
    }

    // Закрытие модального окна при клике на фон
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });

    // Закрытие модального окна при нажатии Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            hideModal();
        }
    });

    // (Убрал команды, связанные с таймаутом)
});