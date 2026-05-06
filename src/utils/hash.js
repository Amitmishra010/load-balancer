function hash(str) {
    let hashValue = 0;

    for (let i = 0; i < str.length; i++) {
        hashValue = (hashValue * 31 + str.charCodeAt(i)) % 100000;
    }

    return hashValue;
}

module.exports = { hash };