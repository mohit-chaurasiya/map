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
        width: 1600,
        height: 1050,
        title: "Random map",
        fps: 60,
    };
    const tileSize = 32;
    const sourceSize = 64;

    const mapProp = {
        mapWidth: 50,
        mapHeight: 36,
    };
    initializeWindow(screen);

    const tileset = r.LoadTexture("./assests/tileset.png");

    let maps = map.generateMap(mapProp);

    return {
        screen,
        tileset,
        mapProp,
        source: {
            sourceSize,
            tileSize,
        },
        maps,
    };
};

const update = function (world) {
    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.maps = map.generateMap(world.mapProp);
    }
};

const draw = function (world) {
    const { maps, mapProp, source, tileset } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    map.drawMap(maps, mapProp, source, tileset);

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
    update,
};
