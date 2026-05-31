document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    
    // Елементи полів форми
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const phone = document.getElementById('phone');
    const birthdate = document.getElementById('birthdate');
    const agreement = document.getElementById('agreement');
    const successMessage = document.getElementById('successMessage');

    // РЕГУЛЯРНІ ВИРАЗИ ДЛЯ ПЕРЕВІРОК (Валідація форматів)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Пароль: мінімум 8 символів, хоча б одна цифра, хоча б одна велика літера
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    
    // Телефон: дозволяє українські формати типу +380XXXXXXXXX, 380XXXXXXXXX, або 0XXXXXXXXX (всього від 10 до 12 цифр)
    const phoneRegex = /^(\+?38)?0\d{9}$/;

    // Допоміжні функції для показу/скидання помилок у контейнерах
    const setInvalid = (element) => element.parentElement.classList.add('invalid');
    const setValid = (element) => element.parentElement.classList.remove('invalid');

    // Функція для перевірки віку (18+)
    const checkAge = (dateString) => {
        if (!dateString) return false;
        
        const birthDate = new Date(dateString);
        const today = new Date();
        
        // Розрахунок різниці в роках
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        // Якщо поточний місяць/день менший за місяць/день народження — повний рік ще не настав
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        return age >= 18;
    };

    // Обробка події відправки форми
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Скасовуємо оновлення сторінки браузером
        
        let isFormValid = true;

        // 1. Валідація імені (Обов'язкове поле)
        if (username.value.trim() === "") {
            setInvalid(username);
            isFormValid = false;
        } else {
            setValid(username);
        }

        // 2. Валідація Email (Формат)
        if (!emailRegex.test(email.value.trim())) {
            setInvalid(email);
            isFormValid = false;
        } else {
            setValid(email);
        }

        // 3. Валідація Паролю (Довжина + цифри + великі літери)
        if (!passwordRegex.test(password.value)) {
            setInvalid(password);
            isFormValid = false;
        } else {
            setValid(password);
        }

        // 4. Співпадіння паролів
        if (confirmPassword.value === "" || confirmPassword.value !== password.value) {
            setInvalid(confirmPassword);
            isFormValid = false;
        } else {
            setValid(confirmPassword);
        }

        // 5. Валідація Телефону
        if (!phoneRegex.test(phone.value.trim().replace(/\s+/g, ''))) {
            setInvalid(phone);
            isFormValid = false;
        } else {
            setValid(phone);
        }

        // 6. Перевірка віку (18+)
        if (!checkAge(birthdate.value)) {
            setInvalid(birthdate);
            isFormValid = false;
        } else {
            setValid(birthdate);
        }

        // 7. Перевірка згоди з умовами (Чекбокс)
        if (!agreement.checked) {
            setInvalid(agreement);
            isFormValid = false;
        } else {
            setValid(agreement);
        }

        // РЕЗУЛЬТАТ: Якщо все заповнено правильно
        if (isFormValid) {
            successMessage.style.display = 'block'; // Відображаємо плашку успіху
            form.reset(); // Повністю очищуємо форму
            
            // Автоматично приховуємо плашку успіху через 5 секунд
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        }
    });
});
