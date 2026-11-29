import { site } from '@/data/site'

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s))
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

/* En-tête : fond plein après le hero + menu mobile */
const header = $('#site-header')!
const onScroll = () => header.setAttribute('data-solid', String(window.scrollY > 24))
onScroll()
window.addEventListener('scroll', onScroll, { passive: true })

const toggle = $<HTMLButtonElement>('#nav-toggle')!
const mobileNav = $('#mobile-nav')!
const setNav = (open: boolean) => {
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu')
  mobileNav.classList.toggle('hidden', !open)
  $('#icon-open')!.classList.toggle('hidden', open)
  $('#icon-close')!.classList.toggle('hidden', !open)
  header.setAttribute('data-solid', String(open || window.scrollY > 24))
}
toggle.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'))
$$('a', mobileNav).forEach(a => a.addEventListener('click', () => setNav(false)))
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setNav(false)
    toggle.focus()
  }
})

/* Révélation au scroll */
const io = new IntersectionObserver(
  entries => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible')
        io.unobserve(e.target)
      }
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
)
$$('.reveal').forEach(el => io.observe(el))

/* Compteurs : la valeur finale est déjà dans le HTML, on l'anime à l'apparition */
if (!reduced) {
  const cio = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        cio.unobserve(e.target)
        const el = e.target as HTMLElement
        const target = parseInt(el.dataset.count!, 10)
        if (Number.isNaN(target)) continue
        const t0 = performance.now()
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / 1100)
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))))
          if (k < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    },
    { threshold: 0.6 }
  )
  $$('[data-count]').forEach(el => cio.observe(el))
}

/* Parallaxe léger (désactivé avec prefers-reduced-motion) */
if (!reduced) {
  const layers = $$('[data-parallax]')
  let ticking = false
  const update = () => {
    ticking = false
    const vh = innerHeight
    for (const el of layers) {
      const r = el.parentElement!.getBoundingClientRect()
      if (r.bottom < -100 || r.top > vh + 100) continue
      const speed = Number(el.dataset.speed || 0.1)
      const center = r.top + r.height / 2 - vh / 2
      const y = Math.max(-60, Math.min(60, -center * speed))
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
    }
  }
  addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    },
    { passive: true }
  )
  update()
}

/* Statut ouvert / fermé (heure de Lausanne) et jour courant */
const dayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
const toMin = (s: string) => {
  const [h, m] = s.split(':').map(Number)
  return h * 60 + m
}
const label = (t: string) => t.replace(':00', 'h').replace(':', 'h').replace('24h', '00h')
function zurichNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date())
  const get = (t: string) => parts.find(p => p.type === t)?.value ?? ''
  const idx = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday'))
  return { day: idx, minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute')) }
}
export function computeStatus(day: number, minutes: number) {
  const today = site.hours[day].slots
  for (const [a, b] of today) {
    if (minutes >= toMin(a) && minutes < toMin(b)) return { open: true, text: `Ouvert · jusqu’à ${label(b)}` }
  }
  for (const [a] of today) {
    if (minutes < toMin(a)) return { open: false, text: `Fermé · ouvre à ${label(a)}` }
  }
  for (let k = 1; k <= 7; k++) {
    const d = (day + k) % 7
    const first = site.hours[d].slots[0]
    if (first) return { open: false, text: `Fermé · ouvre ${k === 1 ? 'demain' : dayNames[d].toLowerCase()} à ${label(first[0])}` }
  }
  return { open: false, text: 'Fermé' }
}
const now = zurichNow()
const status = computeStatus(now.day, now.minutes)
$$('#open-text').forEach(el => (el.textContent = status.text))
$$('#open-dot').forEach(el => {
  el.className = `size-2.5 rounded-full ${status.open ? 'bg-emerald-400' : 'bg-amber'}`
})
$(`#hours-table tr[data-day="${now.day}"]`)?.setAttribute('data-today', 'true')

/* Carte : filtre par catégorie, recherche et prix maximum */
const chips = $$<HTMLButtonElement>('[data-filter]')
const cats = $$('.menu-cat')
const search = $<HTMLInputElement>('#menu-search')!
const priceSel = $<HTMLSelectElement>('#menu-price')!
const empty = $('#menu-empty')!
const count = $('#menu-count')!
const resetBtn = $<HTMLButtonElement>('#menu-reset')!
let filter = 'all'
let initialised = false

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
function replay(nodes: Element[], cls: string) {
  if (reduced) return
  nodes.forEach((n, k) => {
    ;(n as HTMLElement).style.setProperty('--k', String(k))
    n.classList.remove(cls)
  })
  void document.body.offsetWidth
  nodes.forEach(n => n.classList.add(cls))
}
function applyMenu() {
  const q = norm(search.value.trim())
  const max = Number(priceSel.value)
  let visibleItems = 0
  for (const cat of cats) {
    const inFilter = filter === 'all' || filter === cat.dataset.cat
    let hits = 0
    $$('.menu-item', cat).forEach(item => {
      const match = (q === '' || (item.dataset.search ?? '').includes(q)) && (max === 0 || Number(item.dataset.price) <= max)
      item.classList.toggle('hidden', !match)
      if (match) hits++
    })
    const show = inFilter && hits > 0
    cat.classList.toggle('hidden', !show)
    if (show) visibleItems += hits
  }
  empty.classList.toggle('hidden', visibleItems > 0)
  count.textContent = visibleItems === 0 ? 'Aucun résultat' : `${visibleItems} article${visibleItems > 1 ? 's' : ''} affiché${visibleItems > 1 ? 's' : ''}`
  const dirty = filter !== 'all' || q !== '' || max !== 0
  resetBtn.classList.toggle('hidden', !dirty)
  resetBtn.classList.toggle('md:inline-flex', dirty)
}
function setFilter(f: string) {
  filter = f
  chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === f)))
  applyMenu()
  if (initialised) replay(cats.filter(c => !c.classList.contains('hidden')), 'is-entering')
}
function resetMenu() {
  search.value = ''
  priceSel.value = '0'
  setFilter('all')
}
chips.forEach(c => c.addEventListener('click', () => setFilter(c.dataset.filter!)))
search.addEventListener('input', applyMenu)
priceSel.addEventListener('change', applyMenu)
resetBtn.addEventListener('click', resetMenu)
$('#menu-empty-reset')?.addEventListener('click', resetMenu)
$$<HTMLAnchorElement>('[data-open-cat]').forEach(a => a.addEventListener('click', () => { search.value = ''; priceSel.value = '0'; setFilter(a.dataset.openCat!) }))
setFilter('all')
initialised = true

/* Galerie : filtre, « voir tout » et visionneuse (dialog natif) */
const gfilters = $$<HTMLButtonElement>('[data-gfilter]')
const gitems = $$('.gallery-item')
const more = $<HTMLButtonElement>('#gallery-more')!
let expanded = false
let gcat = 'all'
function applyGallery() {
  let shown = 0
  let hiddenByLimit = 0
  gitems.forEach(i => {
    const inCat = gcat === 'all' || i.dataset.category === gcat
    const isExtra = i.dataset.extra === 'true'
    const visible = inCat && (expanded || gcat !== 'all' || !isExtra)
    i.classList.toggle('hidden', !visible)
    if (visible) shown++
    if (inCat && !visible) hiddenByLimit++
  })
  more.classList.toggle('hidden', hiddenByLimit === 0)
  $('#gallery-total')!.textContent = String(hiddenByLimit + shown)
}
gfilters.forEach(b =>
  b.addEventListener('click', () => {
    gcat = b.dataset.gfilter!
    gfilters.forEach(x => x.setAttribute('aria-pressed', String(x === b)))
    applyGallery()
    replay(gitems.filter(i => !i.classList.contains('hidden')), 'is-entering')
  })
)
more.addEventListener('click', () => {
  expanded = true
  applyGallery()
  replay(gitems.filter(i => i.dataset.extra === 'true' && !i.classList.contains('hidden')), 'is-entering')
})
applyGallery()

const dlg = $<HTMLDialogElement>('#lightbox')!
const img = $<HTMLImageElement>('#lb-img')!
const cap = $('#lb-caption')!
let current = 0
const visibleButtons = () => $$<HTMLButtonElement>('.gallery-item:not(.hidden) button')
function show(i: number) {
  const list = visibleButtons()
  current = (i + list.length) % list.length
  const b = list[current]
  const thumb = b.querySelector('img')
  img.width = Number(b.dataset.w) || 1600
  img.height = Number(b.dataset.h) || 1200
  img.alt = b.dataset.alt!
  cap.textContent = `${b.dataset.alt} (${current + 1}/${list.length})`
  const full = b.dataset.full!
  img.style.filter = 'blur(8px)'
  if (thumb?.currentSrc) img.src = thumb.currentSrc
  const hi = new Image()
  hi.onload = () => {
    if (b !== visibleButtons()[current]) return
    img.src = full
    img.style.filter = 'none'
  }
  hi.onerror = () => {
    img.style.filter = 'none'
    cap.textContent = `${b.dataset.alt} (image indisponible)`
  }
  hi.src = full
}
$$<HTMLButtonElement>('.gallery-item button').forEach(b =>
  b.addEventListener('click', () => {
    const list = visibleButtons()
    dlg.showModal()
    show(list.indexOf(b))
  })
)
$('#lb-close')!.addEventListener('click', () => dlg.close())
$('#lb-prev')!.addEventListener('click', () => show(current - 1))
$('#lb-next')!.addEventListener('click', () => show(current + 1))
dlg.addEventListener('click', e => {
  if (e.target === dlg) dlg.close()
})
dlg.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(current - 1)
  if (e.key === 'ArrowRight') show(current + 1)
})
let touchX = 0
dlg.addEventListener('touchstart', e => (touchX = e.changedTouches[0].clientX), { passive: true })
dlg.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 60) show(current + (dx < 0 ? 1 : -1))
})

/* Résilience : une image qui échoue est rechargée une fois, sinon sa vignette est retirée */
document.addEventListener(
  'error',
  e => {
    const el = e.target
    if (!(el instanceof HTMLImageElement) || el.id === 'lb-img') return
    if (!el.dataset.retried) {
      el.dataset.retried = '1'
      const src = el.currentSrc || el.src
      el.removeAttribute('srcset')
      el.src = src + (src.includes('?') ? '&' : '?') + 'r=1'
    } else {
      el.closest('.gallery-item')?.classList.add('hidden')
    }
  },
  true
)
