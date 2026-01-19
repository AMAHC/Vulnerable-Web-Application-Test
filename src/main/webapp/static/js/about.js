document.addEventListener('DOMContentLoaded', function() {
    loadAboutImage();
    loadUserNameFromQuery();
});


function loadAboutImage() {
    const defaultImagePath = '/static/images/secu.jpg';

    loadImageViaPost(defaultImagePath);
}

function loadImageViaPost(imagePath) {
    const formData = new FormData();
    formData.append('post', imagePath);

    fetch('/api/about/image', {
        method: 'POST',
        body: formData
    })
    .then(response => response.blob())
    .then(blob => {
        const imageUrl = URL.createObjectURL(blob);
        document.getElementById('about-img').src = imageUrl;
    })
    .catch(error => {
        console.error('이미지 로드 실패:', error);
        document.getElementById('about-img').src = '/static/images/secu.jpg';
    });
}

window.loadCustomImage = function(imagePath) {
    loadImageViaPost(imagePath);
};

function loadUserNameFromQuery() {
    const urlParams = new URLSearchParams(window.location.search);
    let usname = urlParams.get('usname');

    if (!usname) {
        // 쿼리스트링이 없으면 백엔드에서 usname 가져오기
        fetch('/api/about/usname')
            .then(response => response.json())
            .then(data => {
                // usname을 쿼리스트링으로 추가하고 리다이렉트
                window.location.href = '/about.html?usname=' + encodeURIComponent(data.usname);
            })
            .catch(error => {
                console.error('사용자 정보 로드 실패:', error);
                document.getElementById('user-name').textContent = 'guest';
            });
    } else {
        // 쿼리스트링에 usname이 있으면 그대로 표시
        document.getElementById('user-name').textContent = usname;
    }
}
