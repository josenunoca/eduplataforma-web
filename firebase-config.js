<artifact id="firebase-config-final" type="application/code" language="javascript" title="firebase-config.js - PRONTO PARA DOWNLOAD"> // =============== CONFIGURAÇÃO FIREBASE =============== // Este arquivo centraliza toda a configuração do Firebase // NÃO USAR EXPORT - Isto é um script global
const firebaseConfig = {
apiKey: "AIzaSyAQf-kHESXzJjtYCfpWNVuh36DQOkStIJI",
authDomain: "pagina-relato-financeiro.firebaseapp.com",
databaseURL: "https://pagina-relato-financeiro-default-rtdb.europe-west1.firebasedatabase.app",
projectId: "pagina-relato-financeiro",
storageBucket: "pagina-relato-financeiro.firebasestorage.app",
messagingSenderId: "442675059778",
appId: "1:442675059778:web:22a6cab9539cc0d9c321db"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Referências dos serviços (globais)
const auth = firebase.auth();
const database = firebase.database();
const storage = firebase.storage();

console.log('✅ Firebase configurado com sucesso!');
</artifact>