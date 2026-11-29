const r = require("raylib");
const tiles = require("./tiles");
const { randomChance } = require("./geometry");

const createMap = function (map) {
    const { mapHeight, mapWidth } = map;
    const ground = [];
    const object = [];

    for (let row = 0; row < mapHeight; row++) {
        const groundRow = [];
        const objectRow = [];

        for (let col = 0; col < mapWidth; col++) {
            groundRow.push(tiles.TILES.GRASS);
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
                map.ground[row][col] = tiles.TILES.GRASS_DARK;
            }

            console.log(tiles.TILES.GRASS_DARK);

            if (randomChance(0.06)) {
                map.ground[row][col] = tiles.TILES.GRASS_FLOWER;
            }
        }
    }

    // console.log(map.ground);
};

const generateMap = function (mapProperty) {
    const map = createMap(mapProperty);

    generateGrass(map, mapProperty);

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

const drawMap = function (maps, mapProp, source, tileset) {
    const { mapHeight, mapWidth } = mapProp;
    for (let row = 0; row < mapHeight; row++) {
        for (let col = 0; col < mapWidth; col++) {
            drawTile(maps.ground[row][col], col, row, source, tileset);
        }
    }

    for (let y = 0; y < mapHeight; y++) {
        for (let x = 0; x < mapWidth; x++) {
            drawTile(maps.object[y][x], x, y, source, tileset);
        }
    }
};

module.exports = {
    createMap,
    generateMap,
    drawMap,
};
