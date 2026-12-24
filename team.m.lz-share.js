
var QRM = (function () {
  var ECC_M = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26], BLK_M = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5];   // 버전별 블록당 정정 바이트 수 · 블록 수 (M)
  function cap(v) { var n = (16 * v + 128) * v + 64; if (v >= 2) { var a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; } return Math.floor(n / 8); }   // 데이터+정정 바이트 전체
  function mul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; }
  function divisor(d) { var r = []; for (var i = 0; i < d - 1; i++) r.push(0); r.push(1); var root = 1; for (var i = 0; i < d; i++) { for (var j = 0; j < r.length; j++) { r[j] = mul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; }
  function rem(data, div) { var r = div.map(function () { return 0; }); data.forEach(function (b) { var f = b ^ r.shift(); r.push(0); div.forEach(function (c, i) { r[i] ^= mul(c, f); }); }); return r; }
  function align(v) { if (v === 1) return []; var n = Math.floor(v / 7) + 2, step = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2, r = [6]; for (var p = v * 4 + 10; r.length < n; p -= step) r.splice(1, 0, p); return r; }
  function make(text) {
    var bytes = []; var u = unescape(encodeURIComponent(String(text))); for (var i = 0; i < u.length; i++) bytes.push(u.charCodeAt(i));
    var v = 1, dataCap; for (; v <= 10; v++) { dataCap = cap(v) - ECC_M[v - 1] * BLK_M[v - 1]; if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= dataCap * 8) break; } if (v > 10) return null;
    var bits = [], put = function (val, n) { for (var i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, dataCap * 8 - bits.length)); put(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < dataCap * 8; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; data.push(b); }
    var nb = BLK_M[v - 1], ec = ECC_M[v - 1], raw = cap(v), shortLen = Math.floor(raw / nb), nShort = nb - raw % nb, div = divisor(ec), blocks = [];
    for (var i = 0, k = 0; i < nb; i++) { var len = shortLen - ec + (i < nShort ? 0 : 1), d = data.slice(k, k + len); k += len; var e = rem(d, div); if (i < nShort) d.push(0); blocks.push(d.concat(e)); }
    var all = []; for (var i = 0; i < blocks[0].length; i++) blocks.forEach(function (bl, j) { if (i !== shortLen - ec || j >= nShort) all.push(bl[i]); });
    var size = v * 4 + 17, M = [], F = []; for (var i = 0; i < size; i++) { M.push(new Array(size).fill(false)); F.push(new Array(size).fill(false)); }
    var set = function (x, y, d) { M[y][x] = d; F[y][x] = true; };
    for (var i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(function (c) { for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) { var dist = Math.max(Math.abs(dx), Math.abs(dy)), x = c[0] + dx, y = c[1] + dy; if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, dist !== 2 && dist !== 4); } });
    var al = align(v); al.forEach(function (a, i) { al.forEach(function (b, j) { if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) return; for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }); });
    var fmt = function (mask) { var d = (0 << 3) | mask, r = d; for (var i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); var b = ((d << 10) | r) ^ 0x5412;   // M = 00
      for (var i = 0; i <= 5; i++) set(8, i, ((b >>> i) & 1) === 1); set(8, 7, ((b >>> 6) & 1) === 1); set(8, 8, ((b >>> 7) & 1) === 1); set(7, 8, ((b >>> 8) & 1) === 1);
      for (var i = 9; i < 15; i++) set(14 - i, 8, ((b >>> i) & 1) === 1); for (var i = 0; i < 8; i++) set(size - 1 - i, 8, ((b >>> i) & 1) === 1); for (var i = 8; i < 15; i++) set(8, size - 15 + i, ((b >>> i) & 1) === 1); set(8, size - 8, true); };
    fmt(0);
    if (v >= 7) { var r = v; for (var i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); var bb = (v << 12) | r; for (var i = 0; i < 18; i++) { var bt = ((bb >>> i) & 1) === 1, a = size - 11 + i % 3, b2 = Math.floor(i / 3); set(a, b2, bt); set(b2, a, bt); } }
    var i2 = 0; for (var right = size - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (var vert = 0; vert < size; vert++) for (var j = 0; j < 2; j++) { var x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert; if (!F[y][x] && i2 < all.length * 8) { M[y][x] = ((all[i2 >>> 3] >>> (7 - (i2 & 7))) & 1) === 1; i2++; } } }
    var maskFn = [function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; }, function (x, y) { return x % 3 === 0; }, function (x, y) { return (x + y) % 3 === 0; }, function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; }, function (x, y) { return x * y % 2 + x * y % 3 === 0; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }];
    var apply = function (m) { for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (!F[y][x] && maskFn[m](x, y)) M[y][x] = !M[y][x]; };
    var penalty = function () { var p = 0, dark = 0; for (var y = 0; y < size; y++) { for (var x = 0; x < size; x++) { if (M[y][x]) dark++; if (x < size - 1 && y < size - 1 && M[y][x] === M[y][x + 1] && M[y][x] === M[y + 1][x] && M[y][x] === M[y + 1][x + 1]) p += 3; } }
      for (var t = 0; t < 2; t++) for (var a = 0; a < size; a++) { var run = 1; for (var b = 1; b < size; b++) { var c1 = t ? M[b][a] : M[a][b], c0 = t ? M[b - 1][a] : M[a][b - 1]; if (c1 === c0) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
      return p + Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10; };
    var best = 0, bestP = 1e9; for (var m = 0; m < 8; m++) { apply(m); fmt(m); var pp = penalty(); if (pp < bestP) { bestP = pp; best = m; } apply(m); }
    apply(best); fmt(best); return M;
  }
  function svg(text, px) { var M = make(text); if (!M) return ''; var n = M.length, q = 4, s = n + q * 2, d = ''; for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (M[y][x]) d += 'M' + (x + q) + ',' + (y + q) + 'h1v1h-1z'; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + s + ' ' + s + '" width="' + (px || 200) + '" height="' + (px || 200) + '" shape-rendering="crispEdges" role="img" aria-label="QR 코드"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>'; }
  return { make: make, svg: svg };
})();
var SHARE_URL = 'https://aisc.company', SHARE_PLAY = '';   // 플레이 스토어 주소는 소유자가 등록 후 넣어요 (비어 있으면 갤럭시 줄은 사파리·크롬 안내만)
function shareText() { return '시설관리 업무앱 시설ERP를 써 보세요.\n' + SHARE_URL + '\n' + (SHARE_PLAY ? '갤럭시: 플레이 스토어에서 시설ERP (' + SHARE_PLAY + ')\n' : '갤럭시: 크롬에서 위 주소를 열어요\n') + '아이폰: 사파리에서 위 주소를 열고 공유 → 홈 화면에 추가'; }
function shareOpen() {
  var S = typeof phSheet === 'function' ? phSheet : mOpen;
  S('<div style="font-size:17px;font-weight:700;color:var(--tx)">동료에게 알리기</div><div style="font-size:12.5px;color:var(--mu,#535d6b);margin-top:4px">주소나 QR을 보여 주면 돼요. 내 현장 링크가 아니라 앱 소개 주소예요.</div>' +
    '<div style="display:flex;justify-content:center;margin:16px 0"><div style="background:#fff;padding:8px;border-radius:12px;border:1px solid var(--ln)">' + QRM.svg(SHARE_URL, 200) + '</div></div>' +
    '<div style="text-align:center;font-size:17px;font-weight:700;color:var(--tx)">aisc.company</div>' +
    '<div style="border:1px solid var(--ln);border-radius:12px;padding:12px;margin-top:12px;font-size:14px;line-height:1.6;color:var(--tx);white-space:pre-line">' + shareText().replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</div>' +
    '<div style="display:flex;gap:8px;margin-top:24px"><button type="button" class="m" style="flex:1;min-height:48px" onclick="shareCopy()">글 복사</button><button type="button" class="b" style="flex:1;min-height:48px" onclick="shareSend()">보내기</button></div>');
}
function shareCopy() { try { navigator.clipboard.writeText(shareText()).then(function () { toast('복사했어요'); }); } catch (e) { toast('복사하지 못했어요'); } }
function shareSend() { var t = shareText(); try { if (navigator.share) { navigator.share({ title: '시설ERP', text: t }).catch(function () {}); return; } } catch (e) {} try { if (window.FacAndroid && FacAndroid.shareTo && FacAndroid.shareTo('', t, '')) return; } catch (e) {} shareCopy(); }

;__lzDone("share");