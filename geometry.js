const randomInteger = function (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

const randomChance = function (probability) {
    return Math.random() < probability;
};

const calcDistance = function (x1, x2, y1, y2) {
    return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
};

module.exports = {
    randomChance,
    randomInteger,
    calcDistance,
};
