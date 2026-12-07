/**
 * The bearer stands in for the weapon when the weapon is not on the grid.
 *
 * Token Action HUD Core shows the user's assigned character when no token is selected (and
 * "Always show HUD" is on). In a paired weapon/bearer the player usually has the weapon assigned
 * while only the bearer's token is on the scene. The bearer's items already include the weapon's
 * mirrored gear and powers, so the HUD shows the bearer then — the same rule as the system's
 * measure and zones keys. Core picks the actor itself, so its character handler is wrapped here
 * and only the assigned-character fallback is replaced: a selected token always wins, and a
 * weapon token on the scene keeps the weapon on the HUD.
 */

const BOND = 'bond'

/** The actor paired with this one (or null). */
function bondPartner (actor) {
  const uuid = actor?.getFlag?.('sdm', BOND)?.partner
  if (!uuid) return null
  const partner = fromUuidSync(uuid)
  return partner instanceof Actor && partner !== actor ? partner : null
}

/**
 * The bearer's token on the canvas, when it stands in: the assigned actor is a paired weapon, the
 * weapon's token is not on this scene, and the bearer's token is (owned by the user).
 */
function bearerTokenFor (weapon) {
  if (weapon?.getFlag?.('sdm', BOND)?.role !== 'weapon') return null
  if (canvas?.scene?.tokens?.some(token => token.actorId === weapon.id)) return null
  const bearer = bondPartner(weapon)
  if (!bearer?.isOwner) return null
  return canvas?.tokens?.placeables?.find(token => token.actor?.id === bearer.id) ?? null
}

/** Core's assigned-character fallback becomes the bearer when it stands in. */
function applyBearerFallback (handler) {
  const assigned = game.user?.character
  if (!assigned || handler.actor !== assigned || handler.token) return
  const token = bearerTokenFor(assigned)
  if (!token?.actor) return
  handler.actor = token.actor
  handler.token = token
  handler.actors = [token.actor]
  handler.tokens = [token]
  handler.characterName = token.name
}

function setupBearerFallback () {
  const handler = game.tokenActionHud?.hudManager?.characterHandler
  if (!handler || typeof handler.setCharacter !== 'function' || handler.sdmBearerFallback) return
  const setCharacter = handler.setCharacter.bind(handler)
  handler.setCharacter = function () {
    setCharacter()
    try {
      applyBearerFallback(this)
    } catch (error) {
      console.warn('token-action-hud-sdm | bearer fallback failed', error)
    }
  }
  handler.sdmBearerFallback = true
  // Who stands in changes with the tokens on the grid (core does not watch token creation or a
  // scene change)
  Hooks.on('createToken', () => game.tokenActionHud?.update())
  Hooks.on('canvasReady', () => game.tokenActionHud?.update())
}

Hooks.once('tokenActionHudReady', setupBearerFallback)
