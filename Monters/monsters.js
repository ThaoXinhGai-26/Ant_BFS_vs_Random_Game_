// Monster rules: termites, mantises, spiders, and the spider's persistent traps.
(function (root) {
  const key = p => `${p[0]},${p[1]}`;
  const same = (a, b) => !!a && a[0] === b[0] && a[1] === b[1];
  const rand = values => values[Math.floor(Math.random() * values.length)];

  function createSet() {
    return [
      { type: 'termite', pos: [10, 8], count: 0 },
      { type: 'termite', pos: [19, 8], count: 0 },
      { type: 'mantis', pos: [14, 12], prev: [13, 12], count: 0 },
      { type: 'spider', pos: [19, 15], prev: [18, 15], count: 0, traps: [] }
    ];
  }

  function occupies(monster, point) {
    if (same(monster.pos, point)) return true;
    // Mantis and spider occupy the head cell and the cell immediately behind it.
    return monster.type !== 'termite' && same(monster.prev, point);
  }

  function attacks(monster, point) {
    if (monster.type !== 'mantis') return false;
    return Math.abs(monster.pos[0] - point[0]) <= 2 && Math.abs(monster.pos[1] - point[1]) <= 2;
  }

  function isBlocked(state, point) {
    if (point[0] < 0 || point[0] >= state.width || point[1] < 0 || point[1] >= state.height) return true;
    if (state.walls.has(key(point))) return true;
    return state.monsters.some(monster => occupies(monster, point) || attacks(monster, point) ||
      (monster.traps || []).some(trap => same(trap, point)));
  }

  function dangerAt(state, point) {
    for (const monster of state.monsters) {
      if ((monster.traps || []).some(trap => same(trap, point))) return { monster, lethal: true, trap: true };
      if (occupies(monster, point) || attacks(monster, point)) return { monster, lethal: monster.type !== 'termite', trap: false };
    }
    return null;
  }

  function moveOne(monster, state) {
    const radius = monster.type === 'mantis' ? 2 : 1;
    const options = [];
    for (let y = -radius; y <= radius; y++) for (let x = -radius; x <= radius; x++) {
      const point = [monster.pos[0] + x, monster.pos[1] + y];
      if (point[0] < 0 || point[0] >= state.width || point[1] < 0 || point[1] >= state.height) continue;
      if (state.walls.has(key(point)) || Object.values(state.nests || { main: state.nest }).some(nest => same(point, nest))) continue;
      if (monster.type === 'mantis' && Object.values(state.nests || { main: state.nest }).some(nest =>
        Math.abs(point[0] - nest[0]) <= 2 && Math.abs(point[1] - nest[1]) <= 2)) continue;
      if (state.monsters.some(other => other !== monster && occupies(other, point))) continue;
      options.push(point);
    }
    if (!options.length) return;
    const oldPosition = monster.pos;
    monster.pos = [...rand(options)];
    monster.prev = [...oldPosition];
    monster.count++;
    if (monster.type === 'spider' && monster.count % 5 === 0) monster.traps.push([...oldPosition]);
  }

  function moveAfterAnts(state) {
    for (const monster of state.monsters) moveOne(monster, state);
  }

  root.MonsterRules = { createSet, isBlocked, dangerAt, moveAfterAnts };
})(window);
