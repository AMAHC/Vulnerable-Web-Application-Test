document.addEventListener('DOMContentLoaded', function() {
    updateNavigation();
});

// 네비게이션 업데이트
function updateNavigation() {
    fetch('/api/auth/check')
        .then(response => response.json())
        .then(data => {
            const navButtons = document.querySelector('.nav-buttons');

            if (data.isLoggedIn) {
                // 로그인 상태
                navButtons.innerHTML = `
                    <span class="welcome-text" style="display: inline-block;">${data.user.username}님 안녕하세요</span>
                    <a href="/board.html" class="nav-btn secondary">게시판</a>
                    <a href="/mypage.html" class="nav-btn secondary">마이페이지</a>
                    <button id="logoutBtn" class="nav-btn primary">로그아웃</button>
                `;

                document.getElementById('logoutBtn').addEventListener('click', handleLogout);
            } else {
                // 비로그인 상태
                navButtons.innerHTML = `
                    <a href="/board.html" class="nav-btn secondary">게시판</a>
                    <a href="/login.html" class="nav-btn primary">로그인</a>
                `;
            }
        })
        .catch(error => {
            console.error('세션 확인 실패:', error);
        });
}


// 로그아웃 처리
function handleLogout() {
    fetch('/api/auth/logout', {
        method: 'POST'
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('로그아웃 되었습니다.');
                window.location.href = '/';
            }
        });
}
