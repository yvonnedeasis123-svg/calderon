const SHIFT = 3;

// Notification
function showMessage(text) {
    const message = document.getElementById("message");
    message.textContent = text;

    setTimeout(() => {
        message.textContent = "";
    }, 3000);
}

// ENCRYPT MESSAGE
function encryptMessage() {
    const original = document.getElementById("original").value;

    if (!original.trim()) {
        showMessage("Please enter your original message!");
        return;
    }

    let encrypted = "";

    for (let char of original) {
        let code = char.charCodeAt(0);

        if (code >= 65 && code <= 90) {
            encrypted += String.fromCharCode(
                ((code - 65 + SHIFT) % 26) + 65
            );
        }
        else if (code >= 97 && code <= 122) {
            encrypted += String.fromCharCode(
                ((code - 97 + SHIFT) % 26) + 97
            );
        }
        else {
            encrypted += char;
        }
    }

    document.getElementById("encrypted").value = encrypted;
    document.getElementById("decrypted").value = "";

    showMessage("Message encrypted successfully!");
}

// DECRYPT MESSAGE
function decryptMessage() {
    const encrypted = document.getElementById("encrypted").value;

    if (!encrypted.trim()) {
        showMessage("Please enter an encrypted message!");
        return;
    }

    let decrypted = "";

    for (let char of encrypted) {
        let code = char.charCodeAt(0);

        if (code >= 65 && code <= 90) {
            decrypted += String.fromCharCode(
                ((code - 65 - SHIFT + 26) % 26) + 65
            );
        }
        else if (code >= 97 && code <= 122) {
            decrypted += String.fromCharCode(
                ((code - 97 - SHIFT + 26) % 26) + 97
            );
        }
        else {
            decrypted += char;
        }
    }

    document.getElementById("decrypted").value = decrypted;

    showMessage("Message decrypted successfully!");
}

// CLEAR ALL
function eraseAll() {
    document.getElementById("original").value = "";
    document.getElementById("encrypted").value = "";
    document.getElementById("decrypted").value = "";

    showMessage("All fields cleared!");
}

// COPY TEXT
async function copyText(id) {
    const text = document.getElementById(id).value;

    if (!text) {
        showMessage("Nothing to copy!");
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        showMessage("Copied successfully!");
    }
    catch (error) {
        const field = document.getElementById(id);
        field.select();
        document.execCommand("copy");
        showMessage("Copied successfully!");
    }
}