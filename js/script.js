$(document).ready(function() {
    // 1. Tooltips & Popovers Initialization (Bootstrap logic inside jQuery ready)
    const tooltipTriggerList = document.querySelectorAll('.tooltip-trigger')
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

    const popoverTriggerList = document.querySelectorAll('.popover-trigger')
    const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))

    // 2. jQuery Form Validation & Submission Mock
    $('#contactForm').on('submit', function(e) {
        if (!this.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        } else {
            e.preventDefault(); // prevent reload for demo
            
            // Transform button state
            let $btn = $(this).find('button[type="submit"]');
            let originalText = $btn.html();
            $btn.html('<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending...').prop('disabled', true);

            // Mock async request
            setTimeout(() => {
                $(this).slideUp(500, function() {
                    $(this).parent().append(`
                        <div class="alert alert-success mt-3 text-center border-0 shadow-sm p-5 rounded-4" style="display:none;" id="successAlert">
                            <i class="bi bi-check-circle-fill text-success fs-1 d-block mb-3"></i>
                            <h4 class="fw-bold">Message Sent!</h4>
                            <p class="mb-0 text-muted">Thanks for reaching out. I'll get back to you shortly.</p>
                            <button class="btn btn-outline-success mt-4 rounded-pill" onclick="location.reload()">Send Another</button>
                        </div>
                    `);
                    $('#successAlert').fadeIn(400);
                });
            }, 1500);
        }
        $(this).addClass('was-validated');
    });

    // 3. jQuery Hover Event
    $('.project-card').hover(
        function() {
            $(this).find('.card-img-top').css('opacity', '0.85');
            $(this).find('.project-view-btn').removeClass('btn-light text-primary').addClass('btn-primary text-white');
        }, 
        function() {
            $(this).find('.card-img-top').css('opacity', '1');
            $(this).find('.project-view-btn').removeClass('btn-primary text-white').addClass('btn-light text-primary');
        }
    );

    // 4. jQuery Show/Hide Toggle
    $('.toggle-bio-btn').click(function() {
        $('#full-bio').slideToggle(300);
        if ($(this).text() === 'Read Full Bio') {
            $(this).html('Hide Bio').removeClass('btn-outline-primary').addClass('btn-primary');
        } else {
            $(this).html('Read Full Bio').removeClass('btn-primary').addClass('btn-outline-primary');
        }
    });

    // 5. Trigger Modal Dynamically with jQuery
    $('.project-view-btn').on('click', function(e) {
        e.preventDefault();
        
        let projectName = $(this).data('project');
        let projectImage = $(this).data('image');

        $('#modalProjectTitle').text(projectName);
        $('#modalProjectImage').attr('src', projectImage);

        // Dynamically trigger Bootstrap modal using JS
        var myModal = new bootstrap.Modal(document.getElementById('projectModal'));
        myModal.show();
    });

    // Handle extra interactive button hover
    $('.interact-btn').hover(
        function() {
            $(this).addClass('btn-primary text-white').removeClass('btn-outline-primary');
        },
        function() {
            $(this).removeClass('btn-primary text-white').addClass('btn-outline-primary');
        }
    );

    // Navbar background transition on scroll
    $(window).scroll(function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('shadow').css('background-color', 'rgba(15, 23, 42, 1) !important');
        } else {
            $('.navbar').removeClass('shadow');
        }
    });
});
