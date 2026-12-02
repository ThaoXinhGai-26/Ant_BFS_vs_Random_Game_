// Shared food source and timed food spawning.
(function (root) {
  const key = p => `${p[0]},${p[1]}`;

  function spawn(state, count) {
    count = Math.min(count, Math.max(0, 160 - state.foods.length));
    const occupied = new Set(state.walls);
    for (const nest of Object.values(state.nests || { main: state.nest })) occupied.add(key(nest));
    for (const monster of state.monsters) {
      occupied.add(key(monster.pos));
      if (monster.prev) occupied.add(key(monster.prev));
      for (const trap of monster.traps || []) occupied.add(key(trap));
    }
    for (const point of state.foods) occupied.add(key(point));
    for (const group of Object.values(state.ants || {})) {
      for (const ant of group) if (ant.alive) occupied.add(key(ant.pos));
    }
    let added = 0, attempts = 0;
    while (added < count && attempts++ < count * 30) {
      const point = [Math.floor(Math.random() * state.width), Math.floor(Math.random() * state.height)];
      if (occupied.has(key(point))) continue;
      state.foods.push(point);
      occupied.add(key(point));
      if (state.foodAges) state.foodAges.set(key(point), state.foodLifetime || 60);
      added++;
    }
    return added;
  }

  function tick(state, interval, count) {
    let expired = 0;
    if (state.foodAges) {
      const active = [];
      for (const food of state.foods) {
        const id = key(food), remaining = (state.foodAges.get(id) ?? state.foodLifetime ?? 60) - 1;
        if (remaining <= 0) { state.foodAges.delete(id); expired++; }
        else { state.foodAges.set(id, remaining); active.push(food); }
      }
      state.foods = active;
    }
    const spawned = state.turn > 0 && state.turn % interval === 0 ? spawn(state, count) : 0;
    return { spawned, expired };
  }

  root.FoodManager = { spawn, tick };
})(window);
