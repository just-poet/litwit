const menu = document.querySelector('#menu')
const links = document.querySelector('#links')
function toggleMenu(open) {
  links.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? '×' : '☰'
}
menu.onclick = () => toggleMenu(!links.classList.contains('open'))
document.querySelector('nav').addEventListener('click', event => {
  if (event.target.closest('a')) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false)
})

const sky = document.querySelector('.sky')
for (let i = 0; i < 64; i++) {
  const star = document.createElement('b')
  star.textContent = i % 5 ? '·' : '✦'
  star.style.left = Math.random()*100 + '%'
  star.style.top = Math.random()*96 + '%'
  star.style.animationDelay = -Math.random()*8 + 's'
  star.style.fontSize = 8 + Math.random()*13 + 'px'
  sky.append(star)
}

const modal = document.querySelector('dialog')
const full = modal.querySelector('img')
modal.onclick = event => {
  if (event.target !== full) modal.close()
}
const departments = [
  ['51','The Core','Nandini Sah, Elina Sanjeev Pande, Sahib Singh Bhogal, Vedant Abhay Parandekar, Akshit Kumar'],
  ['51-1','Graphics','Nairit Choudhury, Anwesha, Tanvi Choudhary, Jyotsna Singh, Japleen Khanna'],
  ['51-2','Operations','Minisha Sharma, Mayank, Pratishtha Pandit, Nishti, Aadya Trivedi, Mishthi Sharma'],
  ['52','Outreach','Garima Dua, Sana Das, Mihir Raj Malhotra, Hanshika, Jasmeet Kaur'],
  ['52-1','Social Media','Unnati Gupta, Bhavya Jha, Sanvee Kapoor'],
  ['52-2','Partnership','Pulkit Agrawal']
]
for (const [file,title,names] of departments) {
  const button = document.createElement('button')
  const poster = new Image()
  poster.src = file + '.webp'
  poster.alt = names
  button.append(poster,title + ' ↗')
  button.onclick = () => {
    full.src = poster.src
    full.alt = title + ' — ' + names
    modal.showModal()
  }
  document.querySelector('#posters').append(button)
}
