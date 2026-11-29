"""
Hand-built pixel-art portrait of Kaique (48x48), drawn from shapes and
per-pixel details in the site's Tokyo Night palette. Not a filter over a photo.

    python3 scripts/avatar-pixel.py public/kaique-pixel

writes public/kaique-pixel.png, a sprite sheet of 48x48 frames used by the
About page (see FRAMES). Add --preview for a 6x preview next to it.
"""
import sys
import numpy as np
from PIL import Image

PAL = {
    ".": None,
    "o": (22, 22, 30),     # outline
    "k": (26, 27, 38),     # hair roots / beard
    "K": (41, 46, 66),     # hair roots light
    "s": (86, 52, 52),     # skin shadow
    "S": (118, 76, 60),    # skin base
    "m": (144, 96, 72),    # skin mid-light
    "h": (176, 126, 96),   # skin highlight
    "d": (86, 95, 137),   # dread highlight (cool gray, reads on dark backgrounds)
    "D": (47, 51, 77),     # dread body
    "q": (26, 27, 38),     # dread twist line
    "w": (222, 226, 246),  # teeth / eye glint
    "l": (112, 54, 64),     # lips
    "L": (52, 26, 40),     # mouth inside
    "e": (26, 27, 38),     # eyes / brows
    "c": (122, 162, 247),  # shirt light
    "C": (84, 118, 206),  # shirt mid
    "x": (61, 89, 161),  # shirt shadow
}
N = 48
g = np.full((N, N), ".", dtype="<U1")

DY = 0  # vertical offset applied while drawing the head (breathing)

def px(x, y, c):
    y += DY
    if 0 <= x < N and 0 <= y < N: g[y, x] = c
def rect(x0, y0, x1, y1, c):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1): px(x, y, c)
def ellipse(cx, cy, rx, ry, c, cond=None):
    for y in range(N):
        for x in range(N):
            if ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1 and (cond is None or cond(x, y)):
                px(x, y, c)
def row(y, x0, s):
    for i, c in enumerate(s):
        if c != " ": px(x0 + i, y, c)


def eyes(state):
    """Smiling squint. state: open | half | closed."""
    if state == "open":
        row(19, 16, " eeee")
        row(20, 16, "e   s")
        px(18, 20, "e"); px(19, 20, "w")
        row(19, 26, "eeee ")
        row(20, 26, "s   e")
        px(28, 20, "e"); px(29, 20, "w")
    elif state == "half":
        row(19, 16, " mmmm"); row(19, 26, "mmmm ")
        row(20, 16, "eeeee"); row(20, 26, "eeeee")
    else:  # closed: lids down, a slight happy curve
        row(19, 16, " mmmm"); row(19, 26, "mmmm ")
        row(20, 16, " mmmm"); row(20, 26, "mmmm ")
        row(20, 16, "e"); row(21, 17, "eeee"); row(20, 30, "e"); row(21, 26, "eeee")
    row(21, 16, " hh");  row(21, 28, "mm")


# raised hand, palm to the viewer (drawn over the right side of the portrait)
HAND = [
    "  .oo.oo.oo.oo.",
    "  ohmohmohmohmo",
    "  ohmohmohmohmo",
    "  ohmshmshmshSo",
    "  ohmshmshmshSo",
    "  ohmshmshmshSo",
    "  ohmmmmmmmmmSo",
    " oohmmmmmmmmmSo",
    "ohhmmmmmmmmmmSo",
    "ohmmmmmmmmmmSSo",
    " oomSmmmmmmmSSo",
    "   omSmmmmmmSo ",
    "   oSSmmmmmSSo ",
    "    oSSSSSSSo  ",
    "    oSSSSSSSo  ",
    "   occccccCCxo ",
]

def hand(ox, oy, lean=0):
    """Paint the hand with its top (fingers) sheared by `lean` px, then the sleeve to the bottom edge."""
    for r, line in enumerate(HAND):
        dx = lean if r <= 5 else 0
        for c, ch in enumerate(line):
            if ch != " " and ch != ".":
                px(ox + c + dx, oy + r, ch)
    for y in range(oy + len(HAND), N):
        row(y, ox + 3, "occccccCCxo")


def frame(eye="open", breath=0, wave=None):
    """One animation frame. breath lifts the head 1px; wave is None or (dy, lean)."""
    global g, DY
    g = np.full((N, N), ".", dtype="<U1")
    DY = 0
    # --- sweatshirt (shoulders) ---
    ellipse(24, 50, 24, 13, "x")
    ellipse(22.5, 50.5, 22.5, 12.4, "C")                # crescent shadow on the right
    ellipse(20.5, 51, 19, 11.2, "c")
    # neck
    rect(19, 31, 28, 38, "s")
    rect(20, 31, 26, 36, "S")
    # crew neck collar
    ellipse(24, 37, 7.5, 3.4, "x", lambda x, y: y >= 37)
    ellipse(24, 37, 6, 2.2, "s", lambda x, y: y >= 37)
    row(39, 17, "CCC        CCC")

    DY = -breath
    # --- head ---
    ellipse(24, 21, 11, 13.2, "s")
    ellipse(23.2, 20.6, 10.2, 12.6, "S")                 # crescent shadow on the right
    ellipse(22.6, 19.6, 8.4, 10.4, "m")                  # lit center
    ellipse(21.6, 14.6, 5, 2.8, "h")                     # forehead shine
    ellipse(19.2, 23.4, 1.8, 1.2, "h")                   # left cheekbone
    # ears
    ellipse(12.6, 21, 1.8, 3, "S"); ellipse(35.4, 21, 1.8, 3, "s")
    px(12, 21, "s"); px(35, 21, "o")

    # --- hair: short dark cap with hairline ---
    ellipse(24, 12, 11.5, 7.5, "k", lambda x, y: y <= 12)
    ellipse(24, 11, 9, 5, "K", lambda x, y: y <= 9 and (x + y) % 3 == 0)
    for x, y in [(17, 6), (20, 5), (23, 5), (26, 5), (29, 6), (19, 8), (22, 7), (25, 7), (28, 8), (16, 9), (31, 9)]:
        px(x, y, "d")
    row(12, 15, "k              k")
    row(13, 14, "k                k")
    # --- dreads: separate blonde locs with dark roots ---
    def lock(x, y0, y1, bend=0):
        n = y1 - y0
        for i, y in enumerate(range(y0, y1 + 1)):
            xx = x + (bend if i > n * 0.55 else 0) + (bend if i > n * 0.85 else 0)
            if i < 2:
                px(xx, y, "K"); px(xx + 1, y, "k"); continue
            seg = (i - 2) % 4 == 3                          # twist line every 4 px
            px(xx, y, "D" if seg else "d")
            px(xx + 1, y, "q" if seg else "D")
    # left side, back to front
    for x, y0, y1, b in [(7, 12, 26, -1), (10, 9, 29, -1), (13, 8, 31, 0)]:
        lock(x, y0, y1, b)
    # right side
    for x, y0, y1, b in [(39, 12, 26, 1), (36, 9, 29, 1), (33, 8, 31, 0)]:
        lock(x, y0, y1, b)
    # short ones falling at the temples
    lock(16, 8, 15); lock(30, 8, 14)
    # --- face details ---
    # brows
    row(17, 16, "eeee")
    row(16, 18, "ee")
    row(17, 26, "eeee")
    row(16, 27, "ee")
    eyes(eye)
    # nose
    for y in range(20, 25): px(23, y, "h" if y < 23 else "m")
    px(24, 21, "S"); px(24, 22, "S"); px(24, 23, "s")
    row(25, 21, "S s  s S")
    row(25, 21, "ms    sm")
    row(26, 21, "sm eesmS")
    row(26, 21, " s    s ")
    row(26, 23, "ss")
    # mustache
    row(27, 19, " kkkkkkkk ")
    row(28, 19, "k        k")
    # big smile with teeth
    row(28, 20, "lwwwwwwwl")
    row(29, 20, "lLwwwwwLl")
    row(30, 21, "lllllll")
    # goatee / chin beard
    row(31, 21, "kkkkkkk")
    row(32, 20, "kkkkkkkkk")
    row(33, 21, "kkkkkkk")
    row(34, 22, "kkkkk")
    # cheek shading next to the smile
    px(19, 27, "s"); px(29, 28, "s"); px(18, 28, "s")

    DY = 0
    if wave is not None:
        hand(31, 21 + wave[0], wave[1])
    # auto outline around the silhouette
    filled = g != "."
    pad = np.pad(filled, 1)
    near = pad[:-2, 1:-1] | pad[2:, 1:-1] | pad[1:-1, :-2] | pad[1:-1, 2:]
    g[(near & ~filled)] = "o"
    img = np.zeros((N, N, 4), np.uint8)
    for k, v in PAL.items():
        if v: img[g == k] = (*v, 255)
    return img


# Frame order is the contract with AboutPage.astro (FRAMES there).
FRAMES = [
    dict(),                                  # 0 idle
    dict(breath=1),                          # 1 idle, breathing in
    dict(eye="half"),                        # 2 blink half
    dict(eye="closed"),                      # 3 blink closed
    dict(wave=(10, 0)),                      # 4 hand rising
    dict(wave=(0, -1)),                      # 5 wave left
    dict(wave=(0, 1)),                       # 6 wave right
    dict(eye="closed", wave=(0, 1)),         # 7 wave right, happy eyes
]

if __name__ == "__main__":
    out = sys.argv[1]
    frames = [frame(**f) for f in FRAMES]
    sheet = np.concatenate(frames, axis=1)
    Image.fromarray(sheet, "RGBA").save(out + ".png")
    if "--preview" in sys.argv:  # 6x sheet on a light background, for eyeballing
        big = Image.fromarray(sheet, "RGBA").resize((sheet.shape[1] * 6, N * 6), Image.NEAREST)
        bg = Image.new("RGBA", big.size, (225, 226, 231, 255)); bg.alpha_composite(big); bg.convert("RGB").save(out + "@6.png")
