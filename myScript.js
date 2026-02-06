// Yes 클릭 시 실행될 함수
function celebrate() {
    alert('경민이가 정말 행복해할 거야! 💍 축하해!');
}

// No 버튼 마우스 오버 시 도망가는 함수
function moveButton() {
    const btn = document.getElementById('noBtn');
    
    // 버튼이 화면 밖으로 너무 멀리 나가지 않도록 여백 계산
    const padding = 100;
    const x = Math.random() * (window.innerWidth - btn.offsetWidth - padding);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight - padding);
    
    // 스타일 적용
    btn.style.position = 'fixed';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
    btn.style.zIndex = '1000';
}