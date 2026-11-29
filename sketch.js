const r = require("raylib");
const map = require("./map");

const running = function () {
    return !r.WindowShouldClose();
};

const initializeWindow = function ({ width, height, title, fps }) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);
};

const setup = function () {
    const screen = {
        width: 500,
        height: 500,
        title: "Random map",
        fps: 60,
    };

    const mapWidth = 25;
    const mapHeight = 18;
    const tileSize = 32;
    const sourceSize = 64;
    initializeWindow(screen);

    const tileset = r.LoadTexture("./assests/tileset.png");

    return {
        screen,
        tileset,
        mapProp: {
            mapHeight,
            mapWidth,
        },
        source: {
            sourceSize,
            tileSize,
        },
    };
};
const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    const maps = map.generateMap(world.mapProp);

    // console.log(maps);

    map.drawMap(maps, world.mapProp, world.source, world.tileset);

    r.EndDrawing();
};
const teardown = function () {
    return r.WindowShouldClose();
};

module.exports = {
    setup,
    draw,
    teardown,
    running,
};
