<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) 2025-2026 lin-snow -->
<template>
  <div class="santa-sleigh">
    <svg
      class="santa-sleigh__art"
      viewBox="0 0 600 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
    >
      <defs>
        <linearGradient id="ssCoat" x1="0" y1="0" x2="0.65" y2="1">
          <stop offset="0%" stop-color="#f56a6c" />
          <stop offset="45%" stop-color="#d83b4b" />
          <stop offset="100%" stop-color="#a52338" />
        </linearGradient>
        <linearGradient id="ssSleighRed" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#f36268" />
          <stop offset="42%" stop-color="#d43547" />
          <stop offset="100%" stop-color="#981f35" />
        </linearGradient>
        <linearGradient id="ssGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff6c7" />
          <stop offset="42%" stop-color="#ffd978" />
          <stop offset="100%" stop-color="#cf8f38" />
        </linearGradient>
        <radialGradient id="ssFur" cx="38%" cy="24%" r="86%">
          <stop offset="0%" stop-color="#eab181" />
          <stop offset="48%" stop-color="#c7834f" />
          <stop offset="100%" stop-color="#9a5934" />
        </radialGradient>
        <linearGradient id="ssSack" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#f4ce8c" />
          <stop offset="46%" stop-color="#dca55e" />
          <stop offset="100%" stop-color="#b87539" />
        </linearGradient>
        <radialGradient id="ssNose" cx="34%" cy="28%" r="75%">
          <stop offset="0%" stop-color="#ffd3c7" />
          <stop offset="38%" stop-color="#ff7873" />
          <stop offset="100%" stop-color="#d33345" />
        </radialGradient>
      </defs>

      <g class="santa-sleigh__artwork">
        <!-- Stardust left in the sleigh's wake. -->
        <g class="santa-sleigh__dust">
          <circle cx="8" cy="111" r="2.2" fill="#ffe6a3" style="--delay: -0.2s" />
          <circle cx="26" cy="174" r="1.7" fill="#fff9e6" style="--delay: -0.9s" />
          <circle cx="37" cy="87" r="1.5" fill="#ffd87a" style="--delay: -1.3s" />
          <path
            d="M9 78L11 85L18 87L11 89L9 96L7 89L0 87L7 85Z"
            fill="#fff2b4"
            style="--delay: -0.55s"
          />
          <path
            d="M31 128L32.5 134L38.5 135.5L32.5 137L31 143L29.5 137L23.5 135.5L29.5 134Z"
            fill="#ffe4a0"
            style="--delay: -1.1s"
          />
          <circle cx="17" cy="203" r="1.4" fill="#ffefd0" style="--delay: -1.5s" />
          <circle cx="43" cy="201" r="1.1" fill="#ffe6a3" style="--delay: -0.7s" />
        </g>

        <!-- One cheerful flying reindeer. -->
        <g class="santa-sleigh__team">
          <!-- Far-side legs sit behind the barrel. -->
          <g class="santa-sleigh__leg" style="--px: 390px; --py: 161px; --delay: -0.31s">
            <path
              d="M390 158C381 174 380 191 385 202L375 220"
              stroke="#8e5435"
              stroke-width="11.5"
              stroke-linecap="round"
            />
            <path d="M376 218L366 224" stroke="#38241a" stroke-width="10" stroke-linecap="round" />
          </g>
          <g class="santa-sleigh__leg" style="--px: 464px; --py: 158px; --delay: -0.45s">
            <path
              d="M464 157C460 173 458 188 463 200L456 218"
              stroke="#905536"
              stroke-width="11"
              stroke-linecap="round"
            />
            <path d="M456 217L446 222" stroke="#38241a" stroke-width="10" stroke-linecap="round" />
          </g>

          <!-- Antlers behind the head. -->
          <g class="santa-sleigh__antlers" stroke-linecap="round" stroke-linejoin="round">
            <g stroke="#8e5d33" stroke-width="6.4">
              <path
                d="M498 103C489 88 477 78 463 70M487 86C476 88 468 83 459 74M480 80C478 68 482 58 488 50M475 76C464 72 453 75 447 82"
              />
              <path
                d="M510 101C514 84 523 72 538 62M516 82C527 84 538 80 548 70M524 73C525 61 520 52 512 45M529 68C540 68 550 63 556 54"
              />
            </g>
            <g stroke="#ffe1a0" stroke-width="3.1">
              <path
                d="M498 103C489 88 477 78 463 70M487 86C476 88 468 83 459 74M480 80C478 68 482 58 488 50M475 76C464 72 453 75 447 82"
              />
              <path
                d="M510 101C514 84 523 72 538 62M516 82C527 84 538 80 548 70M524 73C525 61 520 52 512 45M529 68C540 68 550 63 556 54"
              />
            </g>
          </g>

          <!-- Tail and body. -->
          <path
            d="M354 148C341 139 331 148 337 159C342 168 354 166 358 157Z"
            fill="#a6633d"
            stroke="#6d3d26"
            stroke-width="3"
          />
          <path
            d="M348 154C361 134 402 130 439 138C466 143 481 154 476 170C466 186 433 190 397 188C370 187 345 176 348 154Z"
            fill="url(#ssFur)"
            stroke="#6d3d26"
            stroke-width="3.2"
          />
          <path
            d="M367 173C388 182 430 184 460 168"
            stroke="#f0c08d"
            stroke-width="3"
            stroke-linecap="round"
            opacity="0.48"
          />

          <!-- Pine-green blanket with gold piping and a snow-star. -->
          <path
            d="M380 139C395 133 417 134 433 140L429 161C412 157 394 158 378 164Z"
            fill="#1c735a"
            stroke="#104838"
            stroke-width="2.6"
            stroke-linejoin="round"
          />
          <path
            d="M385 141C398 137 415 138 429 143L426 157C411 154 396 155 383 160Z"
            stroke="#f4ca75"
            stroke-width="1.6"
            stroke-linejoin="round"
            opacity="0.8"
          />
          <path
            d="M406 142V154M400 148H412M402 144L410 152M410 144L402 152"
            stroke="#fff0c4"
            stroke-width="1.5"
            stroke-linecap="round"
          />

          <!-- Neck, ear and head. -->
          <path
            d="M438 155C446 133 466 110 486 99C499 92 515 98 519 111C516 129 492 141 481 161C475 177 450 181 438 172Z"
            fill="url(#ssFur)"
            stroke="#6d3d26"
            stroke-width="3.2"
            stroke-linejoin="round"
          />
          <path
            d="M489 103C479 92 465 88 454 92C459 104 472 111 486 109Z"
            fill="#cf8b59"
            stroke="#6d3d26"
            stroke-width="2.8"
            stroke-linejoin="round"
          />
          <path d="M480 102C472 97 464 95 460 95C465 101 472 105 479 106Z" fill="#efae9b" />
          <path
            d="M480 105C490 91 510 87 528 95C543 101 553 114 552 127C551 139 539 145 526 142C515 140 507 134 497 134C486 134 479 125 478 116Z"
            fill="url(#ssFur)"
            stroke="#6d3d26"
            stroke-width="3.2"
            stroke-linejoin="round"
          />
          <ellipse cx="536" cy="132" rx="13" ry="8.2" fill="#f8d9af" opacity="0.95" />
          <circle
            class="santa-sleigh__nose"
            cx="547"
            cy="128"
            r="6.6"
            fill="url(#ssNose)"
            stroke="#a42f3e"
            stroke-width="2"
          />
          <circle cx="545" cy="126" r="1.7" fill="#fff5e6" opacity="0.86" />
          <ellipse cx="522" cy="129" rx="4.3" ry="2.8" fill="#f58e87" opacity="0.42" />
          <circle cx="515" cy="110" r="4.5" fill="#fffaf0" stroke="#623620" stroke-width="1.7" />
          <circle cx="517" cy="110" r="2.45" fill="#39241a" />
          <circle cx="517.9" cy="109.1" r="0.85" fill="#fff" />
          <path
            d="M510 102C515 99 522 100 526 103"
            stroke="#744327"
            stroke-width="1.7"
            stroke-linecap="round"
          />
          <path
            d="M541 137C536 141 531 140 528 137"
            stroke="#855033"
            stroke-width="1.6"
            stroke-linecap="round"
          />

          <!-- Harness, gold trim and jingling bell. -->
          <path
            d="M449 160C468 157 485 143 494 127"
            stroke="#125341"
            stroke-width="8.5"
            stroke-linecap="round"
          />
          <path
            d="M450 159C467 155 483 142 493 128"
            stroke="#f5cb76"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-dasharray="1 6"
          />
          <path d="M472 153L468 162" stroke="#a26a2c" stroke-width="2.2" stroke-linecap="round" />
          <circle
            cx="467"
            cy="167"
            r="6.4"
            fill="url(#ssGold)"
            stroke="#8c5824"
            stroke-width="1.8"
          />
          <circle cx="465.5" cy="165.2" r="1.6" fill="#fff9d4" opacity="0.92" />
          <path d="M463.5 170.2H470.5" stroke="#875320" stroke-width="1.4" stroke-linecap="round" />

          <!-- Near-side legs animate independently around shoulder and hip. -->
          <g class="santa-sleigh__leg" style="--px: 375px; --py: 163px; --delay: -0.04s">
            <path
              d="M375 161C367 177 362 192 367 203L356 221"
              stroke="#b36e45"
              stroke-width="12.5"
              stroke-linecap="round"
            />
            <path
              d="M355 218L343 223"
              stroke="#3b241a"
              stroke-width="10.5"
              stroke-linecap="round"
            />
          </g>
          <g class="santa-sleigh__leg" style="--px: 452px; --py: 161px; --delay: -0.18s">
            <path
              d="M452 159C447 175 445 190 450 201L441 220"
              stroke="#b97348"
              stroke-width="12.5"
              stroke-linecap="round"
            />
            <path
              d="M440 216L430 222"
              stroke="#3b241a"
              stroke-width="10.5"
              stroke-linecap="round"
            />
          </g>
        </g>

        <!-- Golden runners and their little scroll. -->
        <g fill="none" stroke-linecap="round">
          <path d="M84 208L102 180M180 218L173 191" stroke="#d19a45" stroke-width="4.3" />
          <path
            d="M46 214C103 226 170 224 232 217C256 213 274 199 272 181C272 172 264 166 253 166"
            stroke="#7f4823"
            stroke-width="8.5"
          />
          <path
            d="M47 211.5C103 223 169 221 231 214C252 211 267 198 267 182C267 176 262 172 254 171"
            stroke="url(#ssGold)"
            stroke-width="3"
          />
          <path d="M239 218C244 206 255 205 260 211" stroke="#e6b85e" stroke-width="2.4" />
          <circle
            cx="250"
            cy="179"
            r="5.2"
            fill="url(#ssGold)"
            stroke="#9e6827"
            stroke-width="1.6"
          />
          <path d="M247.5 181.2H252.5" stroke="#8e5a24" stroke-width="1.3" />
        </g>

        <!-- The red sleigh body with hand-painted gold trim. -->
        <path
          d="M45 148C51 134 68 129 89 133C110 137 123 154 143 166C165 177 195 178 218 167C237 158 249 143 254 126C257 117 267 113 273 120C280 130 275 147 269 161C257 190 225 210 182 212C137 214 90 205 65 185C52 174 45 161 45 148Z"
          fill="url(#ssSleighRed)"
          stroke="#7a2030"
          stroke-width="3.5"
          stroke-linejoin="round"
        />
        <path
          d="M56 152C62 141 75 137 91 140C111 145 124 160 147 172C168 182 196 183 221 172C239 164 251 148 258 132"
          stroke="url(#ssGold)"
          stroke-width="3.2"
          stroke-linecap="round"
        />
        <path
          d="M92 197C133 207 177 207 214 197C232 192 247 182 257 168"
          stroke="#ffda8b"
          stroke-width="2.1"
          stroke-linecap="round"
          opacity="0.64"
        />
        <path
          d="M74 160C84 175 96 184 109 191C103 177 95 166 88 157"
          stroke="#ffdb90"
          stroke-width="2"
          stroke-linecap="round"
          opacity="0.56"
        />
        <g fill="#ffe09a" opacity="0.84">
          <circle cx="104" cy="182" r="2" />
          <circle cx="119" cy="189" r="1.4" />
          <circle cx="248" cy="151" r="2" />
          <circle cx="239" cy="167" r="1.45" />
        </g>

        <!-- Deep green cushion peeking around Santa. -->
        <path
          d="M92 145C122 137 158 139 196 151C210 154 223 156 231 158C222 168 204 176 177 177C143 176 113 164 92 145Z"
          fill="#175843"
          stroke="#0e3a2d"
          stroke-width="2.8"
        />
        <path
          d="M99 146C128 143 158 146 192 155"
          stroke="#e8bb64"
          stroke-width="2"
          stroke-linecap="round"
          opacity="0.7"
        />

        <!-- A very full gift sack, with one present trying to escape. -->
        <g class="santa-sleigh__sack">
          <g transform="rotate(-11 105 72)">
            <rect
              x="88"
              y="55"
              width="28"
              height="25"
              rx="4.5"
              fill="#247d60"
              stroke="#124c3b"
              stroke-width="2.8"
            />
            <rect x="98" y="56" width="6.5" height="23" fill="#f6c65d" />
            <rect x="89" y="62.5" width="26" height="6.5" fill="#f6c65d" />
            <path
              d="M101 55C93 47 86 50 88 55C90 58 97 57 101 55ZM102 55C109 46 118 48 117 54C115 58 107 58 102 55Z"
              fill="#ffd676"
              stroke="#b88432"
              stroke-width="1.4"
            />
          </g>
          <path
            d="M85 152C62 140 63 112 76 93C89 74 112 69 133 78C153 88 162 113 155 136C151 149 134 157 113 156C101 156 92 154 85 152Z"
            fill="url(#ssSack)"
            stroke="#74421f"
            stroke-width="3.4"
          />
          <path
            d="M100 91C91 108 92 128 103 143M132 89C145 105 147 128 135 146"
            stroke="#9a622e"
            stroke-width="2.3"
            stroke-linecap="round"
            opacity="0.58"
          />
          <path
            d="M116 117L130 123L125 137L111 131Z"
            fill="#c88e4c"
            stroke="#925a2c"
            stroke-width="1.9"
            stroke-linejoin="round"
          />
          <path
            d="M114 123L128 130"
            stroke="#f4d39b"
            stroke-width="1.3"
            stroke-dasharray="2 3"
            stroke-linecap="round"
          />
          <path
            d="M95 82C96 73 105 67 111 68C112 61 122 60 126 67C134 64 142 69 141 78C148 80 150 86 143 89C131 92 109 90 95 86Z"
            fill="#e9b970"
            stroke="#74421f"
            stroke-width="2.8"
            stroke-linejoin="round"
          />
          <path
            d="M96 86C111 92 131 92 146 87"
            stroke="#b22d40"
            stroke-width="4.4"
            stroke-linecap="round"
          />
          <path
            d="M143 89C133 80 129 89 143 91C153 80 159 90 144 92"
            fill="#d83a4a"
            stroke="#8d2130"
            stroke-width="1.8"
          />
          <circle cx="143" cy="91" r="3.4" fill="#ef5660" stroke="#8d2130" stroke-width="1.5" />
        </g>

        <!-- Santa, leaning forward with one mitten hand on the reins. -->
        <g class="santa-sleigh__santa">
          <path
            d="M178 170C194 164 213 168 223 178C229 184 240 184 250 185C259 186 261 195 252 198C238 202 224 199 214 191C203 184 190 182 179 178Z"
            fill="#3b281f"
            stroke="#25160f"
            stroke-width="3"
          />
          <path
            d="M219 176C229 180 242 182 253 184"
            stroke="#fff5e7"
            stroke-width="6"
            stroke-linecap="round"
          />
          <path
            d="M167 105C190 97 214 103 223 121C232 141 230 162 216 175C198 184 167 178 149 167C143 154 148 126 167 105Z"
            fill="url(#ssCoat)"
            stroke="#7b1f2c"
            stroke-width="3.3"
            stroke-linejoin="round"
          />
          <path
            d="M151 164C168 174 197 179 220 169"
            stroke="#fff7e9"
            stroke-width="10"
            stroke-linecap="round"
          />
          <path
            d="M151 165C168 175 197 180 219 171"
            stroke="#d7bca1"
            stroke-width="1.4"
            stroke-linecap="round"
            opacity="0.7"
          />
          <path
            d="M151 146C175 151 203 150 228 142"
            stroke="#3e281d"
            stroke-width="8.5"
            stroke-linecap="round"
          />
          <rect
            x="207"
            y="135"
            width="16"
            height="15"
            rx="3.2"
            fill="none"
            stroke="url(#ssGold)"
            stroke-width="3.2"
            transform="rotate(7 215 142)"
          />
          <path d="M219 139L222 143" stroke="#ffe39a" stroke-width="2.4" stroke-linecap="round" />

          <!-- Forward arm and mitten. -->
          <path
            d="M212 125C225 123 237 128 247 132"
            stroke="#7b1f2c"
            stroke-width="22"
            stroke-linecap="round"
          />
          <path
            d="M211 125C224 123 235 128 245 131"
            stroke="#df4650"
            stroke-width="16.5"
            stroke-linecap="round"
          />
          <circle cx="247" cy="132" r="9.2" fill="#fff7ea" stroke="#d2b599" stroke-width="2.1" />
          <path
            d="M247 130C252 125 264 125 267 132C268 139 263 144 256 144C250 143 247 138 247 133Z"
            fill="#1f7058"
            stroke="#103f33"
            stroke-width="2.3"
          />
          <path
            d="M254 135C257 134 259 136 258 139"
            stroke="#114a3b"
            stroke-width="1.5"
            stroke-linecap="round"
          />

          <!-- Cloud-soft beard sits behind the round face. -->
          <path
            d="M186 88C180 101 185 115 195 121C198 130 210 134 218 128C224 136 238 133 240 124C251 120 253 106 242 96C242 108 233 113 224 111C214 115 200 109 194 98C191 93 189 90 186 88Z"
            fill="#fffaf0"
            stroke="#d0ad8f"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <path
            d="M199 117C202 122 207 124 211 122M224 124C229 127 233 125 235 122"
            stroke="#e3cfbd"
            stroke-width="1.8"
            stroke-linecap="round"
          />
          <ellipse
            cx="208"
            cy="85"
            rx="22.5"
            ry="22"
            fill="#ffd2a8"
            stroke="#874d35"
            stroke-width="2.8"
          />
          <ellipse
            cx="188"
            cy="89"
            rx="5.2"
            ry="6.7"
            fill="#ffd2a8"
            stroke="#874d35"
            stroke-width="2.2"
          />
          <ellipse cx="188.3" cy="89.4" rx="2.3" ry="3.2" fill="#f4a58d" opacity="0.8" />
          <circle cx="217" cy="83" r="2.35" fill="#36221b" />
          <circle cx="217.8" cy="82.2" r="0.72" fill="#fff" />
          <path
            d="M210 76C214 72.5 220 73 224 76"
            stroke="#fff9ee"
            stroke-width="3.1"
            stroke-linecap="round"
          />
          <ellipse cx="222" cy="96" rx="5.6" ry="3.8" fill="#f48a87" opacity="0.47" />
          <ellipse
            cx="230"
            cy="90"
            rx="6.4"
            ry="5.5"
            fill="#f7a28f"
            stroke="#a85644"
            stroke-width="2"
          />
          <ellipse cx="228.6" cy="88.3" rx="1.7" ry="1.2" fill="#fff1e0" opacity="0.8" />
          <path
            d="M226 98C217 91 208 93 200 101C211 103 220 102 227 100Z"
            fill="#fffcf4"
            stroke="#c9a78a"
            stroke-width="1.7"
            stroke-linejoin="round"
          />
          <path
            d="M230 99C238 94 246 96 250 102C243 104 236 103 230 101Z"
            fill="#fffcf4"
            stroke="#c9a78a"
            stroke-width="1.7"
            stroke-linejoin="round"
          />
          <path
            d="M228 103C231 105 235 105 237 102"
            stroke="#8a4d3e"
            stroke-width="1.6"
            stroke-linecap="round"
          />

          <!-- Wind-swept cap, white fur brim and pom-pom. -->
          <path
            d="M187 66C177 55 165 42 154 39C166 27 186 24 202 30C218 36 223 51 222 65Z"
            fill="url(#ssCoat)"
            stroke="#7b1f2c"
            stroke-width="3.1"
            stroke-linejoin="round"
          />
          <circle cx="153" cy="40" r="8.4" fill="#fffaf2" stroke="#d0b69c" stroke-width="2.3" />
          <path
            d="M183 68C181 62 190 57 204 58C217 58 227 61 227 67C221 74 207 76 195 75C188 74 184 72 183 68Z"
            fill="#fffaf2"
            stroke="#d0b69c"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <path
            d="M191 67C198 68 206 69 214 68M196 71C202 72 207 72 212 71"
            stroke="#ead8c4"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </g>

        <!-- Reins arc between Santa's mitten and the reindeer's collar. -->
        <path
          d="M257 135C298 130 326 145 367 143C409 141 446 145 478 137"
          stroke="#642b24"
          stroke-width="2.7"
          stroke-linecap="round"
        />
        <path
          d="M258 133.6C298 128.8 326 143.6 367 141.8C409 139.8 446 143.8 477 135.8"
          stroke="#e6a65d"
          stroke-width="1"
          stroke-linecap="round"
          opacity="0.76"
        />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.santa-sleigh {
  line-height: 0;
  pointer-events: none;
}

.santa-sleigh__art {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  filter: drop-shadow(0 10px 8px rgb(43 24 16 / 22%));
  transform-origin: 50% 56%;
  animation: santa-bob 1.08s ease-in-out infinite alternate;
}

.santa-sleigh__team {
  transform-box: view-box;
  transform-origin: 430px 165px;
  animation: santa-prance 0.64s ease-in-out infinite alternate;
}

.santa-sleigh__leg {
  transform-box: view-box;
  transform-origin: var(--px) var(--py);
  animation: santa-gallop 0.64s ease-in-out var(--delay, 0s) infinite alternate;
}

.santa-sleigh__sack {
  transform-box: view-box;
  transform-origin: 135px 151px;
  animation: santa-sack-jiggle 1.08s ease-in-out infinite alternate;
}

.santa-sleigh__dust > * {
  transform-box: fill-box;
  transform-origin: center;
  animation: santa-dust 1.65s ease-in-out var(--delay, 0s) infinite alternate;
}

@keyframes santa-bob {
  from {
    transform: translateY(-3px) rotate(-0.65deg);
  }

  to {
    transform: translateY(3px) rotate(0.8deg);
  }
}

@keyframes santa-prance {
  from {
    transform: translate3d(0, -2.2px, 0) rotate(-1.25deg);
  }

  to {
    transform: translate3d(0, 1.8px, 0) rotate(1.15deg);
  }
}

@keyframes santa-gallop {
  from {
    transform: rotate(-23deg);
  }

  to {
    transform: rotate(25deg);
  }
}

@keyframes santa-sack-jiggle {
  from {
    transform: rotate(-2deg);
  }

  to {
    transform: rotate(2.3deg);
  }
}

@keyframes santa-dust {
  from {
    opacity: 0.18;
    transform: scale(0.45) rotate(0deg);
  }

  to {
    opacity: 1;
    transform: scale(1.18) rotate(42deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .santa-sleigh__art,
  .santa-sleigh__team,
  .santa-sleigh__leg,
  .santa-sleigh__sack,
  .santa-sleigh__dust > * {
    animation: none;
  }
}
</style>
