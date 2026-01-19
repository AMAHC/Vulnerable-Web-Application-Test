document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    if (postId) {
        loadPostDetail(postId);
    } else {
        alert('잘못된 접근입니다.');
        window.location.href = '/board.html';
    }
});

// 게시글 상세 정보 불러오기
function loadPostDetail(postId) {
    fetch(`/api/posts/${postId}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                displayPost(data.post);
                checkAuthor(data.post.userId);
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

// 게시글 표시
function displayPost(post) {
    document.getElementById('post-title').textContent = post.title;
    document.getElementById('post-author').textContent = post.authorName;
    document.getElementById('post-date').textContent = formatDate(post.createdAt);
    document.getElementById('post-views').textContent = post.viewCount;
    document.getElementById('post-content').textContent = post.content;
}

// 작성자 확인 (수정/삭제 버튼 표시)
function checkAuthor(postUserId) {
    fetch('/api/auth/check')
        .then(response => response.json())
        .then(data => {
            if (data.isLoggedIn && data.user.id === postUserId) {
                const actionsRight = document.getElementById('post-actions-right');
                actionsRight.innerHTML = `
                    <button class="btn-edit" onclick="editPost()">수정</button>
                    <button class="btn-delete" onclick="deletePost()">삭제</button>
                `;
            }
        });
}

// 날짜 포맷 함수
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR');
}

// 목록으로 이동
function goToList() {
    window.location.href = '/board.html';
}

// 게시글 수정
function editPost() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    window.location.href = `/post-edit.html?id=${postId}`;
}

// 게시글 삭제
function deletePost() {
    if (!confirm('정말 삭제하시겠습니까?')) {
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    fetch(`/api/posts/${postId}`, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('게시글이 삭제되었습니다.');
            window.location.href = '/board.html';
        } else {
            alert(data.message);
        }
    });
}
