import { initializeApp, cert, getApp, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";

let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
} else {
    serviceAccount = JSON.parse(
        readFileSync(
            new URL("../../credentials/serviceAccountKey.json", import.meta.url),
            "utf8"
        )
    );
}

const admin = getApps().length
    ? getApp()
    : initializeApp({
        credential: cert(serviceAccount)
    });

const db = getFirestore(admin);

export { db };