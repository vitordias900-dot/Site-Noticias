const dataAtual = document.querySelector('#data-atual')

if (dataAtual) {
    const hoje = new Date()
    dataAtual.textContent = hoje.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    })
}

const anoAtual = document.querySelector('#ano-atual')

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear()
}

const paginaAtual = document.body.className.trim()
const linkAtual = document.querySelector(`#navegacao a#${paginaAtual}`)

if (linkAtual) {
    linkAtual.setAttribute('aria-current', 'page')
}

document.querySelectorAll('form').forEach((formulario) => {
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault()

        const feedback = formulario.querySelector('.newsletter-feedback')

        if (feedback) {
            feedback.textContent = 'Cadastro recebido. Obrigado por acompanhar o Notícias Cidade!'
        }

        formulario.reset()
    })
})
