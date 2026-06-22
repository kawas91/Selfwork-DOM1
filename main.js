

let bColor = document.querySelector('#color')
let bBold = document.querySelector('#bold')
let bHide = document.querySelector('#hide')

let paragrafi = document.querySelectorAll('p')


bBold.addEventListener('click', () => {

    paragrafi.forEach((paragrafo) => {
        paragrafo.classList.toggle('grassetto')
    })
})

bHide.addEventListener('click', () => {

    paragrafi.forEach((paragrafo) => {
        paragrafo.classList.toggle('nascondi')
    })
})


bColor.addEventListener('click', () => {

    paragrafi.forEach((paragrafo) => {

        let r = Math.floor(Math.round(Math.random() * 255) + 1)
        let g = Math.floor(Math.round(Math.random() * 255) + 1)
        let b = Math.floor(Math.round(Math.random() * 255) + 1)

        paragrafo.style.color = `rgb(${r}, ${g}, ${b})`
    })
})
