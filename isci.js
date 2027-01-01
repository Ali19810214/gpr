/* ⚙ İŞÇİ (s344): ağır hesaplar ekranı dondurmasın diye ayrı iş parçacığında yapılır. yerli.js çağırır. */
self.window = self; self.document = {createElement: () => ({}), head: {appendChild() {}}};
const v = new URL(self.location.href).search; importScripts("mezar.js" + v, "agac.js" + v, "kazi_iz.js" + v, "yerli.js" + v);
self.onmessage = async e => { const {no, is, a} = e.data; try { const r = await self.YERLI.is[is](...a), t = []; for (const q of Object.values(r || {})) if (q && q.buffer) t.push(q.buffer); self.postMessage({no, r}, t); } catch (x) { self.postMessage({no, hata: x.message}); } };
