// Set the copyright year
document.getElementById("copyright-year").textContent =
    new Date().getFullYear();


// Highlight the active navigation and footer links
document.addEventListener("DOMContentLoaded", function () {

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    // Main navigation
    document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
        const linkPage = link.getAttribute("href").split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    // Footer navigation
    document.querySelectorAll(".footer-links a").forEach(function (link) {
        const linkPage = link.getAttribute("href").split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

});

// =========================
// BACK TO TOP BUTTON
// =========================

const backToTop = document.getElementById('backToTop');

if (backToTop) {

    document.addEventListener('scroll', function () {

        const scrollTop = Math.max(
            document.body.scrollTop,
            document.documentElement.scrollTop
        );

        backToTop.classList.toggle('visible', scrollTop > 300);

    }, true);

    backToTop.addEventListener('click', function () {

        document.body.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        document.documentElement.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    });

}

// =========================
// GALLERY (IMAGES AND VIDEOS)
// =========================

$(document).ready(function () {

    const $grid = $('.gallery-grid');

    if ($grid.length) {

        // Initialise Masonry
        $grid.imagesLoaded(function () {
            $grid.masonry({
                itemSelector: '.gallery-item',
                percentPosition: true
            });
        });

        // Open gallery modal
        $('.gallery-link').click(function (e) {
            e.preventDefault();

            const img = $(this).data('img');
            const video = $(this).data('video');
            const caption = $(this).data('caption');

            // Reset both media elements
            $('#modalImage').hide().attr('src', '');

            const videoElement = $('#modalVideo').get(0);

            if (videoElement) {
                videoElement.pause();
                $('#modalVideo').hide().attr('src', '');
            }

            if (video) {

                // Display video
                $('#modalVideo').attr('src', video).show();

            } else {

                // Display image
                $('#modalImage').attr('src', img).show();

            }

            $('#modalCaption').text(caption);

            $('#galleryModal').modal('show');

            // Autoplay video when modal is visible
            if (video && videoElement) {
                $('#galleryModal').one('shown.bs.modal', function () {
                    videoElement.play();
                });
            }

        });

        // Stop video when modal closes
        $('#galleryModal').on('hidden.bs.modal', function () {

            const videoElement = $('#modalVideo').get(0);

            if (videoElement) {
                videoElement.pause();
                videoElement.removeAttribute('src');
                videoElement.load();
            }

        });

    }

});