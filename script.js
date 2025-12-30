console.log('[links-fade] script loaded');
// 유틸: 키보드 Space/Enter를 클릭처럼 처리
function clickWithKeyboard(el) {
  el.setAttribute('tabindex', '0');
  el.addEventListener('keydown', (e) => {
    const isSpace = e.code === 'Space' || e.key === ' ';
    const isEnter = e.code === 'Enter' || e.key === 'Enter';
    if (isSpace || isEnter) {
      e.preventDefault();
      el.click();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const btnCall = document.getElementById('btnCall');
  const btnInsta = document.getElementById('btnInsta');

  // 키보드 접근성
  clickWithKeyboard(btnCall);
  clickWithKeyboard(btnInsta);

  // Contact Us: 통화 전 확인 + 복사 옵션
  btnCall.addEventListener('click', async (e) => {
    const phone = btnCall.dataset.phone || '052-700-0333';
    const goCall = confirm(`아카데미로 전화를 연결할까요?\n📞 ${phone}\n\n[확인] 통화 / [취소] 번호 복사`);

    if (!goCall) {
      e.preventDefault(); // 통화 막기
      try {
        await navigator.clipboard.writeText(phone);
        alert(`번호가 복사되었습니다: ${phone}`);
      } catch (_) {
        alert(`복사가 지원되지 않는 환경입니다.\n번호: ${phone}`);
      }
    }
    // goCall === true 이면 원래 href="tel:..." 로 연결됨
  });

  // Instagram: 클릭 트래킹 로그(콘솔)
  btnInsta.addEventListener('click', () => {
    console.log('[Analytics] Instagram 버튼 클릭');
  });

  // 로고 진입 애니메이션(간단)
  const logo = document.querySelector('.logo');
  if (logo) {
    logo.style.opacity = '1';
    logo.style.transform = 'translateY(-10px)';
    requestAnimationFrame(() => {
      // 다음 프레임에 트랜지션 적용
      logo.style.transition = 'all 600ms ease';
      logo.style.opacity = '1';
      logo.style.transform = 'translateY(0)';
    });
  }
});


window.addEventListener('load', () => {
  document.querySelector('.logo').style.opacity = '1';
  document.querySelector('.links')?.classList.add('show');
  const buttons = document.querySelectorAll('.links a');
  buttons.forEach((btn, index) => {
    setTimeout(() => {
      btn.classList.add('show');
    }, index * 400); // 300ms 간격으로 애니메이션 적용
  });
});

