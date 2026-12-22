import { loadGsap } from "./loadGsap";
import { MOTION_ALLOWED } from "./motionPreference";

/** Header cart on desktop, tab bar cart on phones: pick the one on screen */
function findVisibleCartButton(): HTMLElement | undefined {
  const cartButtons =
    document.querySelectorAll<HTMLElement>("[data-cart-target]");
  return Array.from(cartButtons).find(
    (button) => button.getClientRects().length > 0,
  );
}

function centerOf(element: Element) {
  const bounds = element.getBoundingClientRect();
  return {
    x: bounds.left + bounds.width / 2,
    y: bounds.top + bounds.height / 2,
  };
}

/** Sends a red chip from the pressed button to the cart */
export async function flyToCart(pressedButton: HTMLElement) {
  const cartButton = findVisibleCartButton();
  if (!cartButton || !window.matchMedia(MOTION_ALLOWED).matches) return;

  // Measure now, because the page may scroll while GSAP is still loading
  const start = centerOf(pressedButton);
  const end = centerOf(cartButton);

  const chip = document.createElement("span");
  chip.className =
    "pointer-events-none fixed z-[70] -m-2 size-4 rounded-md bg-primary shadow-lg";
  chip.style.left = `${start.x}px`;
  chip.style.top = `${start.y}px`;
  document.body.appendChild(chip);

  try {
    const gsap = await loadGsap();
    gsap
      .timeline({ onComplete: () => chip.remove() })
      .to(chip, { x: end.x - start.x, duration: 0.65, ease: "power1.inOut" }, 0)
      .to(chip, { y: end.y - start.y, duration: 0.65, ease: "back.in(1.6)" }, 0)
      .to(chip, { rotation: 360, scale: 0.5, duration: 0.65 }, 0);
  } catch {
    chip.remove(); // GSAP did not load. The cart still updated, so nothing else to do.
  }
}
