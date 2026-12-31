// NASA OpenAltimetry (girişsiz açık servis) → lazer_veri/<enlem>_<boylam>.json. İşleme sitedeki lazer.js ile aynıdır (dilim).
// YER="39.2455, 66.8961" verilirse yalnız o yer; verilmezse yerler.txt + daha önce istenen bütün yerler (yalnız yeni geçişler iner)
import fs from 'fs'; import path from 'path'; import {createRequire} from 'module';
const K = path.resolve(import.meta.dirname, '../..'), V = K + '/lazer_veri'; globalThis.window = globalThis; createRequire(import.meta.url)(K + '/lazer.js'); const Z = globalThis.LAZER, D = .02;
const bek = ms => new Promise(o => setTimeout(o, ms)); let ht = 0;
async function al(u) { for (let k = 0; k < 3; k++) try { const r = await fetch(u, {signal: AbortSignal.timeout(120000)}); if (r.ok) return await r.json(); if (r.status === 404 || r.status === 400) return []; throw new Error('HTTP ' + r.status); } catch (e) { console.log('  yeniden', String(e).slice(0, 90)); await bek(4000 * (k + 1)); } ht++; return null; }
const say = s => { const m = (s || '').match(/(-?\d{1,2}\.\d{1,8})\s*[, ]\s*(-?\d{1,3}\.\d{1,8})/); return m && Math.abs(+m[1]) < 86 && Math.abs(+m[2]) <= 180 ? [+(+m[1]).toFixed(4), +(+m[2]).toFixed(4)] : null; };
const eski = () => fs.readdirSync(V).filter(f => /^-?\d.*_.*\.json$/.test(f)).map(f => f.slice(0, -5).split('_').map(Number)); let Y;
if (process.env.YER !== undefined && process.env.YER !== '') { const y = say(process.env.YER); if (!y) { console.log('koordinat okunamadı'); process.exit(1); } Y = [y]; }
else { Y = fs.readFileSync(import.meta.dirname + '/yerler.txt', 'utf8').split('\n').filter(s => s[0] !== '#').map(say).filter(Boolean); for (const e of eski()) if (!Y.some(y => y[0] === e[0] && y[1] === e[1])) Y.push(e); }
for (const [la, lo] of Y) { const e = D / Math.cos(la * Math.PI / 180), ad = `${la}_${lo}`, dy = `${V}/${ad}.json`, q = v => v.toFixed(5); let E = {la, lo, d: D, G: []}; try { E = JSON.parse(fs.readFileSync(dy)); } catch {}
  let P = []; try { P = await Z.gecisler(la, lo); } catch (x) { console.log(ad, 'liste yok', x.message); ht++; continue; } const var_ = new Set(E.G.map(g => g.g + g.t)), S = P.filter(p => !var_.has(p.g + p.t)); console.log(ad, P.length, 'geçiş', S.length, 'yeni');
  await Promise.all([0, 1, 2].map(async () => { while (S.length) { const p = S.shift(), j = await al(`https://openaltimetry.earthdatacloud.nasa.gov/data/api/icesat2/atl03?date=${p.g}&minx=${q(lo - e)}&miny=${q(la - D)}&maxx=${q(lo + e)}&maxy=${q(la + D)}&trackId=${p.t}&client=portal&outputFormat=json&photonConfidence=high&photonConfidence=medium`); if (!Array.isArray(j)) continue; const I = {}; let n = 0;
      for (const b of j) { const F = (b.series || []).filter(s => /^(high|medium)$/i.test(s.name)).flatMap(s => s.data || []).filter(r => Math.abs(r[0] - la) <= D && Math.abs(r[1] - lo) <= e).map(r => [r[0], r[1], r[2], 0]); if (F.length < 40) continue; n += F.length; const o = Z.dilim(F, true); if (o.length > 5) I[b.beam_name] = o; }
      E.G.push({g: p.g, t: p.t, n, I}); console.log(' ', p.g, p.t, n, 'ışın', Object.entries(I).map(x => x[0] + ':' + x[1].length).join(' ')); await bek(300); } }));
  E.G.sort((x, y) => x.g < y.g ? 1 : -1); fs.writeFileSync(dy, JSON.stringify(E)); }
console.log('hata', ht);
