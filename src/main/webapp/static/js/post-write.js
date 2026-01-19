document.addEventListener('DOMContentLoaded', function() {
    checkLogin();
    setupFormSubmit();
});

// 로그인 체크
function checkLogin() {
    fetch('/api/auth/check')
        .then(response => response.json())
        .then(data => {
            if (!data.isLoggedIn) {
                alert('로그인이 필요합니다.');
                window.location.href = '/login.html';
            }
        })
        .catch(error => {
            console.error('세션 확인 실패:', error);
            alert('로그인이 필요합니다.');
            window.location.href = '/login.html';
        });
}

// 폼 제출 처리
function setupFormSubmit() {
    const form = document.getElementById('write-form');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const title = document.getElementById('title').value.trim();
        const content = document.getElementById('content').value.trim();

        // 유효성 검사
        if (!title) {
            alert('제목을 입력해주세요.');
            return;
        }

        if (!content) {
            alert('내용을 입력해주세요.');
            return;
        }

        // 게시글 데이터
        const postData = {
            title: title,
            content: content
        };

        fetch('/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(postData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('게시글이 작성되었습니다.');
                window.location.href = '/board.html';
            } else {
                alert(data.message || '게시글 작성에 실패했습니다.');
            }
        })
        .catch(error => {
            console.error('게시글 작성 실패:', error);
            alert('게시글 작성에 실패했습니다.');
        });
    });
}

// 게시판으로 이동
function goToBoard() {
    if (confirm('작성을 취소하시겠습니까?')) {
        window.location.href = '/board.html';
    }
}
