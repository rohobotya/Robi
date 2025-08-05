<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyA7SJoUFcdtDSjGnukI3CvYWmRFNRj3ZPg",
    authDomain: "newone-93706.firebaseapp.com",
    projectId: "newone-93706",
    storageBucket: "newone-93706.firebasestorage.app",
    messagingSenderId: "625133825358",
    appId: "1:625133825358:web:1a353a6d5b6927e779021f",
    measurementId: "G-FG6CQ0Q4RL"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>
