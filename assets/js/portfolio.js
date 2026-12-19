const nav = document.querySelector('nav')
const toggle = document.querySelector('.toggle')
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
  toggle.firstChild.className = open ? 'bi bi-x-lg' : 'bi bi-list'
}
toggle.onclick = () => setMenu(!nav.classList.contains('open'))
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    toggle.focus()
  }
})
const links = [...nav.querySelectorAll('a')]
const sections = [...links.map(link => document.querySelector(link.hash)), document.querySelector('#contact')]
function highlight() {
  const current = sections.findLast(section => section.getBoundingClientRect().top < innerHeight * .36)
  links.forEach(link => {
    if (link.hash === '#' + current?.id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', highlight, {passive:true})
highlight()

const more = document.querySelector('.more')
const work = document.querySelector('#work')
const original = more.innerHTML
more.onclick = () => {
  const expanded = work.classList.toggle('expanded')
  more.setAttribute('aria-expanded', String(expanded))
  more.innerHTML = expanded ? 'Show fewer projects <i class="bi bi-dash-lg"></i>' : original
  if (expanded) work.children[3].querySelector('button').focus({preventScroll:true})
  else document.querySelector('#portfolio').scrollIntoView()
}
const dialog = document.querySelector('dialog')
const photo = dialog.querySelector('img')
document.querySelectorAll('.preview').forEach(button => {
  button.onclick = () => {
    const img = button.querySelector('img')
    photo.src = img.src
    photo.alt = img.alt
    const info = button.parentElement.querySelector('h3')
    dialog.querySelector('div').textContent = info ? info.textContent : img.alt
    dialog.showModal()
  }
})
dialog.onclick = e => {
  if (e.target === dialog || e.target.closest('button')) dialog.close()
}
