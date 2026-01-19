// 회원가입 페이지 JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    const password = document.getElementById('password');
    const passwordConfirm = document.getElementById('passwordConfirm');
    const passwordMatchText = document.getElementById('passwordMatch');

    // 비밀번호 확인 체크
    function checkPasswordMatch() {
        if (passwordConfirm.value === '') {
            passwordMatchText.textContent = '';
            passwordMatchText.className = 'help-text';
            return;
        }

        if (password.value === passwordConfirm.value) {
            passwordMatchText.textContent = '✓ 비밀번호가 일치합니다';
            passwordMatchText.className = 'help-text match';
        } else {
            passwordMatchText.textContent = '✗ 비밀번호가 일치하지 않습니다';
            passwordMatchText.className = 'help-text no-match';
        }
    }

    password.addEventListener('input', checkPasswordMatch);
    passwordConfirm.addEventListener('input', checkPasswordMatch);

    // 회원가입 폼 제출
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const passwordValue = password.value;
        const passwordConfirmValue = passwordConfirm.value;
        const usname = document.getElementById('usname').value;
        const email = document.getElementById('email').value;

        // 유효성 검사
        if (username.length > 20) {
            alert('아이디는 20자 이내로 입력해주세요.');
            return;
        }

        if (passwordValue.length > 16) {
            alert('비밀번호는 16자 이내로 입력해주세요.');
            return;
        }

        if (passwordValue !== passwordConfirmValue) {
            alert('비밀번호가 일치하지 않습니다.');
            return;
        }

        console.log('회원가입 시도:', {
            username,
            password: passwordValue,
            usname,
            email
        });

        fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password: passwordValue, usname, email })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                window.location.href = '/login.html';
            } else {
                alert('회원가입 실패: ' + data.message);
            }
        });


    });
});
