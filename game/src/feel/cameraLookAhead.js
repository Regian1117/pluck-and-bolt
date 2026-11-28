export function createCameraState(startX = 0) {
  return {
    x: startX,
    y: 0,
    lookAheadX: 150,
    targetX: startX,
  };
}

export function updateCameraLookAhead(cam, turkey, input, hitStop, worldWidth = 9600, dt = 1 / 60) {
  const desiredAhead = turkey.facing * 155 + input.moveX * 55;
  cam.lookAheadX += (desiredAhead - cam.lookAheadX) * Math.min(1, dt * 4.5);

  const idealX = turkey.x - 360 + cam.lookAheadX;
  cam.targetX = Math.max(0, Math.min(worldWidth - 1024, idealX));
  cam.x += (cam.targetX - cam.x) * Math.min(1, dt * 6.5);
  cam.y = hitStop ? hitStop.shakeY : 0;

  return {
    renderX: Math.round(cam.x + (hitStop ? hitStop.shakeX : 0)),
    renderY: Math.round(cam.y),
  };
}
