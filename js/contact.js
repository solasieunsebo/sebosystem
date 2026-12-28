document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".quote-form");
  if (!form) return;

  // 필수 항목과 개인정보 동의는 HTML required 속성으로 브라우저가 먼저 확인한다
  form.addEventListener("submit", async function (e) {
    // ✅ Formspree 전송
    e.preventDefault();
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        window.location.href = "thankyou.html";
      } else {
        alert("전송 중 오류가 발생했습니다.");
      }
    } catch (err) {
      console.error(err);
      alert("네트워크 오류가 발생했습니다.");
    }
  });
});
