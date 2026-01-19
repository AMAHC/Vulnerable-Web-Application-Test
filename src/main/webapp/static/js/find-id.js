document.addEventListener('DOMContentLoaded', function() {
    const findIdForm = document.getElementById('findIdForm');
    const resultArea = document.getElementById('resultArea');
    const foundUsername = document.getElementById('foundUsername');

    // 아이디 찾기 폼 제출
    findIdForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('email').value;

        fetch('/api/auth/find-id', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // 결과 표시
                foundUsername.textContent = data.username;
                resultArea.style.display = 'block';
            } else {
                alert('아이디 찾기 실패: ' + data.message);
                resultArea.style.display = 'none';
            }
        });

    });
});
