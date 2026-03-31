// assets/js/script.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Калькулятор стоимости (switch, функция, проверка)
    const formatSelect = document.getElementById('formatSelect');
    const monthsInput = document.getElementById('monthsCount');
    const extraCheckbox = document.getElementById('extraOption');
    const calcBtn = document.getElementById('calcBtn');
    const calcResultDiv = document.getElementById('calcResult');

    function calculatePrice() {
        let format = formatSelect.value;
        let months = parseInt(monthsInput.value);
        if (isNaN(months) || months < 2 || months > 6) {
            calcResultDiv.textContent = 'Ошибка: количество модулей должно быть от 2 до 6.';
            calcResultDiv.style.color = 'red';
            return false;
        }
        let basePricePerMonth = 0;
        switch (format) {
            case 'standard':
                basePricePerMonth = 5000;
                break;
            case 'premium':
                basePricePerMonth = 8000;
                break;
            case 'vip':
                basePricePerMonth = 12000;
                break;
            default:
                basePricePerMonth = 5000;
        }
        let total = basePricePerMonth * months;
        if (extraCheckbox.checked) total += 7000;
        calcResultDiv.textContent = `Итоговая стоимость: ${total} ₽`;
        calcResultDiv.style.color = 'green';
        return true;
    }
    calcBtn.addEventListener('click', calculatePrice);

    // 2. Форма записи: проверка полей
    const form = document.getElementById('signupForm');
    const formMsg = document.getElementById('formMessage');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const consent = document.getElementById('consent').checked;

            if (name === '') {
                formMsg.textContent = 'Ошибка: введите имя.';
                formMsg.style.color = 'red';
                return;
            }
            if (!email.includes('@') || email === '') {
                formMsg.textContent = 'Ошибка: введите корректный email (содержащий @).';
                formMsg.style.color = 'red';
                return;
            }
            if (!consent) {
                formMsg.textContent = 'Необходимо согласие на обработку данных.';
                formMsg.style.color = 'red';
                return;
            }
            formMsg.textContent = '✅ Заявка успешно отправлена! Мы свяжемся с вами.';
            formMsg.style.color = 'green';
            form.reset();
        });
    }

    // 3. Работа с карточками: фильтрация + добавление в «Мой план обучения» (массив, createElement, innerHTML, for)
    const modulesContainer = document.getElementById('modulesContainer');
    const levelFilter = document.getElementById('levelFilter');
    const studyPlanList = document.getElementById('studyPlanList');
    const clearPlanBtn = document.getElementById('clearPlanBtn');

    let selectedModules = []; // массив строк модулей

    function renderStudyPlan() {
        if (!studyPlanList) return;
        studyPlanList.innerHTML = '';
        if (selectedModules.length === 0) {
            studyPlanList.innerHTML = '<li>Пока ничего не добавлено</li>';
            return;
        }
        for (let i = 0; i < selectedModules.length; i++) {
            const moduleName = selectedModules[i];
            const li = document.createElement('li');
            li.textContent = moduleName;
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Удалить';
            removeBtn.classList.add('remove-module');
            removeBtn.addEventListener('click', () => {
                selectedModules = selectedModules.filter(m => m !== moduleName);
                renderStudyPlan();
            });
            li.appendChild(removeBtn);
            studyPlanList.appendChild(li);
        }
    }

    function addModuleToPlan(moduleTitle) {
        if (!selectedModules.includes(moduleTitle)) {
            selectedModules.push(moduleTitle);
            renderStudyPlan();
        } else {
            alert('Этот модуль уже добавлен в план!');
        }
    }

    // фильтрация карточек
    function filterCards() {
        const level = levelFilter.value;
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            const cardLevel = card.getAttribute('data-level');
            if (level === 'all' || cardLevel === level) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    }
    if (levelFilter) levelFilter.addEventListener('change', filterCards);

    // Добавляем слушатели на кнопки карточек
    const allCardBtns = document.querySelectorAll('.card__btn');
    allCardBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const moduleName = btn.getAttribute('data-module') || btn.closest('.card')?.querySelector('.card__title')?.innerText;
            if (moduleName) addModuleToPlan(moduleName);
            else alert('Не удалось определить модуль');
        });
    });

    if (clearPlanBtn) {
        clearPlanBtn.addEventListener('click', () => {
            selectedModules = [];
            renderStudyPlan();
        });
    }

    // дополнительная функция: начальное состояние
    function init() {
        renderStudyPlan();
        // Убедимся что таблица и прочее есть
        if (calcResultDiv) calcResultDiv.textContent = 'Итоговая стоимость: —';
    }
    init();

    // Добавим якорную навигацию и скролл (работает изначально через href)
    // Также можно добавить лог в консоль о том, что все функции загружены.
    console.log('JavaScript: все функции активны (калькулятор, форма, карточки/фильтр/план)');
});