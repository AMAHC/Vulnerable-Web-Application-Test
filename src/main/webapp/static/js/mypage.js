document.addEventListener('DOMContentLoaded', function() {
    loadUserInfo();
    setupProfileImagePreview();
    setupPasswordMatch();
    setupFormSubmit();
});

// 사용자 정보 불러오기
function loadUserInfo() {
    fetch('/api/auth/check')
        .then(response => response.json())
        .then(data => {
            if (!data.isLoggedIn) {
                alert('로그인이 필요합니다.');
                window.location.href = '/login.html';
                return;
            }

            // 폼에 사용자 정보 채우기
            document.getElementById('username').value = data.user.username;
            document.getElementById('usname').value = data.user.usname;
            document.getElementById('email').value = data.user.email;

            // 프로필 이미지가 있다면 표시
            if (data.user.profileImage) {
                document.getElementById('profile-preview').src = data.user.profileImage;
            }
        });
}

// 프로필 이미지 미리보기
function setupProfileImagePreview() {
    const fileInput = document.getElementById('profile-upload');
    const preview = document.getElementById('profile-preview');

    if (!fileInput || !preview) {
        return;
    }

    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                preview.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
}

// 비밀번호 일치 여부 확인
function setupPasswordMatch() {
    const newPassword = document.getElementById('new-password');
    const confirmPassword = document.getElementById('confirm-password');
    const matchMessage = document.getElementById('password-match-message');

    function checkPasswordMatch() {
        const newPwd = newPassword.value;
        const confirmPwd = confirmPassword.value;

        if (!confirmPwd) {
            matchMessage.textContent = '';
            matchMessage.className = 'match-message';
            return;
        }

        if (newPwd === confirmPwd) {
            matchMessage.textContent = '비밀번호가 일치합니다.';
            matchMessage.className = 'match-message match';
        } else {
            matchMessage.textContent = '비밀번호가 일치하지 않습니다.';
            matchMessage.className = 'match-message mismatch';
        }
    }

    newPassword.addEventListener('input', checkPasswordMatch);
    confirmPassword.addEventListener('input', checkPasswordMatch);
}

// 폼 제출 처리
function setupFormSubmit() {
    const form = document.getElementById('mypage-form');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        // 비밀번호 변경하려는 경우
        if (newPassword || confirmPassword) {
            if (newPassword !== confirmPassword) {
                alert('비밀번호가 일치하지 않습니다.');
                return;
            }

            if (newPassword.length > 16) {
                alert('비밀번호는 16자 이내로 입력해주세요.');
                return;
            }
        }

        // FormData 생성
        const formData = new FormData();
        if (newPassword) {
            formData.append('password', newPassword);
        }

        // name: administrator //
        // 2026-01-01 수정 요망 //
        /////////////////////////
        const fileInput = document.getElementById('profile-upload');
        if (fileInput && fileInput.files[0]) {
            formData.append('profileImage', fileInput.files[0]);
        }
        /////////////////////////
        // 백엔드 API 호출
        fetch('/api/user/update-profile', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert(data.message);
                location.reload();
            } else {
                alert(data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('프로필 업데이트 실패');
        });
    });
}
