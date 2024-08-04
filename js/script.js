$('.drawer-icon').on('click',function(e){
  e.preventDefault();
  
  $('.drawer-icon').toggleClass('is-active');
  $('.drawer-content').toggleClass('is-active');
  $('.drawer-background').toggleClass('is-active');

  return false;
  
});

 const swiper = new Swiper('.swiper', {
  // Optional parameters
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:'true',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

new WOW().init();

$('a[href^="#"]').on('click',function(){
  var header = $('.header').innerHeight();
  var id = $(this).attr('href');
  var position = 0;
  if(id != '#'){
  var position = $(id).offset().top - header;
  }
  console.log(id);
  console.log(position);

  $('html,body').animate({
    scrollTop:position
  },
  300);
});

$(window).on('scroll', function(){
if(100 < $(this).scrollTop()){
$('.to-top').addClass('is-show');
}else{
  $('.to-top').removeClass('is-show');
}
});

$('.nav__list .nav__list__item').on('click',function(){
  $('.nav__list .nav__list__item').removeClass('is-active');
  $(this).addClass('is-active');
});

$('.qa__box__q').on('click', function(){
  $(this).next().slideToggle();
  $(this).children('.qa__box__icon').toggleClass('is-open');
});

$('.js-close-button').on('click', function(e){
  e.preventDefault();
  var target = $(this).data('target');
  $(target).hide();
});
$('.js-open-button').on('click', function(e){
  e.preventDefault();
  var target = $(this).data('target');
  $(target).show();
});