export function setup(ctx) {
  ctx.unsafe.hooks.wrapMethod({
    className: "levelController",
    methodName: "gameStart",
    handler({thisArg: level, callNext}) {
      const starting = !level.gameStarted;
      const result = callNext();
      try {
        if (starting && level.gameStarted) {
          const by = level.levelDefinition?.WrittenBy;
          if (typeof by === "string" && by.trim()) {
            level.playLevelAuthor("关卡作者：" + by.trim());
          }
        }
      } catch (error) {
        console.warn("[LevelCredits]", error);
      }
      return result;
    }
  });
}
