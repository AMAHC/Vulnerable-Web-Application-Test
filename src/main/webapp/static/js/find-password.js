document.addEventListener('DOMContentLoaded', function() {
    const findPasswordForm = document.getElementById('findPasswordForm');
    const resultArea = document.getElementById('resultArea');
    const foundPassword = document.getElementById('foundPassword');

    // 비밀번호 찾기 폼 제출
    findPasswordForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const usname = document.getElementById('usname').value;


        fetch('/api/auth/find-password', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, usname })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // 결과 표시
                foundPassword.textContent = data.password;
                resultArea.style.display = 'block';
            } else {
                alert('비밀번호 찾기 실패: ' + data.message);
                resultArea.style.display = 'none';
            }
        });

    });
});
