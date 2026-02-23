document.addEventListener("DOMContentLoaded", function () {
  new VenoBox({
    selector: ".venobox",
    infinigall: true,
    spinner: "swing",
    titleattr: "data-title",
    numeration: true,
    titlePosition: "bottom",
    titleStyle: "bar",
  });

  fetch(
    "https://script.google.com/macros/s/AKfycbxtKsdAxf_mftdtFY39SJFQcaja5bDzABdD24EyIKF_3E0T2I96VxBZnkhtuVGW1Rs6/exec"
  )
    .then((response) => {
      if (!response.ok) {
        return "網路問題";
      } else {
        return response.text();
      }
    })
    .then((data) => {
      document.getElementById("viewers").innerHTML = data;
    })
    .catch((error) => {
      document.getElementById("viewers").innerHTML = error;
    });
  turnstile.ready(function () {
    turnstile.render("#widget", {
      sitekey: "0x4AAAAAAAVxZ6sU86ZFgTet",
      callback: function (token) {
        document
          .getElementById("myForm")
          .addEventListener("submit", function (event) {
            event.preventDefault(); // 防止表單直接提交
            const name = document.getElementById("name").value;
            const phone = document.getElementById("phoneNumber").value;
            const fax = document.getElementById("faxNumber").value;
            const email = document.getElementById("email").value;
            const message = document.getElementById("message").value;
            const nameInput = name ? name.trim() : "";
            const phoneInput = phone ? phone.trim() : "";
            const faxInput = fax ? fax.trim() : "";
            const emailInput = email ? email.trim() : "";
            const messageInput = message ? message.trim() : "";
            if (
              nameInput == "" ||
              emailInput == "" ||
              phoneInput == "" ||
              messageInput == "" ||
              !/^\d+$/.test(phoneInput) === true ||
              (faxInput !== "" && !/^\d+$/.test(faxInput) === true)
            ) {
              alert("資料有空缺");
            } else {
              fetch("https://api.ipify.org?format=json")
                .then((response) => response.json())
                .then((data) => {
                  const ip = data.ip;
                  const formData = new FormData(myForm);
                  formData.append("ip", ip);
                  const url =
                    "https://script.google.com/macros/s/AKfycbxtKsdAxf_mftdtFY39SJFQcaja5bDzABdD24EyIKF_3E0T2I96VxBZnkhtuVGW1Rs6/exec";
                  document.getElementById("b").disabled = true;
                  document.getElementById("spinner").classList.remove("d-none");
                  document.getElementById("t").innerHTML = "發送中";
                  const inputs = document.querySelectorAll("input");
                  const textareas = document.querySelectorAll("textarea");
                  textareas.forEach(function (textarea) {
                    textarea.disabled = true;
                  });
                  inputs.forEach(function (input) {
                    input.disabled = true;
                  });
                  fetch(url, {
                    method: "POST",
                    body: formData,
                  })
                    .then((response) => {
                      if (response.ok) {
                        return response.text();
                      } else {
                        if (!alert("發生錯誤，無法傳送")) {
                          window.location.reload();
                        }
                      }
                    })
                    .then((data) => {
                      if (!alert(data)) {
                        window.location.reload();
                      }
                    })
                    .catch((error) => {
                      if (!alert("發生問題：" + error)) {
                        window.location.reload();
                      }
                    });
                })
                .catch((error) => {
                  alert("獲取用戶端 IP 地址時出現錯誤:", error);
                });
            }
          });
      },
    });
  });
});
