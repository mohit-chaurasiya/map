const r = require("raylib");
const { drawMap, generateMap } = require("./map");
const { lerp, clamp } = require("./geometry");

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
        width: 800,
        height: 700,
        title: "Random map",
        fps: 60,
    };
    const tileSize = 32;
    const sourceSize = 64;

    const man = {
        x: 100,
        y: 100,
        width: 10,
        height: 30,
        speed: 250,
        direction: 0,
        frame: 0,
        frameTimer: 0,
    };

    const mapProp = {
        mapWidth: 50,
        mapHeight: 36,
    };

    const camera = {
        offset: {
            x: screen.width / 2,
            y: screen.height / 2,
        },

        target: {
            x: man.x,
            y: man.y,
        },
        rotation: 0,
        zoom: 1,
    };

    initializeWindow(screen);

    const tileset = r.LoadTexture("./assests/tileset.png");
    const playerTexture = r.LoadTexture("./assests/player.png");

    const map = generateMap(mapProp);

    return {
        screen,
        tileset,
        playerTexture,
        mapProp,
        source: {
            sourceSize,
            tileSize,
        },
        map,
        man,
        camera,
    };
};

const update = function (world) {
    const delta = r.GetFrameTime();

    const { man, camera, mapProp, source } = world;

    let isMoving = false;

    if (r.IsKeyDown(r.KEY_RIGHT)) {
        man.x += man.speed * delta;
        man.direction = 2;
        isMoving = true;
    }

    if (r.IsKeyDown(r.KEY_LEFT)) {
        man.x -= man.speed * delta;
        man.direction = 1;
        isMoving = true;
    }

    if (r.IsKeyDown(r.KEY_UP)) {
        man.y -= man.speed * delta;
        man.direction = 3;
        isMoving = true;
    }

    if (r.IsKeyDown(r.KEY_DOWN)) {
        man.y += man.speed * delta;
        man.direction = 4;
        isMoving = true;
    }

    if (isMoving) {
        man.frameTimer += delta;

        if (man.frameTimer >= 0.15) {
            man.frame++;

            if (man.frame >= 4) {
                man.frame = 0;
            }

            man.frameTimer = 0;
        }
    } else {
        man.frame = 0;
        man.frameTimer = 0;
    }

    const worldWidth = mapProp.mapWidth * source.tileSize;
    const worldHeight = mapProp.mapHeight * source.tileSize;

    man.x = clamp(man.x, 0, worldWidth - man.width);
    man.y = clamp(man.y, 0, worldHeight - man.height);

    if (r.IsKeyDown(r.KEY_EQUAL)) {
        camera.zoom += 0.5 * delta;
    }

    if (r.IsKeyDown(r.KEY_MINUS)) {
        camera.zoom -= 0.5 * delta;
    }

    camera.zoom = clamp(camera.zoom, 0.5, 3);

    const playerCenterX = man.x + man.width / 2;
    const playerCenterY = man.y + man.height / 2;

    const smoothness = 5;
    const amount = 1 - Math.exp(-smoothness * delta);

    camera.target.x = lerp(camera.target.x, playerCenterX, amount);

    camera.target.y = lerp(camera.target.y, playerCenterY, amount);

    const halfWidth = world.screen.width / (2 * camera.zoom);
    const halfHeight = world.screen.height / (2 * camera.zoom);

    if (worldWidth >= halfWidth * 2) {
        camera.target.x = clamp(
            camera.target.x,
            halfWidth,
            worldWidth - halfWidth,
        );
    } else {
        camera.target.x = worldWidth / 2;
    }

    if (worldHeight >= halfHeight * 2) {
        camera.target.y = clamp(
            camera.target.y,
            halfHeight,
            worldHeight - halfHeight,
        );
    } else {
        camera.target.y = worldHeight / 2;
    }

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.map = generateMap(world.mapProp);
    }
};

const draw = function (world) {
    const { map, mapProp, source, tileset, camera, man } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    r.BeginMode2D(camera);

    drawMap(map, mapProp, source, tileset);
    const sourceRec = {
        x: 260 + man.frame * 280,
        y: man.direction * 256,
        width: 200,
        height: 256,
    };

    const destRec = {
        x: man.x,
        y: man.y,
        width: 80,
        height: 102.4,
    };

    r.DrawTexturePro(
        world.playerTexture,
        sourceRec,
        destRec,
        { x: 0, y: 0 },
        0,
        r.WHITE,
    );

    r.EndMode2D();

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
