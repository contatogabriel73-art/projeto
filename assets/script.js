function toggleMode() {
  const html = document.documentElement
  
  // 1. Troca o tema (Light / Dark)
  // O comando correto é .toggle (tudo minúsculo)
  html.classList.toggle('light')
  
  // 2. Pega a tag da imagem
  const img = document.querySelector("#profile img")

  // 3. Substitui a imagem dependendo do tema
  if (html.classList.contains('light')) {
    // Se tiver em modo light, usa a imagem clara
    img.setAttribute('src', './assets/credo-light.png')
  } else {
    // Se tiver sem modo light (modo normal), usa a imagem normal
    img.setAttribute('src', './assets/credo.png')
  }
}
