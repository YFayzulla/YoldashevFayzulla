// Local portfolio commands only. Never execute the entered text.
const hero = document.querySelector('#hero')
const shell = document.querySelector('#shell')
const typed = document.querySelector('#typed')
const result = document.querySelector('#result')
const motion = document.querySelector('.motion')
const demos = ['cat stack.json', 'ls projects/', 'cat contact.txt']
const stack = {backend:'PHP, Laravel', frontend:'Vue.js, JS', cloud:'Docker, AWS'}
const commands = {
  stack() {
    const lines = JSON.stringify(stack, null, 2).split('\n')
    lines.forEach(line => {
      const row = document.createElement('div')
      const [key, value] = line.split(': ')
      row.textContent = key
      if (value) {
        const color = document.createElement('span')
        color.textContent = value
        row.append(': ',color)
      }
      result.append(row)
    })
  },
  projects() {
    work.querySelectorAll('article:nth-child(-n+3) h3').forEach((title,i) => {
      const link = document.createElement('a')
      link.href = '#portfolio'
      link.textContent = '0'+(i+1)+'  '+title.textContent
      link.onclick = e => {
        e.preventDefault()
        title.closest('article').querySelector('button').click()
      }
      result.append(link)
    })
    const all = document.createElement('a')
    all.href = '#portfolio'
    all.textContent = 'View all projects ↗'
    all.onclick = () => {
      if (!work.classList.contains('expanded')) more.click()
    }
    result.append(all)
  },
  contact() {
    for (const a of document.querySelectorAll('#contact a')) {
      if (a.matches('[href*="instagram"], [href*="linkedin"]')) continue
      const link = document.createElement('a')
      link.href = a.href
      link.textContent = a.textContent.trim() || a.title+' ↗'
      result.append(link)
    }
  },
  whoami() {
    result.textContent = 'Fayzulla Yoldashev\nSoftware Engineer\nKhorezm, Uzbekistan'
  },
  help() {
    result.append('Choose a command or type it below:')
    for (const name of ['stack','projects','contact','whoami']) {
      const button = document.createElement('button')
      button.textContent = name
      button.onclick = () => { run(name); shell.focus() }
      result.append(button)
    }
  }
}
function run(command) {
  typed.textContent = command
  result.replaceChildren()
  const name = ['stack','projects','contact'][demos.indexOf(command)] || command
  if (Object.hasOwn(commands,name)) commands[name]()
  else result.textContent = 'Unknown command. Try help.'
}
let index=0, timer, inView=false
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function cycle() {
  index=(index+1)%demos.length
  const command=demos[index]
  result.replaceChildren()
  let cursor=0
  function type() {
    typed.textContent=command.slice(0,++cursor)
    if (cursor < command.length) timer=setTimeout(type,70)
    else {
      run(command)
      timer=setTimeout(cycle,6000)
    }
  }
  type()
}
function update() {
  clearTimeout(timer)
  hero.classList.toggle('paused',paused || !inView)
  const label=paused?'Play animation':'Pause animation'
  motion.setAttribute('aria-label',label)
  motion.title=label
  motion.firstChild.className=paused?'bi bi-play-fill':'bi bi-pause-fill'
  if (!paused && inView) timer=setTimeout(cycle,6000)
}
function stop() {
  if (!paused) {
    paused=true
    if (!result.hasChildNodes()) run(demos[index])
    update()
  }
}
motion.onclick=()=>{
  if (!paused) stop()
  else {
    result.removeAttribute("aria-live")
    paused=false
    run(demos[index])
    update()
  }
}
shell.onfocus=stop
result.onfocusin=stop
shell.form.onsubmit=e=>{
  e.preventDefault()
  stop()
  result.setAttribute('aria-live','polite')
  run(shell.value.trim().toLowerCase() || 'help')
  shell.value=''
}
run(demos[index])
new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting
  update()
}).observe(hero)
