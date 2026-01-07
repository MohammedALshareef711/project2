/**
 * تهيئة Firebase Firestore
 * -----------------------
 * هذا الملف يقوم بتهيئة الاتصال مع Firebase
 * ويوفر الدوال اللازمة للتعامل مع قاعدة البيانات
 * 
 * @author MiniMax Agent
 * @version 1.0
 */

// استيراد دوال Firebase من CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/**
 * إعدادات Firebase
 * ----------------
 * قم باستبدال هذه القيم بإعدادات مشروعك من Firebase Console
 * 
 * للحصول على الإعدادات:
 * 1. اذهب إلى Firebase Console
 * 2. اختر مشروعك
 * 3. اذهب إلى الإعدادات (رمز الترس)
 * 4. اختر "إعدادات المشروع"
 * 5. في قسم "تطبيقات الويب"، انسخ الإعدادات
 */
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",              // مفتاح API من Firebase
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",         // معرف المشروع
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"                  // معرف التطبيق
};

/**
 * تهيئة تطبيق Firebase
 * --------------------
 * نقوم بإنشاء مثيل من التطبيق ونمرر له الإعدادات
 */
const app = initializeApp(firebaseConfig);

/**
 * الحصول على مثيل Firestore
 * -------------------------
 * Firestore هي قاعدة البيانات NoSQL من Firebase
 */
const db = getFirestore(app);

/**
 * تصدير الدوال للاستخدام في ملفات أخرى
 * --------------------------------------
 * نستخدم ES6 modules للتصدير
 */
export { db, collection, addDoc, serverTimestamp };

/**
 * مثال على استخدام Firestore
 * --------------------------
 * 
 * // إضافة مستند جديد
 * const docRef = await addDoc(collection(db, "users"), {
 *     name: "الاسم",
 *     email: "email@example.com",
 *     createdAt: serverTimestamp()
 * });
 * 
 * // قراءة البيانات
 * const querySnapshot = await getDocs(collection(db, "users"));
 * querySnapshot.forEach((doc) => {
 *     console.log(doc.id, " => ", doc.data());
 * });
 */