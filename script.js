
// Convert letters into numbers (A=0, B=1, ..., Z=25)
function letterToNumber(letter) {
    return letter.toUpperCase().charCodeAt(0) - 65;
}

// Convert numbers back into letters
function numberToLetter(number) {
    return String.fromCharCode((number % 26) + 65);
}

// Encryption
function encrypt(plaintext, initialKey) {

    const cleanKey = initialKey.toUpperCase();

    if (!/^[A-Z]+$/.test(cleanKey)) {
        throw new Error("Key must contain English letters only.");
    }

    // Extract letters while preserving punctuation and spaces
    const letters = plaintext.match(/[A-Za-z]/g) || [];

    if (letters.length === 0) {
        throw new Error("Enter at least one English letter.");
    }

    let keyStream = cleanKey;
    let letterIndex = 0;
    let result = "";

    // Extend key using plaintext
    while (keyStream.length < letters.length) {
        keyStream += letters[keyStream.length - cleanKey.length];
    }

    for (let char of plaintext) {

        if (/[A-Za-z]/.test(char)) {

            const p = letterToNumber(char);
            const k = letterToNumber(keyStream[letterIndex]);

            const c = (p + k) % 26;

            result += numberToLetter(c);

            letterIndex++;

        } else {
            result += char;
        }
    }

    return result;
}


// Decryption
function decrypt(ciphertext, initialKey) {

    const cleanKey = initialKey.toUpperCase();

    if (!/^[A-Z]+$/.test(cleanKey)) {
        throw new Error("Key must contain English letters only.");
    }

    const letters = ciphertext.match(/[A-Za-z]/g) || [];

    if (letters.length === 0) {
        throw new Error("Enter at least one English letter.");
    }

    let keyStream = cleanKey;
    let letterIndex = 0;
    let result = "";

    for (let char of ciphertext) {

        if (/[A-Za-z]/.test(char)) {

            const c = letterToNumber(char);
            const k = letterToNumber(keyStream[letterIndex]);

            const p = (c - k + 26) % 26;

            const plainChar = numberToLetter(p);

            result += plainChar;

            // Append recovered plaintext to the keystream
            keyStream += plainChar;

            letterIndex++;

        } else {
            result += char;
        }
    }

    return result;
}


// Connect Encryption Button
document.getElementById("encryptBtn").addEventListener("click", function () {

    const plaintext = document.getElementById("plainText").value;
    const key = document.getElementById("encryptKey").value.trim();

    try {
        const encrypted = encrypt(plaintext, key);

        document.getElementById("cipherText").value = encrypted;

    } catch (error) {
        alert(error.message);
    }

});


// Connect Decryption Button
document.getElementById("decryptBtn").addEventListener("click", function () {

    const ciphertext = document.getElementById("encryptedInput").value;
    const key = document.getElementById("decryptKey").value.trim();

    try {
        const decrypted = decrypt(ciphertext, key);

        document.getElementById("decryptedOutput").value = decrypted;

    } catch (error) {
        alert(error.message);
    }

});
