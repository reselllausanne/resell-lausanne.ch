import { site } from '@/data/site'

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s))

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
$$('.reveal, .reveal-mask, .title-reveal').forEach(el => io.observe(el))

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

/* Compteurs : la valeur finale est déjà dans le HTML (aucun décalage), on l'anime à l'apparition */
if (!reduced) {
  const cio = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        cio.unobserve(e.target)
        const el = e.target as HTMLElement
        const final = el.dataset.count!
        const target = parseInt(final, 10)
        const suffix = final.replace(/^\d+/, '')
        if (Number.isNaN(target) || suffix.includes('/')) continue
        const t0 = performance.now()
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / 1100)
          el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + suffix
          if (k < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    },
    { threshold: 0.6 }
  )
  $$('[data-count]').forEach(el => cio.observe(el))
}

/* Résilience : une image qui échoue est rechargée une fois, sinon retirée proprement */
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

/* Statut ouvert / fermé (heure de Lausanne) et jour courant */
const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date())
const get = (t: string) => parts.find(p => p.type === t)?.value ?? ''
const wd = get('weekday')
const minutes = (Number(get('hour')) % 24) * 60 + Number(get('minute'))
const slot = wd === 'Sat' ? 1 : wd === 'Sun' ? 2 : 0
const toMin = (s: string) => {
  const [h, m] = s.split(':').map(Number)
  return h * 60 + m
}
const today = site.hours[slot]
const isOpen = minutes >= toMin(today.open) && minutes < toMin(today.close)
const dot = $('#open-dot')
const text = $('#open-text')
if (dot && text) {
  dot.className = `size-2 rounded-full ${isOpen ? 'bg-emerald-400' : 'bg-amber-400'}`
  text.textContent = isOpen ? `Ouvert aujourd’hui jusqu’à ${today.close.replace(':00', 'h').replace(':', 'h')}` : `Fermé · ouvre à ${today.open.replace(':00', 'h').replace(':', 'h')}`
}
$(`#hours-table tr[data-slot="${slot}"]`)?.setAttribute('data-today', 'true')
$(`#hours-table tr[data-slot="${slot}"] th`)?.setAttribute('data-today', 'true')

/* Carte : filtre par catégorie + recherche */
const chips = $$<HTMLButtonElement>('[data-filter]')
const cats = $$('.menu-cat')
const search = $<HTMLInputElement>('#menu-search')!
const empty = $('#menu-empty')!
let filter = 'all'
let initialised = false
const foodIds = new Set(cats.map(c => c.dataset.cat).filter(id => id !== 'vins' && id !== 'midi'))

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
function applyMenu() {
  const q = norm(search.value.trim())
  let visibleCats = 0
  for (const cat of cats) {
    const id = cat.dataset.cat!
    const inFilter = filter === 'all' ? foodIds.has(id) || q !== '' : filter === id
    let hits = 0
    $$('.menu-item', cat).forEach(item => {
      const match = q === '' || norm(item.dataset.search ?? '').includes(q)
      item.classList.toggle('hidden', !match)
      if (match) hits++
    })
    $$('.menu-group', cat).forEach(g => g.classList.toggle('hidden', $$('.menu-item', g).every(i => i.classList.contains('hidden'))))
    const show = inFilter && hits > 0
    cat.classList.toggle('hidden', !show)
    if (show) visibleCats++
  }
  empty.classList.toggle('hidden', visibleCats > 0)
}
function replay(nodes: Element[], cls: string) {
  if (reduced) return
  nodes.forEach((n, k) => {
    ;(n as HTMLElement).style.setProperty('--k', String(k))
    n.classList.remove(cls)
  })
  void document.body.offsetWidth
  nodes.forEach(n => n.classList.add(cls))
}
function setFilter(f: string) {
  filter = f
  chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === f)))
  applyMenu()
  if (initialised) replay(cats.filter(c => !c.classList.contains('hidden')), 'is-entering')
}
chips.forEach(c => c.addEventListener('click', () => setFilter(c.dataset.filter!)))
search.addEventListener('input', applyMenu)
$$<HTMLAnchorElement>('[data-open-cat]').forEach(a => a.addEventListener('click', () => setFilter(a.dataset.openCat!)))
setFilter('all')
initialised = true

/* Galerie : filtre + visionneuse (dialog natif) */
const gfilters = $$<HTMLButtonElement>('[data-gfilter]')
const gitems = $$('.gallery-item')
gfilters.forEach(b =>
  b.addEventListener('click', () => {
    const f = b.dataset.gfilter!
    gfilters.forEach(x => x.setAttribute('aria-pressed', String(x === b)))
    gitems.forEach(i => i.classList.toggle('hidden', f !== 'all' && i.dataset.category !== f))
    replay(gitems.filter(i => !i.classList.contains('hidden')), 'is-entering')
  })
)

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
  // Flou progressif : la vignette (déjà en cache) s'affiche tout de suite, puis la version complète la remplace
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
