// ========================================
// AUTOKEY VIGENERE CIPHER
// ========================================


// Convert letters into numbers (A = 0, B = 1, ..., Z = 25)
function letterToNumber(letter) {
    return letter.toUpperCase().charCodeAt(0) - 65;
}


// Convert numbers back into letters
function numberToLetter(number) {
    return String.fromCharCode((number % 26) + 65);
}


// ========================================
// ENCRYPTION FUNCTION
// ========================================

function encrypt(plaintext, initialKey) {

    const key = initialKey.toUpperCase();

    // Validate initial key
    if (!/^[A-Z]+$/.test(key)) {
        throw new Error("Please enter a valid key containing English letters only.");
    }

    // Check plaintext
    if (!/[A-Za-z]/.test(plaintext)) {
        throw new Error("Please enter a message containing English letters.");
    }

    let keyStream = key;
    let result = "";
    let letterIndex = 0;

    // Extend the key using plaintext characters
    const plaintextLetters = plaintext.match(/[A-Za-z]/g) || [];

    while (keyStream.length < plaintextLetters.length) {
        keyStream += plaintextLetters[keyStream.length - key.length].toUpperCase();
    }

    // Encrypt each character
    for (let char of plaintext) {

        if (/[A-Za-z]/.test(char)) {

            const p = letterToNumber(char);
            const k = letterToNumber(keyStream[letterIndex]);

            // Encryption formula: C = (P + K) mod 26
            const c = (p + k) % 26;

            result += numberToLetter(c);

            letterIndex++;

        } else {

            // Preserve spaces, numbers and punctuation
            result += char;

        }
    }

    return result;
}


// ========================================
// DECRYPTION FUNCTION
// ========================================

function decrypt(ciphertext, initialKey) {

    const key = initialKey.toUpperCase();

    // Validate initial key
    if (!/^[A-Z]+$/.test(key)) {
        throw new Error("Please enter a valid key containing English letters only.");
    }

    // Check ciphertext
    if (!/[A-Za-z]/.test(ciphertext)) {
        throw new Error("Please enter ciphertext containing English letters.");
    }

    let keyStream = key;
    let result = "";
    let letterIndex = 0;

    // Decrypt each character
    for (let char of ciphertext) {

        if (/[A-Za-z]/.test(char)) {

            const c = letterToNumber(char);
            const k = letterToNumber(keyStream[letterIndex]);

            // Decryption formula: P = (C - K + 26) mod 26
            const p = (c - k + 26) % 26;

            const plainChar = numberToLetter(p);

            result += plainChar;

            // Extend keystream using recovered plaintext
            keyStream += plainChar;

            letterIndex++;

        } else {

            // Preserve spaces, numbers and punctuation
            result += char;

        }
    }

    return result;
}


// ========================================
// ENCRYPTION BUTTON
// ========================================

document.getElementById("encryptBtn").addEventListener("click", function () {

    const plaintext = document.getElementById("plainText").value;
    const key = document.getElementById("encryptKey").value.trim();

    try {

        const encryptedMessage = encrypt(plaintext, key);

        document.getElementById("cipherText").value = encryptedMessage;

    } catch (error) {

        alert(error.message);

    }

});


// ========================================
// DECRYPTION BUTTON
// ========================================

document.getElementById("decryptBtn").addEventListener("click", function () {

    const ciphertext = document.getElementById("encryptedInput").value;
    const key = document.getElementById("decryptKey").value.trim();

    try {

        const decryptedMessage = decrypt(ciphertext, key);

        document.getElementById("decryptedOutput").value = decryptedMessage;

    } catch (error) {

        alert(error.message);

    }

});
