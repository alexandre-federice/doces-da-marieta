document.addEventListener('DOMContentLoaded', () => {
  // Inicializa o Swiper quando o conteúdo do DOM estiver completamente carregado.
  const swiper = new Swiper('.swiper', {
    // effect: 'slide' é o efeito de transição padrão, onde os slides
    // simplesmente deslizam para o lado.
    effect: 'slide',

    // grabCursor: true muda o cursor para um ícone de "mão" sobre o carrossel,
    // indicando que ele pode ser arrastado.
    grabCursor: true,

    // centeredSlides: true garante que o slide ativo fique sempre no centro
    // do contêiner do carrossel.
    centeredSlides: true,

    // slidesPerView: 3 define que 3 slides estarão visíveis ao mesmo tempo.
    slidesPerView: 3,

    // loop: true permite que o carrossel volte ao primeiro slide após chegar
    // ao último, criando um ciclo infinito.
    loop: true,

    // navigation é um objeto para configurar os botões de navegação (setas).
    navigation: {
      // nextEl aponta para o seletor CSS do botão "próximo".
      nextEl: '.swiper-button-next',
      // prevEl aponta para o seletor CSS do botão "anterior".
      prevEl: '.swiper-button-prev',
    },
  });
});