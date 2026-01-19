document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerBtn = document.querySelector('.btn-register');

    // 로그인 폼 제출
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;


        fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        })
        .then(response => response.json())
            .then(data => {
                if (data.success) {
                    window.location.href = '/';
                } else {
                    alert('로그인 실패: ' + data.message);
                }
            });


    });

    // 회원가입 버튼 클릭
    registerBtn.addEventListener('click', function() {
        window.location.href = '/register.html';
    });
});
