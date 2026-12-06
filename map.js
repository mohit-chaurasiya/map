const r = require("raylib");
const { TILES } = require("./tiles");
const { randomChance, random, calcDistance } = require("./geometry");

const createMap = function (map) {
    const { mapHeight, mapWidth } = map;
    const ground = [];
    const object = [];

    for (let row = 0; row < mapHeight; row++) {
        const groundRow = [];
        const objectRow = [];

        for (let col = 0; col < mapWidth; col++) {
            groundRow.push(TILES.GRASS);
            objectRow.push(null);
        }
        ground.push(groundRow);
        object.push(objectRow);
    }

    return { ground, object };
};

const generateGrass = function (map, mapProp) {
    for (let row = 0; row < mapProp.mapHeight; row++) {
        for (let col = 0; col < mapProp.mapWidth; col++) {
            if (randomChance(0.15)) {
                map.ground[row][col] = TILES.GRASS_DARK;
            }

            if (randomChance(0.06)) {
                map.ground[row][col] = TILES.GRASS_FLOWER;
            }
        }
    }
};

const isOutOfMap = function (x, y, mapProp) {
    const { mapHeight, mapWidth } = mapProp;
    return x < 0 || x >= mapWidth || y < 0 || y >= mapHeight;
};

const generateWater = function (map, mapProp) {
    const { mapHeight, mapWidth } = mapProp;
    const pondNum = 4;

    for (let row = 0; row < pondNum; row++) {
        const centerX = random(3, mapWidth - 4);
        const centerY = random(3, mapHeight - 4);
        const radius = random(2, 4);

        for (let y = centerY - radius - 1; y <= centerY + radius + 1; y++) {
            for (let x = centerX - radius - 1; x <= centerX + radius + 1; x++) {
                if (isOutOfMap(x, y, mapProp)) {
                    continue;
                }

                const distance = calcDistance(x, centerX, y, centerY);

                const variation = Math.random() * 1.2;

                if (distance <= radius + variation) {
                    map.ground[y][x] = randomChance(0.5)
                        ? TILES.WATER
                        : TILES.WATER_ALT;

                    map.object[y][x] = null;
                } else if (distance <= radius + 1.3) {
                    map.ground[y][x] = TILES.SAND;
                }
            }
        }
    }
};

const generateTrees = function (map, mapProp) {
    const { mapHeight, mapWidth } = mapProp;
    const treeNum = 9;

    for (let i = 0; i < treeNum; i++) {
        const centerX = random(2, mapWidth - 3);
        const centerY = random(2, mapHeight - 3);

        const radius = random(2, 4);

        for (let y = centerY - radius; y <= centerY + radius; y++) {
            for (let x = centerX - radius; x <= centerX + radius; x++) {
                if (isOutOfMap(x, y, mapProp)) {
                    continue;
                }

                const distance = calcDistance(x, centerX, y, centerY);

                if (distance > radius) continue;

                if (!randomChance(0.65)) continue;

                if (
                    map.ground[y][x] === TILES.WATER ||
                    map.ground[y][x] === TILES.WATER_ALT ||
                    map.ground[y][x] === TILES.SAND
                ) {
                    continue;
                }

                const treeTypes = [
                    TILES.TREE,
                    TILES.TREE_FLOWER,
                    TILES.TREE_ORANGE,
                    TILES.PINE_TREE,
                ];

                map.object[y][x] = treeTypes[random(0, treeTypes.length - 1)];
            }
        }
    }
};

const generateDetails = function (map, mapProp) {
    const { mapHeight, mapWidth } = mapProp;

    for (let row = 0; row < mapHeight; row++) {
        for (let col = 0; col < mapWidth; col++) {
            if (map.object[row][col] !== null) continue;

            if (
                map.ground[row][col] === TILES.WATER ||
                map.ground[row][col] === TILES.WATER_ALT ||
                map.ground[row][col] === TILES.SAND
            ) {
                continue;
            }

            if (randomChance(0.035)) {
                map.object[row][col] = TILES.ROCK;
            } else if (randomChance(0.06)) {
                const bushes = [TILES.BUSH, TILES.BUSH_ALT, TILES.FLOWER_BUSH];

                map.object[row][col] = bushes[random(0, bushes.length - 1)];
            } else if (randomChance(0.01)) {
                map.object[row][col] = TILES.MUSHROOM;
            }
        }
    }
};

const generateMap = function (mapProperty) {
    const map = createMap(mapProperty);

    generateGrass(map, mapProperty);
    generateWater(map, mapProperty);
    generateTrees(map, mapProperty);
    generateDetails(map, mapProperty);

    return map;
};

const drawTile = function (tile, x, y, sources, tileset) {
    const { sourceSize, tileSize } = sources;
    if (tile === null) return null;

    const source = {
        x: tile[0] * sourceSize,
        y: tile[1] * sourceSize,
        width: sourceSize,
        height: sourceSize,
    };

    const destination = {
        x: x * tileSize,
        y: y * tileSize,
        width: tileSize,
        height: tileSize,
    };

    r.DrawTexturePro(tileset, source, destination, { x: 0, y: 0 }, 0, r.WHITE);
};

const drawMap = function (map, mapProp, source, tileset) {
    const { mapHeight, mapWidth } = mapProp;
    for (let row = 0; row < mapHeight; row++) {
        for (let col = 0; col < mapWidth; col++) {
            drawTile(map.ground[row][col], col, row, source, tileset);
        }
    }

    for (let row = 0; row < mapHeight; row++) {
        for (let col = 0; col < mapWidth; col++) {
            drawTile(map.object[row][col], col, row, source, tileset);
        }
    }
};

module.exports = {
    createMap,
    generateMap,
    drawMap,
};
