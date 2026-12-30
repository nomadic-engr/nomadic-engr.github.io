(() => {
  const article = document.querySelector('main article')
  if (!article || !window.HTMLDialogElement) return
  const photos = [...article.querySelectorAll('figure img')]
  if (!photos.length) return
  const viewer = document.createElement('dialog')
  viewer.className = 'photo-viewer'
  viewer.setAttribute('aria-label', 'Travel photos')
  viewer.innerHTML = `<div class="photo-toolbar"><span aria-live="polite"></span><button aria-label="Close photos" autofocus>Close ×</button></div>
    <img alt=""><div class="photo-controls"><button aria-label="Previous photo">←</button><span></span><button aria-label="Next photo">→</button></div>`
  document.body.append(viewer)
  const [close,prev,next] = viewer.querySelectorAll('button')
  const [counter,caption] = viewer.querySelectorAll('span')
  const photo = viewer.querySelector('img')
  let index = 0
  function show(n) {
    index = (n + photos.length) % photos.length
    const item = photos[index]
    photo.src = item.dataset.full || item.src
    photo.alt = item.alt
    caption.textContent = item.closest('figure').querySelector('figcaption')?.textContent || (/ · \d+$/.test(item.alt) ? '' : item.alt)
    counter.textContent = (index + 1) + ' / ' + photos.length
    if (!viewer.open) viewer.showModal()
  }
  photo.onerror = () => {
    if (photo.src !== photos[index].src) photo.src = photos[index].src
  }
  const open = document.createElement('button')
  open.className = 'open-photos'
  open.textContent = 'View all ' + photos.length + ' photos'
  open.onclick = () => show(0)
  const title = article.querySelector('h1')
  const anchor = title?.nextElementSibling
  const row = document.createElement('div')
  row.className = 'photo-launch'
  row.append(open)
  if (title) (anchor?.matches('span, small, time') ? anchor : title).after(row)
  else photos[0].closest('figure').before(row)
  photos.forEach((img,i) => {
    img.tabIndex = 0
    img.setAttribute('role','button')
    img.setAttribute('aria-label','Enlarge photo ' + (i+1) + ' · ' + img.alt)
    img.onclick = () => show(i)
    img.onkeydown = e => {
      if (['Enter',' '].includes(e.key)) { e.preventDefault(); show(i) }
    }
  })
  close.onclick = () => viewer.close()
  prev.onclick = () => show(index-1)
  next.onclick = () => show(index+1)
  viewer.onkeydown = e => {
    if (e.key === 'ArrowRight') next.click()
    if (e.key === 'ArrowLeft') prev.click()
  }
  let start
  viewer.addEventListener('touchstart',e => { start = e.touches.length === 1 ? e.touches[0] : null },{passive:true})
  viewer.addEventListener('touchend',e => {
    if (!start || e.touches.length || window.visualViewport?.scale > 1) return
    const dx = e.changedTouches[0].clientX-start.clientX
    const dy = e.changedTouches[0].clientY-start.clientY
    if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5) show(index+(dx<0?1:-1))
    start=null
  })
})()
