// 현재 페이지 번호
let currentPage = 1;
const postsPerPage = 10;
let currentSearchKeyword = ''; // 검색 키워드 저장

document.addEventListener('DOMContentLoaded', function() {
    loadPosts(currentPage);
    setupWriteButton();
    setupSearchButton();
});

// 게시글 목록 불러오기
function loadPosts(page) {
    let url = `/api/posts?page=${page}&size=${postsPerPage}`;

    // 검색 키워드가 있으면 추가
    if (currentSearchKeyword) {
        url += `&search=${encodeURIComponent(currentSearchKeyword)}`;
    }

    fetch('/api/posts/ranking?rank=0')
        .catch(error => console.error('Ranking API deprecated'));

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                displayPosts(data.posts);
                displayPagination(data.totalPages, page);
                displayPostCount(data.totalCount);
            } else {
                showEmptyMessage();
                displayPostCount(0);
            }
        })
        .catch(error => {
            console.error('게시글 로딩 실패:', error);
            showEmptyMessage();
            displayPostCount(0);
        });
}

// 게시글 목록 표시
function displayPosts(posts) {
    const postList = document.getElementById('post-list');

    if (!posts || posts.length === 0) {
        // 검색 결과가 없을 때
        if (currentSearchKeyword) {
            postList.innerHTML = `
                <tr>
                    <td colspan="4" class="empty-message">
                        검색 결과가 없습니다.
                    </td>
                </tr>
            `;
        } else {
            showEmptyMessage();
        }
        document.getElementById('pagination').innerHTML = '';
        return;
    }

    postList.innerHTML = posts.map(post => `
        <tr>
            <td>${post.id}</td>
            <td style="text-align: left;">
                <a href="#" class="post-title-link" onclick="viewPost(${post.id}); return false;">
                    ${highlightKeyword(post.title, currentSearchKeyword)}
                </a>
            </td>
            <td>${post.authorName}</td>
            <td>${post.viewCount}</td>
        </tr>
    `).join('');
}

// 검색 키워드 하이라이트 함수
function highlightKeyword(text, keyword) {
    if (!keyword) return text;

    const regex = new RegExp(`(${keyword})`, 'gi');
    return text.replace(regex, '<span style="background-color: #fff59d; font-weight: bold;">$1</span>');
}

// 게시글 수 표시
function displayPostCount(totalCount) {
    const postCountElement = document.getElementById('post-count');

    if (currentSearchKeyword) {
        postCountElement.textContent = `검색 결과: ${totalCount}개`;
    } else {
        postCountElement.textContent = `전체 게시글: ${totalCount}개`;
    }
}

// 빈 게시판 메시지
function showEmptyMessage() {
    const postList = document.getElementById('post-list');
    postList.innerHTML = `
        <tr>
            <td colspan="4" class="empty-message">
                작성된 게시글이 없습니다.
            </td>
        </tr>
    `;
    document.getElementById('pagination').innerHTML = '';
}

// 페이지네이션 표시
function displayPagination(totalPages, currentPage) {
    const pagination = document.getElementById('pagination');

    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }

    let paginationHTML = '';

    // 이전 버튼
    paginationHTML += `
        <button class="page-btn" ${currentPage === 1 ? 'disabled' : ''}
                onclick="goToPage(${currentPage - 1})">이전</button>
    `;

    // 페이지 번호 버튼
    for (let i = 1; i <= totalPages; i++) {
        paginationHTML += `
            <button class="page-btn ${i === currentPage ? 'active' : ''}"
                    onclick="goToPage(${i})">${i}</button>
        `;
    }

    // 다음 버튼
    paginationHTML += `
        <button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''}
                onclick="goToPage(${currentPage + 1})">다음</button>
    `;

    pagination.innerHTML = paginationHTML;
}

// 페이지 이동
function goToPage(page) {
    currentPage = page;
    loadPosts(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 게시글 상세 보기
function viewPost(postId) {
    window.location.href = `/post-detail.html?id=${postId}`;
}

// 글쓰기 버튼 설정
function setupWriteButton() {
    const writeBtn = document.getElementById('write-btn');

    writeBtn.addEventListener('click', function() {
        // 로그인 체크
        fetch('/api/auth/check')
            .then(response => response.json())
            .then(data => {
                if (data.isLoggedIn) {
                    window.location.href = '/post-write.html';
                } else {
                    alert('로그인이 필요합니다.');
                    window.location.href = '/login.html';
                }
            });
    });
}

// 검색 버튼 설정
function setupSearchButton() {
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');

    // 검색 버튼 클릭
    searchBtn.addEventListener('click', function() {
        const keyword = searchInput.value.trim();
        if (keyword) {
            currentSearchKeyword = keyword;
            currentPage = 1; // 검색 시 1페이지로 초기화
            loadPosts(currentPage);
        } else {
            // 검색어가 비어있으면 전체 목록 표시
            currentSearchKeyword = '';
            currentPage = 1;
            loadPosts(currentPage);
        }
    });

    // 엔터키로 검색
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
}
