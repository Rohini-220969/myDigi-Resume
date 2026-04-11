$(document).ready(function () {

  /* ── 1. Initialize Tooltips ── */
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
  });

  /* ── 2. Initialize Popovers ── */
  var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
  var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl)
  });

  /* ── 3. Navbar active link on scroll (ScrollSpy fallback/enhance) ── */
  $(window).on("scroll", function () {
    var scrollPos = $(this).scrollTop() + 80;

    $("section[id]").each(function () {
      var top = $(this).offset().top;
      var bottom = top + $(this).outerHeight();
      var id = $(this).attr("id");

      if (scrollPos >= top && scrollPos < bottom) {
        $(".nav-link").removeClass("active");
        $('.nav-link[href="#' + id + '"]').addClass("active");
      }
    });
  });

  /* ── 4. Close navbar on click (mobile) ── */
  $(".nav-link").on("click", function () {
    $("#menu").collapse("hide");
  });

  /* ── 5. Show/Hide Elements Event (jQuery) ── */
  $("#showMoreBtn").on("click", function() {
    $("#moreInfoText").slideToggle("fast", function() {
      // Change button text based on visibility
      if ($("#moreInfoText").is(":visible")) {
        $("#showMoreBtn").text("Read Less");
      } else {
        $("#showMoreBtn").text("Read More");
      }
    });
  });

  /* ── 6. Contact Form Validation & Dynamic Modal ── */
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    e.stopPropagation();

    if (this.checkValidity()) {
      // Trigger modal dynamically on success
      var successModal = new bootstrap.Modal(document.getElementById('successModal'));
      successModal.show();
      
      this.reset();
      $(this).removeClass("was-validated");
    } else {
      $(this).addClass("was-validated");
    }
  });

  /* ── 7. Smooth Scroll ── */
  $('a[href^="#"]').not('[data-bs-toggle="collapse"]').not('[data-bs-toggle="tab"]').on("click", function (e) {
    var href = this.getAttribute("href");
    if(href === "#") return;
    
    var target = $(href);
    if (target.length) {
      e.preventDefault();
      $("html, body").animate({
        scrollTop: target.offset().top - 70
      }, 500);
    }
  });

});
