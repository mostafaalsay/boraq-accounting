(() => {
  const show = (kind, message, detail) => {
    const app = document.getElementById("app");
    if (!app) return;
    app.innerHTML = '<section style="margin:12px;padding:16px;border:1px solid #b3261e;border-radius:12px;background:#fff;color:#222;direction:rtl;font:15px/1.7 Tahoma,Arial,sans-serif"><h3 style="color:#b3261e;margin:0 0 8px">تعذر تشغيل حسابات براق</h3><p>نوع الخطأ: ' +
      String(kind).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])) +
      '</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px">' +
      String(message || 'خطأ غير معروف').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])) +
      (detail ? '\n' + String(detail).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])) : '') +
      '</pre><p>صوّر الرسالة دي وابعتها للدعم الفني. بياناتك المحلية لم يتم حذفها.</p></section>';
  };
  window.addEventListener("error", e => {
    if (e.target && e.target !== window) show("تحميل ملف", e.target.src || e.target.href || e.message);
    else show("JavaScript", e.message, (e.filename || "") + (e.lineno ? ":" + e.lineno : ""));
  }, true);
  window.addEventListener("unhandledrejection", e => {
    const r = e.reason;
    show("Promise", r && r.message ? r.message : String(r));
  });
})();
