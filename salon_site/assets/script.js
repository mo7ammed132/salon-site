// تعيين السنوات في الفوتر
document.getElementById('year')?.textContent = new Date().getFullYear();
document.getElementById('year2')?.textContent = new Date().getFullYear();
document.getElementById('year3')?.textContent = new Date().getFullYear();

// تعامل بسيط مع نموذج الحجز: يرسل عبر mailto أو يستخدم Formspree (تعليمات في README)
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const phone = data.get('phone');
    const service = data.get('service');
    const date = data.get('date') || 'غير محدد';
    const notes = data.get('notes');

    // رسالة للعرض بعد الإرسال
    const msg = `شكرًا ${name} — طلب حجز خدمة: ${service} في ${date}. سنعاود الاتصال قريبًا.`;
    document.getElementById('formMessage').textContent = msg;

    // هنا خيارات الإرسال الحقيقية:
    // 1) تحويل إلى بريد إلكتروني عبر mailto (غير موثوق لكل الأجهزة)
    // 2) إرسال إلى خدمة Formspree أو Zapier لتمريره إلى إيميل/واتساب
    // مثال: لإرسال إلى Formspree - قم بإنشاء action في Formspree ثم ضع عنوان الـ action هنا.

    // نموذج: إرسال عبر mailto (فتح تطبيق البريد المحلي)
    // const subject = encodeURIComponent('طلب حجز - ' + service);
    // const body = encodeURIComponent(`الاسم: ${name}\nالهاتف: ${phone}\nالخدمة: ${service}\nالتاريخ: ${date}\nملاحظات: ${notes}`);
    // window.location.href = `mailto:your@email.com?subject=${subject}&body=${body}`;

    // بديل: أرسل بيانات إلى Formspree باستخدام fetch (يحتاج تعديل URL)
    // fetch('https://formspree.io/f/yourFormId', { method:'POST', body: data })
    //   .then(r => { document.getElementById('formMessage').textContent = 'تم إرسال الطلب — شكرًا لك!'; })
    //   .catch(err => { document.getElementById('formMessage').textContent = 'حدث خطأ، حاول لاحقًا.'; });
  });
}
