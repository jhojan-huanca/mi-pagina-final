function toggleAuth() {
    const login = document.getElementById('loginForm');
    const reg = document.getElementById('registerForm');
    login.style.display = login.style.display === 'none' ? 'block' : 'none';
    reg.style.display = reg.style.display === 'none' ? 'block' : 'none';
}

function register() {
    const u = document.getElementById('userReg').value;
    const p = document.getElementById('passReg').value;
    if(u && p) {
        localStorage.setItem('jh_user', u);
        localStorage.setItem('jh_pass', p);
        localStorage.setItem('isLogged', 'true');
        window.location.href = 'index.html';
    }
}

function login() {
    const u = document.getElementById('userLog').value;
    const p = document.getElementById('passLog').value;
    if(u === localStorage.getItem('jh_user') && p === localStorage.getItem('jh_pass')) {
        localStorage.setItem('isLogged', 'true');
        window.location.href = 'index.html';
    } else { alert("Datos incorrectos"); }
}

// Reseñas
function saveReview() {
    const text = document.getElementById('reviewText').value;
    const user = localStorage.getItem('jh_user') || 'User';
    if(!text) return;
    let reviews = JSON.parse(localStorage.getItem('jh_reviews')) || [];
    reviews.push({user, text});
    localStorage.setItem('jh_reviews', JSON.stringify(reviews));
    document.getElementById('reviewText').value = '';
    displayReviews();
}

function displayReviews() {
    const container = document.getElementById('reviewsContainer');
    if(!container) return;
    const reviews = JSON.parse(localStorage.getItem('jh_reviews')) || [];
    container.innerHTML = reviews.map(r => `
        <div class="review-item"><strong>@${r.user}</strong>: ${r.text}</div>
    `).reverse().join('');
}

if (window.location.pathname.includes('index.html')) {
    if (localStorage.getItem('isLogged') !== 'true') window.location.href = 'login.html';
    displayReviews();
}