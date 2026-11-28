export const GAME_STATES = Object.freeze({ TITLE: 'TITLE', PLAY: 'PLAY', HIDEOUT: 'HIDEOUT', ESCAPED: 'ESCAPED', CAUGHT: 'CAUGHT' });

const ALLOWED = {
  TITLE: new Set(['PLAY']), PLAY: new Set(['HIDEOUT', 'ESCAPED', 'CAUGHT', 'TITLE']),
  HIDEOUT: new Set(['PLAY', 'TITLE']), ESCAPED: new Set(['PLAY', 'TITLE']), CAUGHT: new Set(['PLAY', 'TITLE']),
};

export function createStateMachine(initial = GAME_STATES.TITLE) {
  let current = GAME_STATES[initial] || GAME_STATES.TITLE; let previous = current; let enteredAt = 0;
  const listeners = new Set();

  function transition(nextState, payload = null) {
    const target = GAME_STATES[nextState];
    if (!target || target === current || !ALLOWED[current].has(target)) return false;
    previous = current; current = target; enteredAt = Date.now();
    for (const fn of listeners) fn(current, previous, payload);
    return true;
  }

  return {
    getState: () => current, getPrevious: () => previous, getEnteredAt: () => enteredAt,
    is: (state) => current === state, transition,
    reset() { previous = current; current = GAME_STATES.TITLE; enteredAt = Date.now(); for (const fn of listeners) fn(current, previous, null); },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
