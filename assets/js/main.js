/* ===================================================================
    
    Author          : Valid Theme
    Template Name   : Antux - Personal Portfolio Template
    Version         : 1.0
    
* ================================================================= */
(function($) {
	"use strict";

	$(document).ready(function() {


		/* ==================================================
		    # Tooltip Init
		===============================================*/
		$('[data-toggle="tooltip"]').tooltip();


		/* ==================================================
		    # Youtube Video Init
		 ===============================================*/
		$('.player').mb_YTPlayer();


		/* ==================================================
		    # Wow Init
		 ===============================================*/
		var wow = new WOW({
			boxClass: 'wow', // animated element css class (default is wow)
			animateClass: 'animated', // animation css class (default is animated)
			offset: 0, // distance to the element when triggering the animation (default is 0)
			mobile: true, // trigger animations on mobile devices (default is true)
			live: true // act on asynchronously loaded content (default is true)
		});
		wow.init();


		/* ==================================================
		    # imagesLoaded active
		===============================================*/
		$('#gallery-masonary,.blog-masonry').imagesLoaded(function() {

			/* Filter menu */
			$('.mix-item-menu').on('click', 'button', function() {
				var filterValue = $(this).attr('data-filter');
				$grid.isotope({
					filter: filterValue
				});
			});

			/* filter menu active class  */
			$('.mix-item-menu button').on('click', function(event) {
				$(this).siblings('.active').removeClass('active');
				$(this).addClass('active');
				event.preventDefault();
			});

			/* Filter active */
			var $grid = $('#gallery-masonary').isotope({
				itemSelector: '.gallery-item',
				percentPosition: true,
				masonry: {
					columnWidth: '.gallery-item',
				}
			});

			/* Filter active */
			$('.blog-masonry').isotope({
				itemSelector: '.blog-item',
				percentPosition: true,
				masonry: {
					columnWidth: '.blog-item',
				}
			});

		});


		/* ==================================================
		    # Magnific popup init
		 ===============================================*/
		$(".popup-link").magnificPopup({
			type: 'image',
			// other options
		});

		$(".popup-gallery").magnificPopup({
			type: 'image',
			gallery: {
				enabled: true
			},
			// other options
		});

		$(".popup-youtube, .popup-vimeo, .popup-gmaps").magnificPopup({
			type: "iframe",
			mainClass: "mfp-fade",
			removalDelay: 160,
			preloader: false,
			fixedContentPos: false
		});

		$('.magnific-mix-gallery').each(function() {
			var $container = $(this);
			var $imageLinks = $container.find('.item');

			var items = [];
			$imageLinks.each(function() {
				var $item = $(this);
				var type = 'image';
				if ($item.hasClass('magnific-iframe')) {
					type = 'iframe';
				}
				var magItem = {
					src: $item.attr('href'),
					type: type
				};
				magItem.title = $item.data('title');
				items.push(magItem);
			});

			$imageLinks.magnificPopup({
				mainClass: 'mfp-fade',
				items: items,
				gallery: {
					enabled: true,
					tPrev: $(this).data('prev-text'),
					tNext: $(this).data('next-text')
				},
				type: 'image',
				callbacks: {
					beforeOpen: function() {
						var index = $imageLinks.index(this.st.el);
						if (-1 !== index) {
							this.goTo(index);
						}
					}
				}
			});
		});


		/* ==================================================
		    # Fun Factor Init
		===============================================*/
		$('.timer').countTo();
		$('.fun-fact').appear(function() {
			$('.timer').countTo();
		}, {
			accY: -100
		});


		$(".service-style-one-item").hover(function() {
			$(this).addClass('active').parent().siblings().find('.service-style-one-item').removeClass('active');
		});


		/* ==================================================
            # Testimonials Carousel
         ===============================================*/
		 const testimonialOneCarousel = new Swiper(".testimonial-style-one-carousel", {
			// Optional parameters
			direction: "horizontal",
			loop: true,
			autoplay: true,
			// If we need pagination
			pagination: {
				el: '.swiper-pagination',
				type: 'bullets',
				clickable: true,
			},

			// Navigation arrows
			navigation: {
				nextEl: ".swiper-button-next",
				prevEl: ".swiper-button-prev"
			}

			// And if we need scrollbar
			/*scrollbar: {
            el: '.swiper-scrollbar',
          },*/
		});


		/* ==================================================
            # Project Details Carousel
         ===============================================*/
		 const projectDetailsCarousel = new Swiper(".project-details-carousel", {
			// Optional parameters
			loop: true,
			freeMode: true,
			grabCursor: true,
			slidesPerView: 1,
			spaceBetween: 50,
			autoplay: true,
			pagination: {
				el: ".swiper-pagination",
				clickable: true,
			},
			breakpoints: {
				768: {
					slidesPerView: 2,
				},
				1200: {
					slidesPerView: 3,
				},
			},
		});


		/* ==================================================
		    Splite Text
		================================================== */

		let ofsetHeight = document.querySelector(".services-style-one-items");
		if (ofsetHeight) {
			ScrollTrigger.matchMedia({
				"(min-width: 992px)": function() {

					let pbmitpanels = gsap.utils.toArray(".services-style-one-item");
					const spacer = 0;

					let pbmitheight = pbmitpanels[0].offsetHeight + 120;
					pbmitpanels.forEach((pbmitpanel, i) => {
						//This is for padding between item
						TweenMax.set(pbmitpanel, {
							top: i * 0
						});
						const tween = gsap.to(pbmitpanel, {
							scrollTrigger: {
								trigger: pbmitpanel,
								start: () => `top bottom-=100`,
								end: () => `top top+=40`,
								scrub: true,
								invalidateOnRefresh: true
							},
							ease: "none",
							//This is for scaling outsite 
							scale: () => 1 - (pbmitpanels.length - i) * 0.035
						});
						ScrollTrigger.create({
							trigger: pbmitpanel,
							start: () => "top 140px",
							endTrigger: '.services-style-one-items',
							end: `bottom top+=${pbmitheight + (pbmitpanels.length * spacer)}`,
							pin: true,
							pinSpacing: false,
						});
					});
				},
				"(max-width:1025px)": function() {
					ScrollTrigger.getAll().forEach(pbmitpanels => pbmitpanels.kill(true));
				}
			});
		}
		
		/* ==================================================
		    GSAP Element Scroll Animation
		================================================== */

		let upDown_Scroll = document.querySelector(".upDownScrol");
		if (upDown_Scroll) {
			gsap.set(".upDownScrol", {
				yPercent: 80
			});

			gsap.to(".upDownScrol", {
				yPercent: -80,
				ease: "none",
				scrollTrigger: {
					trigger: ".upDownScrol",
					end: "bottom center",
					scrub: 1
				},
			});
		}


		/* ==================================================
		    Scroll To Top
		================================================== */
		function scrollToTop() {
			var $scrollUp = $("#scrollUp"),
			  $lastScrollTop = 0,
			  $window = $(window);
		
			$window.on("scroll", function () {
			  var st = $(this).scrollTop();
			  $lastScrollTop = st;
			});
		
			$scrollUp.on("click", function (evt) {
			  $("html, body").animate({ scrollTop: 0 }, 400);
			  evt.preventDefault();
			});
		}
		scrollToTop();


		/* ==================================================
		    Contact Form Validations & EmailJS Integration
		================================================== */
		$('.contact-form').each(function() {
			var formInstance = $(this);
			formInstance.submit(function(e) {
				e.preventDefault();

				// Get form values
				var name = $('#name').val().trim();
				var email = $('#email').val().trim();
				var phone = $('#phone').val().trim();
				var comments = $('#comments').val().trim();

				// Validation
				var isValid = true;
				var errorMessage = '';

				// Clear previous errors
				$('.alert-error').text('').hide();

				// Validate name
				if (name === '') {
					$('#name').siblings('.alert-error').text('You must enter your name.').show();
					isValid = false;
				}

				// Validate email
				if (email === '') {
					$('#email').siblings('.alert-error').text('You must enter email address.').show();
					isValid = false;
				} else if (!isValidEmail(email)) {
					$('#email').siblings('.alert-error').text('You must enter a valid email address.').show();
					isValid = false;
				}

				// Validate phone
				if (phone === '') {
					$('#phone').siblings('.alert-error').text('Please fill all fields!').show();
					isValid = false;
				}

				// Validate comments
				if (comments === '') {
					$('#comments').siblings('.alert-error').text('You must enter your comments.').show();
					isValid = false;
				}

				if (!isValid) {
					return false;
				}

				// Hide message and show loading
				$("#message").slideUp(750, function() {
					$('#message').hide();
				});

				$('#submit')
					.after('<img src="assets/img/ajax-loader.gif" class="loader" />')
					.attr('disabled', 'disabled');

				// EmailJS configuration
				// Replace these with your EmailJS credentials
				// Get them from https://www.emailjs.com/
				var serviceID = 'YOUR_SERVICE_ID'; // e.g., 'service_xxxxx'
				var templateID = 'YOUR_TEMPLATE_ID'; // e.g., 'template_xxxxx'

				// Prepare email parameters
				var templateParams = {
					from_name: name,
					from_email: email,
					phone: phone,
					message: comments,
					to_email: 'mshohaghm6@gmail.com' // Your email address
				};

				// Send email using EmailJS
				emailjs.send(serviceID, templateID, templateParams)
					.then(function(response) {
						// Success
						var successMessage = '<div class="alert alert-success">' +
							'<h3>Email Sent Successfully.</h3>' +
							'<p>Thank you <strong>' + name + '</strong>, your message has been submitted to us.</p>' +
							'</div>';
						
						document.getElementById('message').innerHTML = successMessage;
						$('#message').slideDown('slow');
						
						// Reset form
						formInstance[0].reset();
						
						// Remove loader and enable submit button
						$('.contact-form img.loader').fadeOut('slow', function() {
							$(this).remove();
						});
						$('#submit').removeAttr('disabled');
					}, function(error) {
						// Error
						var errorMessage = '<div class="alert alert-error">' +
							'<h3>Error!</h3>' +
							'<p>Sorry, there was an error sending your message. Please try again later.</p>' +
							'</div>';
						
						document.getElementById('message').innerHTML = errorMessage;
						$('#message').slideDown('slow');
						
						// Remove loader and enable submit button
						$('.contact-form img.loader').fadeOut('slow', function() {
							$(this).remove();
						});
						$('#submit').removeAttr('disabled');
						
						console.error('EmailJS Error:', error);
					});

				return false;
			});
		});

		// Email validation function
		function isValidEmail(email) {
			var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			return emailRegex.test(email);
		}


	}); // end document ready function


	$(window).scroll(function() {
		/* ==================================================
		    Background Zoom Init
		================================================== */
		let background_Zoom = document.querySelector("#js-hero");
		if (background_Zoom) {
			var scroll = $(window).scrollTop();
			$("#js-hero").css({
				width: (100 + scroll / 18) + "%"
			})
		}
	});


	/* ==================================================
		Preloader JS
	================================================== */
	const svg = document.getElementById("preloaderSvg");
	const tl = gsap.timeline();
	const curve = "M0 502S175 272 500 272s500 230 500 230V0H0Z";
	const flat = "M0 2S175 1 500 1s500 1 500 1V0H0Z";

	tl.to(".preloader-heading .load-text , .preloader-heading .cont", {
		delay: 1.5,
		y: -100,
		opacity: 0,
	});
	tl.to(svg, {
		duration: 0.5,
		attr: { d: curve },
		ease: "power2.easeIn",
	}).to(svg, {
		duration: 0.5,
		attr: { d: flat },
		ease: "power2.easeOut",
	});
	tl.to(".preloader", {
		y: -1500,
	});
	tl.to(".preloader", {
		zIndex: -1,
		display: "none",
	});




})(jQuery); // End jQuery