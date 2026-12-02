"use client"

import { useReducedMotion } from "motion/react"
import { useEffect, useMemo } from "react"

import { useCatFollowerVisibility } from "@/hooks/use-cat-follower-visibility"
import { useIsClient } from "@/hooks/use-is-client"

// Ported from oneko.js (MIT): https://github.com/adryd325/oneko.js
// A React port, rather than the original script tag, so turning the cat off
// removes its element and stops its loop instead of leaving it on the page.

type SpriteFrame = readonly [number, number]

const SPRITE_SHEET = "/oneko/oneko.gif"
const SPRITE_SIZE = 32
const SPEED = 10
const FRAME_INTERVAL_MS = 100

const SPRITE_SETS = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0],
  ],
  scratchWallN: [
    [0, 0],
    [0, -1],
  ],
  scratchWallS: [
    [-7, -1],
    [-6, -2],
  ],
  scratchWallE: [
    [-2, -2],
    [-2, -3],
  ],
  scratchWallW: [
    [-4, 0],
    [-4, -1],
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1],
  ],
  N: [
    [-1, -2],
    [-1, -3],
  ],
  NE: [
    [0, -2],
    [0, -3],
  ],
  E: [
    [-3, 0],
    [-3, -1],
  ],
  SE: [
    [-5, -1],
    [-5, -2],
  ],
  S: [
    [-6, -3],
    [-7, -2],
  ],
  SW: [
    [-5, -3],
    [-6, -1],
  ],
  W: [
    [-4, -2],
    [-4, -3],
  ],
  NW: [
    [-1, 0],
    [-1, -1],
  ],
} satisfies Record<string, readonly SpriteFrame[]>

type SpriteName = keyof typeof SPRITE_SETS
type IdleAnimation =
  | "sleeping"
  | "scratchSelf"
  | "scratchWallN"
  | "scratchWallS"
  | "scratchWallE"
  | "scratchWallW"

function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false
  return "ontouchstart" in window || navigator.maxTouchPoints > 0
}

function startOneko(): () => void {
  const el = document.createElement("div")
  el.setAttribute("aria-hidden", "true")
  Object.assign(el.style, {
    width: `${SPRITE_SIZE}px`,
    height: `${SPRITE_SIZE}px`,
    position: "fixed",
    pointerEvents: "none",
    imageRendering: "pixelated",
    backgroundImage: `url(${SPRITE_SHEET})`,
    zIndex: "2147483647",
  })

  let posX = 32
  let posY = 32
  let mouseX = 0
  let mouseY = 0
  let frameCount = 0
  let idleTime = 0
  let idleAnimation: IdleAnimation | null = null
  let idleAnimationFrame = 0
  let lastFrameTimestamp: number | undefined
  let rafId = 0

  const half = SPRITE_SIZE / 2

  function place() {
    el.style.left = `${posX - half}px`
    el.style.top = `${posY - half}px`
  }

  function setSprite(name: SpriteName, frame: number) {
    const set = SPRITE_SETS[name]
    const [x, y] = set[frame % set.length]
    el.style.backgroundPosition = `${x * SPRITE_SIZE}px ${y * SPRITE_SIZE}px`
  }

  function resetIdleAnimation() {
    idleAnimation = null
    idleAnimationFrame = 0
  }

  function idle() {
    idleTime += 1

    // Roughly every 20 seconds of standing still, pick an idle animation.
    if (
      idleTime > 10 &&
      Math.floor(Math.random() * 200) === 0 &&
      idleAnimation === null
    ) {
      const options: IdleAnimation[] = ["sleeping", "scratchSelf"]
      if (posX < 32) options.push("scratchWallW")
      if (posY < 32) options.push("scratchWallN")
      if (posX > window.innerWidth - 32) options.push("scratchWallE")
      if (posY > window.innerHeight - 32) options.push("scratchWallS")
      idleAnimation = options[Math.floor(Math.random() * options.length)]
    }

    switch (idleAnimation) {
      case "sleeping":
        if (idleAnimationFrame < 8) {
          setSprite("tired", 0)
          break
        }
        setSprite("sleeping", Math.floor(idleAnimationFrame / 4))
        if (idleAnimationFrame > 192) resetIdleAnimation()
        break
      case "scratchWallN":
      case "scratchWallS":
      case "scratchWallE":
      case "scratchWallW":
      case "scratchSelf":
        setSprite(idleAnimation, idleAnimationFrame)
        if (idleAnimationFrame > 9) resetIdleAnimation()
        break
      default:
        setSprite("idle", 0)
        return
    }
    idleAnimationFrame += 1
  }

  function frame() {
    frameCount += 1
    const diffX = posX - mouseX
    const diffY = posY - mouseY
    const distance = Math.sqrt(diffX ** 2 + diffY ** 2)

    if (distance < SPEED || distance < 48) {
      idle()
      return
    }

    resetIdleAnimation()

    if (idleTime > 1) {
      setSprite("alert", 0)
      // Pause briefly after being woken before starting to run.
      idleTime = Math.min(idleTime, 7)
      idleTime -= 1
      return
    }

    let direction = diffY / distance > 0.5 ? "N" : ""
    direction += diffY / distance < -0.5 ? "S" : ""
    direction += diffX / distance > 0.5 ? "W" : ""
    direction += diffX / distance < -0.5 ? "E" : ""
    setSprite(direction as SpriteName, frameCount)

    posX -= (diffX / distance) * SPEED
    posY -= (diffY / distance) * SPEED
    posX = Math.min(Math.max(half, posX), window.innerWidth - half)
    posY = Math.min(Math.max(half, posY), window.innerHeight - half)
    place()
  }

  function onAnimationFrame(timestamp: number) {
    lastFrameTimestamp ??= timestamp
    if (timestamp - lastFrameTimestamp > FRAME_INTERVAL_MS) {
      lastFrameTimestamp = timestamp
      frame()
    }
    rafId = window.requestAnimationFrame(onAnimationFrame)
  }

  function onMouseMove(event: MouseEvent) {
    mouseX = event.clientX
    mouseY = event.clientY
  }

  place()
  setSprite("idle", 0)
  document.body.appendChild(el)
  document.addEventListener("mousemove", onMouseMove)
  rafId = window.requestAnimationFrame(onAnimationFrame)

  return () => {
    window.cancelAnimationFrame(rafId)
    document.removeEventListener("mousemove", onMouseMove)
    el.remove()
  }
}

function OnekoCatCore() {
  useEffect(() => startOneko(), [])
  return null
}

export function OnekoCat() {
  const isClient = useIsClient()
  const [isCatVisible] = useCatFollowerVisibility()
  const shouldReduceMotion = useReducedMotion()

  const isTouch = useMemo(() => {
    if (!isClient) return true
    return isTouchDevice()
  }, [isClient])

  if (!isClient || !isCatVisible || shouldReduceMotion || isTouch) return null

  return <OnekoCatCore />
}
