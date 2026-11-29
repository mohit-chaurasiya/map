const randomChance = function (probability) {
    return Math.random() < probability;
};

module.exports = {
    randomChance,
};
