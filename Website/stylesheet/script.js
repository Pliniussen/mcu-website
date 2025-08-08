function adjust_mainNavbar() {
    var header = document.getElementById('header');
    var mainNavbar = document.getElementById('mainNavbar')
    var headerHeight = header.offsetHeight;
    mainNavbar.style.top = headerHeight + 'px';
}

window.addEventListener('load', adjust_mainNavbar);
window.addEventListener('resize', adjust_mainNavbar);

function filterMoviesByPhase(event) { 
    const selectedPhase = event.target.closest('li').getAttribute('data-phase');
    const movieItems = document.querySelectorAll('.moviePosters li');
    
    movieItems.forEach(function(item) {
        const moviePhase = item.getAttribute('data-phase');
        if (moviePhase.includes(selectedPhase)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

document.getElementById('movieNavbar').addEventListener('click', filterMoviesByPhase);

