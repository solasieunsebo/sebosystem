document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".quote-form");
  if (!form) return;

  const button = form.querySelector('button[type="submit"]');
  const errorBox = form.querySelector(".form-error");
  const buttonText = button.textContent;

  function setSending(sending) {
    button.disabled = sending;
    button.setAttribute("aria-busy", String(sending));
    button.textContent = sending ? "보내는 중..." : buttonText;
  }

  function showError() {
    setSending(false);
    errorBox.hidden = false;
    errorBox.scrollIntoView({ block: "center" });
  }

  // 필수 항목과 개인정보 동의는 HTML required 속성으로 브라우저가 먼저 확인한다
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (button.disabled) return; // 여러 번 눌러도 한 번만 보낸다

    errorBox.hidden = true;
    const formData = new FormData(form);
    setSending(true);

    try {
      // Formspree 전송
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
        showError();
      }
    } catch (err) {
      console.error(err);
      showError();
    }
  });

  // 전송 뒤 "뒤로 가기"로 돌아왔을 때 버튼을 다시 쓸 수 있게 한다
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) setSending(false);
  });
});
