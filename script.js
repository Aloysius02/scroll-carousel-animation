// Slide data configuration
const slideData = [
    {
        title: "Urban Streets",
        description: "City street culture",
        src: "images/img1.jpg"
    },
    {
        title: "Nature Escape",
        description: "Forests rivers mountains",
        src: "images/img2.jpg"
    },
    {
        title: "Golden Hour",
        description: "Sunrise sunset portraits",
        src: "images/img3.jpg"
    },
    {
        title: "Monochrome Stories",
        description: "Black white moods",
        src: "images/img4.jpg"
    },
    {
        title: "Travel Diaries",
        description: "Journeys across cultures",
        src: "images/img5.jpg"
    },
    {
        title: "Weddings & Moments",
        description: "Timeless wedding memories",
        src: "images/img6.jpg"
    },
    {
        title: "Food Aesthetics",
        description: "Delicious food photography",
        src: "images/img7.jpg"
    },
    {
        title: "Wildlife Wonders",
        description: "Wild animal habitats",
        src: "images/img8.jpg"
    },
    {
        title: "Architectural Frames",
        description: "Modern classic architecture",
        src: "images/img9.jpg"
    },
    {
        title: "Event Highlights",
        description: "Concerts exhibitions events",
        src: "images/img10.jpg"
    }
];

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    const totalSlides = slideData.length;
    let currentSlide = 1;
    let isAnimating = false;
    let scrollAllowed = true;
    let lastScrollTime = 0;

    /**
     * Create background slide element
     */
    function createSlide(slideIndex, direction) {
        const data = slideData[slideIndex - 1];
        const slide = document.createElement("div");
        slide.className = "slide";

        // Create background image container
        const slideBgImg = document.createElement("div");
        slideBgImg.className = "slide-bg-img";

        // Create img element
        const img = document.createElement("img");
        img.src = data.src;
        img.alt = "";

        // Append image to background container
        slideBgImg.appendChild(img);
        slide.appendChild(slideBgImg);

        // Set clipPath for animation based on direction
        slideBgImg.style.clipPath =
            direction === "down"
                ? "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
                : "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)";

        // Initial GSAP state
        gsap.set(img, { scale: 1.5 });

        return slide;
    }

    /**
     * Create center image wrapper
     */
    function createCenterImageWrapper(slideIndex, direction) {
        const data = slideData[slideIndex - 1];

        const wrapper = document.createElement("div");
        wrapper.className = "slide-center-img-wrapper";

        // Create img element
        const img = document.createElement("img");
        img.src = data.src;
        img.alt = "";

        // Append image
        wrapper.appendChild(img);

        // ClipPath setup
        wrapper.style.clipPath =
            direction === "down"
                ? "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)"
                : "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)";

        // Initial GSAP transform
        gsap.set(img, { y: direction === "down" ? "50%" : "-50%" });

        return wrapper;
    }

    /**
     * Create text elements (title, description, counter)
     */
    function createTextElements(slideIndex, direction) {
        const data = slideData[slideIndex - 1];

        // Title
        const newTitle = document.createElement("h1");
        newTitle.textContent = data.title;
        gsap.set(newTitle, { y: direction === "down" ? 50 : -50 });

        // Description
        const newDescription = document.createElement("p");
        newDescription.textContent = data.description;
        gsap.set(newDescription, { y: direction === "down" ? 20 : -20 });

        // Counter
        const newCounter = document.createElement("p");
        newCounter.textContent = slideIndex;
        gsap.set(newCounter, { y: direction === "down" ? 18 : -18 });

        return { newTitle, newDescription, newCounter };
    }

    // --- Core Animation Function ---
    function animateSlide(direction) {
        if (isAnimating || !scrollAllowed) return;

        isAnimating = true;
        scrollAllowed = false;

        // DOM element references
        const slider = document.querySelector(".slider");
        const currentSlideElement = slider.querySelector(".slide");
        const centerImageContainer =
            document.querySelector(".slide-center-img");
        const currentCenterWrapper = centerImageContainer.querySelector(
            ".slide-center-img-wrapper"
        );
        const titleContainer = document.querySelector(".slide-title");
        const descriptionContainer =
            document.querySelector(".slide-description");
        const counterContainer = document.querySelector(".count");

        const currentTitle = titleContainer.querySelector("h1");
        const currentDescription = descriptionContainer.querySelector("p");
        const currentCounter = counterContainer.querySelector("p");

        // 1. Calculate new slide number
        if (direction === "down") {
            currentSlide = currentSlide === totalSlides ? 1 : currentSlide + 1;
        } else {
            currentSlide = currentSlide === 1 ? totalSlides : currentSlide - 1;
        }

        // 2. Create all new elements
        const newSlide = createSlide(currentSlide, direction);
        const newCenterWrapper = createCenterImageWrapper(
            currentSlide,
            direction
        );
        const { newTitle, newDescription, newCounter } = createTextElements(
            currentSlide,
            direction
        );

        // 3. Append new elements
        slider.appendChild(newSlide);
        centerImageContainer.appendChild(newCenterWrapper);
        titleContainer.appendChild(newTitle);
        descriptionContainer.appendChild(newDescription);
        counterContainer.appendChild(newCounter);

        // Set initial state for new center image
        gsap.set(newCenterWrapper.querySelector("img"), {
            y: direction === "down" ? "-50%" : "50%"
        });

        // wait for 2 seconds before running the animation
        setTimeout(() => {
            // 4. Create Timeline
            const tl = gsap.timeline({
                onComplete: () => {
                    // Remove old elements on completion
                    currentSlideElement.remove();
                    currentCenterWrapper.remove();
                    currentTitle.remove();
                    currentDescription.remove();
                    currentCounter.remove();

                    // Re-enable scroll after a short delay
                    setTimeout(() => {
                        isAnimating = false;
                        scrollAllowed = true;
                    }, 100);
                }
            });

            // Use a custom ease for smooth, stylized animation
            const customEase = CustomEase.create("custom", "0.87,0,0.13,1");

            // --- Animation sequence ---
            // Background Slide Animation
            tl.to(newSlide.querySelector(".slide-bg-img"), {
                clipPath:
                    direction === "down"
                        ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                        : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                duration: 1.25,
                ease: customEase
            })
                .to(
                    currentSlideElement.querySelector("img"),
                    { scale: 1.5, duration: 1.25, ease: customEase },
                    0
                )
                .to(
                    newSlide.querySelector(".slide-bg-img img"),
                    { scale: 1, duration: 1.25, ease: customEase },
                    0
                )

                // Center Image Wrapper Animation
                .to(
                    newCenterWrapper,
                    {
                        clipPath:
                            direction === "down"
                                ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                                : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                        duration: 1.25,
                        ease: customEase
                    },
                    0
                )

                // Current Center Image Animation (Out)
                .to(
                    currentCenterWrapper.querySelector("img"),
                    {
                        y: direction === "down" ? "50%" : "-50%",
                        duration: 1.25,
                        ease: customEase
                    },
                    0
                )

                // New Center Image Animation (In)
                .to(
                    newCenterWrapper.querySelector("img"),
                    { y: "0%", duration: 1.25, ease: customEase },
                    0
                )

                // Current Title Animation (Out)
                .to(
                    currentTitle,
                    {
                        y: direction === "down" ? -50 : 50,
                        duration: 1.25,
                        ease: customEase
                    },
                    0
                )

                // New Title Animation (In)
                .to(newTitle, { y: 0, duration: 1.25, ease: customEase }, 0)

                // Current Description Animation (Out)
                .to(
                    currentDescription,
                    {
                        y: direction === "down" ? -20 : 20,
                        duration: 1.25,
                        ease: customEase
                    },
                    0
                )

                // New Description Animation (In)
                .to(
                    newDescription,
                    { y: 0, duration: 1.25, ease: customEase },
                    0
                )

                // Current Counter Animation (Out)
                .to(
                    currentCounter,
                    {
                        y: direction === "down" ? -18 : 18,
                        duration: 1.25,
                        ease: customEase
                    },
                    0
                )

                // New Counter Animation (In)
                .to(newCounter, { y: 0, duration: 1.25, ease: customEase }, 0);
        }, 200);
    }

    // --- Input Handlers ---
    function handleScroll(direction) {
        const now = Date.now();
        // Prevent scroll if animating or throttled
        if (isAnimating || !scrollAllowed) return;
        if (now - lastScrollTime < 1000) return;

        lastScrollTime = now;
        animateSlide(direction);
    }

    // Mouse Wheel Handler
    window.addEventListener(
        "wheel",
        e => {
            e.preventDefault();
            const direction = e.deltaY > 0 ? "down" : "up";
            handleScroll(direction);
        },
        { passive: false }
    );

    // Touch Handlers
    let touchStartY = 0;
    let isTouchActive = false;

    window.addEventListener(
        "touchstart",
        e => {
            console.log("touchstart");
            touchStartY = e.touches[0].clientY;
            isTouchActive = true;
        },
        { passive: false }
    );

    window.addEventListener(
        "touchmove",
        e => {
            e.preventDefault();
            // Prevent scroll if not valid or if animating/throttled
            if (!isTouchActive || isAnimating || !scrollAllowed) return;

            const touchCurrentY = e.touches[0].clientY;
            const difference = touchStartY - touchCurrentY;

            // Check for minimum scroll threshold
            if (Math.abs(difference) > 10) {
                isTouchActive = false;
                // Positive difference = swipe up (next slide = down)
                const direction = difference > 0 ? "down" : "up";
                handleScroll(direction);
            }
        },
        { passive: false }
    );

    window.addEventListener("touchend", () => {
        isTouchActive = false;
    });
});
