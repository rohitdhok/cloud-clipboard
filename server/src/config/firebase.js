import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import serviceAccount from "../../credentials/serviceAccountKey.json" with {type: "json"};

const admin = initializeApp({
    credential: cert(serviceAccount)
});

const db = getFirestore()

export {db}