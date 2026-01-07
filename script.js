/**
 * ملف JavaScript للتحقق من صحة البيانات والتعامل مع Firebase
 * يقوم بالتحقق من البيانات وإرسالها لـ Firestore
 */

// استيراد دوال Firebase من ملف الإعدادات
import { db, collection, addDoc, serverTimestamp } from './firebase-config.js';

// الحصول على عناصر النموذج
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const statusMessage = document.getElementById('statusMessage');
const submitBtn = document.getElementById('submitBtn');

/**
 * دالة التحقق من صحة الاسم
 * @returns {boolean} صحة البيانات
 */
function validateName() {
    const name = nameInput.value.trim();
    
    // التحقق من أن الاسم ليس فارغاً
    if (name === '') {
        showError(nameInput, nameError, 'الرجاء إدخال الاسم');
        return false;
    }
    
    // التحقق من أن الاسم أقل من حرفين
    if (name.length < 2) {
        showError(nameInput, nameError, 'يجب أن يكون الاسم حرفين على الأقل');
        return false;
    }
    
    // التحقق من أن الاسم أكثر من 100 حرف
    if (name.length > 100) {
        showError(nameInput, nameError, 'يجب أن لا يتجاوز الاسم 100 حرف');
        return false;
    }
    
    // التحقق من أن الاسم يحتوي فقط على أحرف عربية وإنجليزية ومسافات
    const nameRegex = /^[\u0600-\u06FFa-zA-Z\s]+$/;
    if (!nameRegex.test(name)) {
        showError(nameInput, nameError, 'الاسم يجب أن يحتوي فقط على أحرف ومسافات');
        return false;
    }
    
    showSuccess(nameInput, nameError);
    return true;
}

/**
 * دالة التحقق من صحة البريد الإلكتروني
 * @returns {boolean} صحة البيانات
 */
function validateEmail() {
    const email = emailInput.value.trim();
    
    // التحقق من أن البريد الإلكتروني ليس فارغاً
    if (email === '') {
        showError(emailInput, emailError, 'الرجاء إدخال البريد الإلكتروني');
        return false;
    }
    
    // التحقق من صحة صيغة البريد الإلكتروني
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError(emailInput, emailError, 'الرجاء إدخال بريد إلكتروني صحيح');
        return false;
    }
    
    showSuccess(emailInput, emailError);
    return true;
}

/**
 * دالة لإظهار خطأ في الحقل
 * @param {HTMLElement} input - عنصر الإدخال
 * @param {HTMLElement} errorElement - عنصر رسالة الخطأ
 * @param {string} message - نص رسالة الخطأ
 */
function showError(input, errorElement, message) {
    input.classList.add('error');
    input.classList.remove('success');
    errorElement.textContent = message;
}

/**
 * دالة لإظهار نجاح التحقق
 * @param {HTMLElement} input - عنصر الإدخال
 * @param {HTMLElement} errorElement - عنصر رسالة الخطأ
 */
function showSuccess(input, errorElement) {
    input.classList.add('success');
    input.classList.remove('error');
    errorElement.textContent = '';
}

/**
 * دالة لإظهار رسالة الحالة
 * @param {string} message - نص الرسالة
 * @param {string} type - نوع الرسالة (success/error)
 */
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = 'status-message ' + type;
    statusMessage.style.display = 'block';
}

/**
 * دالة لإرسال البيانات لـ Firebase Firestore
 * @param {string} name - اسم المستخدم
 * @param {string} email - البريد الإلكتروني
 * @returns {Promise<{success: boolean, id?: string, error?: string}>}
 */
async function saveToFirestore(name, email) {
    try {
        // إضافة مستند جديد لمجموعة users
        const docRef = await addDoc(collection(db, "users"), {
            name: name,
            email: email,
            createdAt: serverTimestamp()
        });
        
        // إرجاع معرف المستند الذي تم إنشاؤه
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("خطأ في Firestore:", error);
        return { success: false, error: error.message };
    }
}

// التحقق عند فقدان التركيز من الحقول
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);

// التحقق أثناء الكتابة (لإزالة رسالة الخطأ تلقائياً)
nameInput.addEventListener('input', function() {
    if (nameInput.classList.contains('error')) {
        validateName();
    }
});

emailInput.addEventListener('input', function() {
    if (emailInput.classList.contains('error')) {
        validateEmail();
    }
});

// التحقق عند تقديم النموذج
form.addEventListener('submit', async function(event) {
    event.preventDefault();
    
    // التحقق من صحة جميع الحقول
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    
    // إذا كانت هناك أخطاء، إيقاف الإرسال
    if (!isNameValid || !isEmailValid) {
        form.style.animation = 'shake 0.5s';
        setTimeout(() => {
            form.style.animation = '';
        }, 500);
        return;
    }
    
    // تعطيل الزر أثناء الإرسال
    submitBtn.disabled = true;
    submitBtn.textContent = 'جاري التسجيل...';
    showStatus('', '');
    
    // الحصول على البيانات
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    
    // إرسال البيانات لـ Firebase
    const result = await saveToFirestore(name, email);
    
    if (result.success) {
        // نجاح التسجيل
        showStatus('تم التسجيل بنجاح! مرحباً بك، ' + name, 'success');
        form.reset();
        nameInput.classList.remove('success');
        emailInput.classList.remove('success');
    } else {
        // خطأ في التسجيل
        let errorMessage = 'حدث خطأ أثناء التسجيل';
        
        if (result.error.includes('permission-denied')) {
            errorMessage = 'ليس لديك صلاحية للتسجيل. تأكد من إعدادات Firebase.';
        } else if (result.error.includes('already-in-use')) {
            errorMessage = 'البريد الإلكتروني مستخدم بالفعل';
        }
        
        showStatus(errorMessage, 'error');
    }
    
    // إعادة تفعيل الزر
    submitBtn.disabled = false;
    submitBtn.textContent = 'تسجيل';
});

// إضافة تأثير الاهتزاز باستخدام CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);