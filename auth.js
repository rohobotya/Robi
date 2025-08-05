
const adminPhone = "0968623529";
const adminGmail = "yaikobrohobot@gmail.com";

function showMessage(msg) {
  document.getElementById("message").innerText = msg;
}

function register() {
  const phone = document.getElementById("regPhone").value;
  const password = document.getElementById("regPassword").value;
  const otp = Math.floor(1000 + Math.random() * 9000);

  db.ref("users/" + phone).set({
    password: password,
    approved: false,
    otp: otp
  }).then(() => {
    document.getElementById("otpSection").style.display = "block";
    showMessage("Registration submitted. Ask admin at " + adminPhone + " for your OTP.");
  });
}

function verifyOTP() {
  const phone = document.getElementById("regPhone").value;
  const enteredOtp = document.getElementById("otp").value;

  db.ref("users/" + phone + "/otp").get().then(snapshot => {
    if (snapshot.exists() && snapshot.val().toString() === enteredOtp) {
      showMessage("OTP verified. Waiting for admin approval.");
    } else {
      showMessage("Invalid OTP.");
    }
  });
}

function login() {
  const phone = document.getElementById("logPhone").value;
  const password = document.getElementById("logPassword").value;

  db.ref("users/" + phone).get().then(snapshot => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      if (data.password === password) {
        if (data.otp && data.approved === true) {
          window.location.href = "https://rohobotya.github.io/www.zowipromotion.com/";
        } else if (!data.otp) {
          showMessage("OTP not verified yet.");
        } else {
          showMessage("Waiting for admin approval.");
        }
      } else {
        showMessage("Invalid password.");
      }
    } else {
      showMessage("User not found.");
    }
  });
}
