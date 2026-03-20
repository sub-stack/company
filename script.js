$(document).ready(function () {
  // Mobile Menu Toggle
  $("#mobile-menu-btn").click(function () {
    $("#mobile-menu").slideToggle(200);
    $(this).find("i").toggleClass("fa-bars fa-times");
  });

  // Close mobile menu on link click
  $(".mobile-link").click(function () {
    $("#mobile-menu").slideUp(200);
    $("#mobile-menu-btn").find("i").removeClass("fa-times").addClass("fa-bars");
  });

  // Smooth Scrolling for anchor links
  $('a[href^="#"]').on("click", function (event) {
    var target = $(this.getAttribute("href"));
    if (target.length) {
      event.preventDefault();
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: target.offset().top - 80, // offset for fixed header
          },
          800,
        );
    }
  });

  // FAQ Accordion
  $(".faq-toggle").click(function () {
    var parent = $(this).parent(".faq-item");
    var answer = $(this).siblings(".faq-answer");
    var icon = $(this).find("i");

    // Close other open FAQs
    $(".faq-answer").not(answer).slideUp(300);
    $(".faq-toggle i")
      .not(icon)
      .removeClass("rotate-45 text-brand-black")
      .addClass("text-brand-pink");
    $(".faq-item").not(parent).removeClass("border-brand-pink");

    // Toggle current FAQ
    answer.slideToggle(300);
    icon.toggleClass("rotate-45 text-brand-pink text-brand-black");
    parent.toggleClass("border-brand-pink");
  });

  // Scroll Reveal Animation
  function checkReveal() {
    var windowHeight = $(window).height();
    var scrollTop = $(window).scrollTop();

    $(".reveal").each(function () {
      var elementTop = $(this).offset().top;
      if (elementTop < scrollTop + windowHeight - 100) {
        $(this).addClass("active");
      }
    });
  }

  // Run on load and scroll
  checkReveal();
  $(window).scroll(function () {
    checkReveal();

    // Hide sticky WA if near footer to prevent overlap
    if ($(window).scrollTop() + $(window).height() > $(document).height() - 150) {
      $("#sticky-wa").css("opacity", "0").css("pointer-events", "none");
    } else {
      $("#sticky-wa").css("opacity", "1").css("pointer-events", "auto");
    }
  });

  // --- Case Study Auto-Slider Logic ---
  let currentSlide = 0;
  const $slider = $("#case-slider");
  const $slides = $(".slide-item");
  const slideCount = $slides.length;
  let slideInterval;

  function updateDots(index) {
    $(".slider-dot").removeClass("bg-brand-black w-8").addClass("bg-brand-gray300 w-3");
    $(".slider-dot").eq(index).removeClass("bg-brand-gray300 w-3").addClass("bg-brand-black w-8");
  }

  function goToSlide(index) {
    currentSlide = index;
    const slideWidth = $slider.width();
    $slider.animate({ scrollLeft: slideWidth * currentSlide }, 500);
    updateDots(currentSlide);
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    goToSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    goToSlide(currentSlide);
  }

  function startSlider() {
    slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
  }

  function stopSlider() {
    clearInterval(slideInterval);
  }

  // Dot navigation click
  $(".slider-dot").click(function () {
    stopSlider();
    goToSlide($(this).index());
    startSlider();
  });

  // Arrow navigation click
  $(".slider-next").click(function () {
    stopSlider();
    nextSlide();
    startSlider();
  });

  $(".slider-prev").click(function () {
    stopSlider();
    prevSlide();
    startSlider();
  });

  // Pause slider on hover over the entire container (including arrows)
  $(".slider-prev, .slider-next, #case-slider").mouseenter(stopSlider).mouseleave(startSlider);

  // Handle window resize to keep current slide aligned
  $(window).resize(function () {
    const slideWidth = $slider.width();
    $slider.scrollLeft(slideWidth * currentSlide);
  });

  // Init Slider
  updateDots(0);
  startSlider();

  // --- Screenshot Testimonial Lightbox ---
  const $lightbox = $("#testimonial-lightbox");
  const $lightboxImage = $("#testimonial-lightbox-image");
  const $lightboxClose = $("#testimonial-lightbox-close");
  const $shotCards = $(".testimonial-shot-card");

  function openLightbox(imageSrc, imageAlt) {
    $lightboxImage.attr("src", imageSrc);
    $lightboxImage.attr("alt", imageAlt || "Screenshot preview");
    $lightbox.addClass("is-open").attr("aria-hidden", "false");
    $("body").addClass("lightbox-open");
  }

  function closeLightbox() {
    $lightbox.removeClass("is-open").attr("aria-hidden", "true");
    $("body").removeClass("lightbox-open");
    setTimeout(function () {
      $lightboxImage.attr("src", "");
      $lightboxImage.attr("alt", "");
    }, 220);
  }

  $shotCards.each(function () {
    const $card = $(this);
    const $image = $card.find(".testimonial-shot-image").first();
    const imageSrc = ($image.attr("src") || "").trim();

    if (!imageSrc) {
      $card.addClass("testimonial-shot-card--empty");
      $card.attr("aria-disabled", "true");
      $card.attr("tabindex", "-1");
    }
  });

  $shotCards.on("click", function () {
    const $image = $(this).find(".testimonial-shot-image").first();
    const imageSrc = ($image.attr("src") || "").trim();
    const imageAlt = ($image.attr("alt") || "").trim();

    if (!imageSrc) {
      return;
    }

    openLightbox(imageSrc, imageAlt);
  });

  $shotCards.on("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      $(this).trigger("click");
    }
  });

  $lightboxClose.on("click", function () {
    closeLightbox();
  });

  $lightbox.on("click", function (event) {
    if ($(event.target).is($lightbox)) {
      closeLightbox();
    }
  });

  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && $lightbox.hasClass("is-open")) {
      closeLightbox();
    }
  });
});

