const random = function (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

const randomChance = function (probability) {
    return Math.random() < probability;
};

const calcDistance = function (x1, x2, y1, y2) {
    return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
};

const lerp = (start, end, amount) => {
    return start + (end - start) * amount;
};

const clamp = (value, min, max) => {
    return Math.max(min, Math.min(value, max));
};

module.exports = {
    randomChance,
    random,
    calcDistance,
    lerp,
    clamp,
};
