import { useAtom } from "jotai"
import { atomWithStorage } from "jotai/utils"

// getOnInit reads the saved choice on first render, so a visitor who turned
// the cat off does not see it flash in for a frame before it is removed.
const catFollowerVisibilityAtom = atomWithStorage<boolean>(
  "cat-follower-visible",
  true,
  undefined,
  { getOnInit: true }
)

export function useCatFollowerVisibility() {
  return useAtom(catFollowerVisibilityAtom)
}
