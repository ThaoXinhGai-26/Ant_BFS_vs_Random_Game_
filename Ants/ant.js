// Ant agents and pathfinding strategies shared by both simulation boards.
(function (root) {
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const key = p => `${p[0]},${p[1]}`;
  const same = (a, b) => a[0] === b[0] && a[1] === b[1];
  const add = (p, d) => [p[0] + d[0], p[1] + d[1]];

  function createGroup(strategy, count, nest) {
    return Array.from({ length: count }, (_, id) => ({
      id, type: strategy, pos: [...nest], nest: [...nest], carrying: false, alive: true,
      food: 0, trail: [], termiteHits: new Set()
    }));
  }

  function findPath(from, to, blocked) {
    const queue = [from], parent = new Map([[key(from), null]]);
    for (let i = 0; i < queue.length; i++) {
      const point = queue[i];
      if (same(point, to)) break;
      for (const direction of directions) {
        const next = add(point, direction), id = key(next);
        if (!blocked(next) && !parent.has(id)) {
          parent.set(id, point);
          queue.push(next);
        }
      }
    }
    if (!parent.has(key(to))) return null;
    const path = [];
    for (let point = to; point; point = parent.get(key(point))) path.push(point);
    return path.reverse();
  }

  function findNearestPath(from, targets, blocked) {
    const targetKeys = new Set(targets.map(key));
    const queue = [from], parent = new Map([[key(from), null]]);
    let found = null;
    for (let i = 0; i < queue.length && !found; i++) {
      const point = queue[i];
      if (targetKeys.has(key(point))) { found = point; break; }
      for (const direction of directions) {
        const next = add(point, direction), id = key(next);
        if (!blocked(next) && !parent.has(id)) { parent.set(id, point); queue.push(next); }
      }
    }
    if (!found) return null;
    const path = [];
    for (let point = found; point; point = parent.get(key(point))) path.push(point);
    return path.reverse();
  }

  function bfsNext(ant, state, isBlocked) {
    const nest = ant.nest || state.nest;
    if (ant.carrying && same(ant.pos, nest)) return ant.pos;
    const path = ant.carrying
      ? findPath(ant.pos, nest, isBlocked)
      : findNearestPath(ant.pos, state.foods, isBlocked);
    return path && path.length > 1 ? path[1] : ant.pos;
  }

  function randomNext(ant, state, isBlocked, ownTrail, otherTrail) {
    if (ant.carrying) return bfsNext(ant, { ...state, foods: [] }, isBlocked);
    const path = findNearestPath(ant.pos, state.foods, isBlocked);
    if (!path || path.length < 2) return ant.pos;
    const next = path[1];
    // Random chooses among safe neighboring cells, weighted toward the target;
    // existing friendly trails are preferred and enemy trails mildly avoided.
    const safe = directions.map(direction => add(ant.pos, direction)).filter(point =>
      point[0] >= 0 && point[0] < state.width && point[1] >= 0 && point[1] < state.height &&
      !state.walls.has(key(point)));
    const weighted = [];
    for (const point of safe) {
      const distance = Math.abs(point[0] - path[path.length - 1][0]) + Math.abs(point[1] - path[path.length - 1][1]);
      const weight = (same(point, next) ? 5 : Math.max(1, 4 - distance)) *
        (ownTrail.has(key(point)) ? 2 : 1) * (otherTrail.has(key(point)) ? 0.5 : 1);
      for (let i = 0; i < Math.max(1, Math.round(weight * 2)); i++) weighted.push(point);
    }
    return weighted.length ? weighted[Math.floor(Math.random() * weighted.length)] : ant.pos;
  }

  root.AntAgents = { createGroup, findPath, findNearestPath, bfsNext, randomNext, directions };
})(window);
