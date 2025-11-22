console.log('Starbucks JS Loaded');

// --- [검색창 제어] ---
const searchEl = document.querySelector('.search');
const searchInputEl = searchEl.querySelector('input');

searchEl.addEventListener('click', function () {
  searchInputEl.focus();
});

searchInputEl.addEventListener('focus', function () {
  searchInputEl.setAttribute('placeholder', '통합검색');
  searchEl.classList.add('focused');
});

searchInputEl.addEventListener('blur', function () {
  searchEl.classList.remove('focused');
  searchInputEl.setAttribute('placeholder', '');
});


// --- [배지 및 TO-TOP 버튼 스크롤 제어] ---
const badgesEl = document.querySelector('#head_layout .badges');
const toTopEl = document.querySelector('#to-top');

// window.addEventListener('scroll', 함수);
// _.throttle(함수, 시간) -> 스크롤 과부하 방지 (0.3초마다 실행)
window.addEventListener('scroll', _.throttle(function () {
  // window.scrollY : 현재 스크롤 위치값
  if (window.scrollY > 500) {
    // 배지 숨기기
    // gsap.to(요소, 지속시간, 옵션);
    gsap.to(badgesEl, .6, {
      opacity: 0,
      display: 'none'
    });
    // 상단 버튼(TO-TOP) 보이기
    gsap.to(toTopEl, .2, {
      x: 0
    });
  } else {
    // 배지 보이기
    gsap.to(badgesEl, .6, {
      opacity: 1,
      display: 'block'
    });
    // 상단 버튼 숨기기 (오른쪽으로 이동)
    gsap.to(toTopEl, .2, {
      x: 100
    });
  }
}, 300));


// --- [TO-TOP 버튼 클릭 시 상단 이동] ---
toTopEl.addEventListener('click', function () {
  // gasp -> gsap (오타 수정됨)
  gsap.to(window, .7, {
    scrollTo: 0
  });
});


// --- [메인 배너 순차적 등장 (Fade-in)] ---
const fadeinEls = document.querySelectorAll('section.banner .fade-in');
fadeinEls.forEach(function (fadeEl, index) {
  gsap.to(fadeEl, 1, {
    opacity: 1,
    delay: (index + 1) * .7 // 0.7초, 1.4초, 2.1초... 뒤에 등장
  });
});


// --- [공지사항 수직 슬라이드 (Swiper)] ---
new Swiper('.notice-line .swiper-container', {
  direction: 'vertical', // 수직 슬라이드
  autoplay: true, // 자동 재생
  loop: true // 반복 재생
});


// --- [프로모션 슬라이드 (Swiper)] ---
new Swiper('.promotion .swiper-container', {
  slidesPerView: 3, // 한번에 보여줄 슬라이드 개수
  spaceBetween: 10, // 슬라이드 사이 여백
  centeredSlides: true, // 1번 슬라이드가 가운데 보이기
  loop: true,
  autoplay: {
    delay: 5000 // 5초마다 자동 슬라이드
  },
  pagination: {
    el: '.promotion .swiper-pagination', // 페이지 번호 요소 선택자
    clickable: true // 사용자의 페이지 번호 요소 제어 가능 여부
  },
  navigation: {
    prevEl: '.promotion .swiper-prev',
    nextEl: '.promotion .swiper-next'
  }
});


// --- [프로모션 토글 기능] ---
const promotionEl = document.querySelector('.promotion');
const promotionToggleEl = document.querySelector('.toggle-promotion');

promotionToggleEl.addEventListener('click', function () {
  // contains: 클래스가 있는지 확인
  if (promotionEl.classList.contains('hide')) {
    promotionEl.classList.remove('hide'); // 보임
  } else {
    promotionEl.classList.add('hide'); // 숨김
  }
});


// --- [스크롤 감지 애니메이션 (ScrollMagic)] ---
// .scroll-spy 클래스가 붙은 요소들을 감시하다가 화면에 나타나면 .show 클래스를 추가
const spyEls = document.querySelectorAll('section.scroll-spy');

spyEls.forEach(function (spyEl) {
  new ScrollMagic
    .Scene({
      triggerElement: spyEl, // 보여질 여부를 감시할 요소를 지정
      triggerHook: .8 // 화면의 80% 지점에서 보여짐 여부 감시
    })
    .setClassToggle(spyEl, 'show') // 요소가 화면에 보이면 show 클래스 추가
    .addTo(new ScrollMagic.Controller()); // 컨트롤러에 장면을 할당
});


// --- [AWARDS 슬라이드] ---
new Swiper('.awards .swiper-container', {
  slidesPerView: 5,
  loop: true,
  spaceBetween: 30,
  autoplay: {
    delay: 3000
  },
  navigation: {
    prevEl: '.awards .swiper-prev',
    nextEl: '.awards .swiper-next'
  }
});