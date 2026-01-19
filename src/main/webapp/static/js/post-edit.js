let postId = null;

document.addEventListener('DOMContentLoaded', function() {
    checkLogin();
    loadPostData();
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

// 게시글 데이터 불러오기
function loadPostData() {
    const urlParams = new URLSearchParams(window.location.search);
    postId = urlParams.get('id');

    if (!postId) {
        alert('잘못된 접근입니다.');
        window.location.href = '/board.html';
        return;
    }

    // 게시글 데이터 가져오기
    fetch(`/api/posts/${postId}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                checkEditPermission(data.post);
                // 폼에 기존 데이터 채우기
                document.getElementById('title').value = data.post.title;
                document.getElementById('content').value = data.post.content;
            } else {
                alert('게시글을 불러올 수 없습니다.');
                window.location.href = '/board.html';
            }
        })
        .catch(error => {
            console.error('게시글 로딩 실패:', error);
            alert('게시글을 불러올 수 없습니다.');
            window.location.href = '/board.html';
        });
}

function checkEditPermission(post) {
    fetch('/api/auth/check')
        .then(response => response.json())
        .then(data => {
            if (!data.isLoggedIn || data.user.id !== post.userId) {
                alert('수정 권한이 없습니다.');
                window.location.href = '/board.html';
            }
        });
}

// 폼 제출 처리
function setupFormSubmit() {
    const form = document.getElementById('edit-form');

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

        // 수정 데이터
        const postData = {
            id: postId,
            title: title,
            content: content
        };

        fetch(`/api/posts/${postId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(postData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('게시글이 수정되었습니다.');
                window.location.href = `/post-detail.html?id=${postId}`;
            } else {
                alert(data.message || '게시글 수정에 실패했습니다.');
            }
        })
        .catch(error => {
            console.error('게시글 수정 실패:', error);
            alert('게시글 수정에 실패했습니다.');
        });
    });
}

// 취소
function cancelEdit() {
    if (confirm('수정을 취소하시겠습니까?')) {
        window.location.href = `/post-detail.html?id=${postId}`;
    }
}
