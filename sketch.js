const r = require("raylib");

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
    initializeWindow(screen);

    return {
        screen,
    };
};
const draw = function () {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    r.DrawRectangle(100, 100, 100, 100, r.WHITE);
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
