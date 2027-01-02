import { nagSymbol } from "./renderer.mjs";
import { positionNag } from "../position-nag.mjs";

export function paintMeter($, current, value, floating) {
  const symbol = $("bar").querySelector(".meter-symbol");
  $("bar").hidden = false;
  const sign = current.fen.split(" ")[1] === "w" ? 1 : -1;
  const pawns =
    value.mate !== undefined
      ? (value.mate > 0 ? 12 : -12) * sign
      : (value.cp * sign) / 100;
  $("fill").style.transform = $("pointer").style.transform =
    "translateY(" + (50 - 49 * Math.tanh(pawns / 4)) + "%)";
  symbol.hidden = !floating;
  if (floating) {
    symbol.innerHTML = nagSymbol(positionNag(value, sign));
  }
  $("bar").removeAttribute("aria-busy");
}
