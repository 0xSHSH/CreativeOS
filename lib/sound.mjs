// Additive bell and bass score. Signed mono PCM.
export function score(seconds = 15, root = 110, tempo = 0.625) {
  const sr = 24000,
    n = seconds * sr,
    bytes = new ArrayBuffer(44 + 2 * n),
    v = new DataView(bytes);
  function tag(i, s) {
    for (const c of s) v.setUint8(i++, c.charCodeAt(0));
  }
  function u(i, x) {
    v.setUint32(i, x, true);
  }
  tag(0, "RIFF");
  u(4, 36 + 2 * n);
  tag(8, "WAVEfmt ");
  u(16, 16);
  u(20, 65537);
  u(24, sr);
  u(28, sr * 2);
  u(32, 1048578);
  tag(36, "data");
  u(40, 2 * n);
  for (let i = 0; i < n; i++) {
    const t = i / sr,
      b = Math.floor(t / tempo),
      d = t - b * tempo;
    let a = 0;
    for (let j = 0; j < 4 && b >= j; j++) {
      const age = d + j * tempo,
        k = [0, 7, 14, 15, 12, 19, 10, 7, 3, 10, 15, 19, 22, 14, 12, 7][
          (b - j) % 16
        ];
      const f = root * 2 ** (k / 12) * Math.PI * 2 * 2;
      a +=
        (Math.sin(f * age) + 0.18 * Math.sin(f * 2.002 * age)) *
        Math.min(1, age * 42) *
        Math.exp(-age * 2.7);
    }
    const beat = t % (4 * tempo);
    a +=
      0.75 *
      Math.sin(Math.PI * root * t) *
      Math.min(1, beat * 9) *
      Math.exp(-beat * 0.95);
    v.setInt16(
      44 + 2 * i,
      Math.tanh(a * 0.53) * 26000 * Math.min(1, t * 3, (seconds - t) / 1.1),
      true,
    );
  }
  return new Uint8Array(bytes);
}
