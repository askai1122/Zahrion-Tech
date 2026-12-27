// Run AFTER deploying: node scripts/indexnow.mjs
// Notifies Bing, Yandex, Seznam, Naver etc. (not Google) of every URL in the sitemap.
import fs from 'node:fs'
const KEY = '9f2b9af4214a4f2087ad1858de07ee15'
const HOST = 'zahriontech.com'
const files = fs.readdirSync('dist').filter(f => /^sitemap.*\.xml$/.test(f) && f !== 'sitemap.xml')
const urls = files.flatMap(f => [...fs.readFileSync('dist/' + f, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]))
const unique = [...new Set(urls)]
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: 'https://' + HOST + '/' + KEY + '.txt', urlList: unique.slice(0, 9000) }),
})
console.log('IndexNow submitted', unique.length, 'URLs, status', res.status)
