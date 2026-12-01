import {db} from "../config/firebase.js"
import {randomBytes} from "node:crypto"

export async function createClipboard(req, res) {
    try {
        const text = req.body.text;
        let snapshot;
        let code;
        
        do {
            code = randomBytes(3).toString("hex").toUpperCase()
            snapshot = await db.collection("clipboard").doc(code).get();
        } while (snapshot.exists)

        const data = {
            text: text,
            createdAt: new Date(),
            expiresAt: new Date(Date.now() + 10 * 60000)
        }
        
        await db.collection("clipboard").doc(code).set(data)

        return res.json({success: true, code: code})
    } catch(e) {
        console.error(e)
        return res.status(500).json({message: "Internal server error"})
    }
}

export async function getClipboard(req, res) {
    try {
        const code = req.params.code;
        const snapshot = await db.collection("clipboard").doc(code).get();

        if (!snapshot.exists) {
            return res.status(404).json({success: false, message: "clipboard not found"})
        }

        const data = snapshot.data();

        if (data.expiresAt.toDate().getTime() < Date.now()) {
            await snapshot.ref.delete();
            return res.status(410).json({success: false, message: "clipboard code expired"})
        }

        return res.json({message: "success", text: data.text})
    } catch(e) {
        console.error(e)
        return res.status(500).json({message: "Internal server error"})
    }
}