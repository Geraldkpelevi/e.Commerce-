function backgroundImageSlider() {
    const slider = document.querySelector(".slider-container");
    const titleEl = document.getElementById("sliderTitle");
    const descEl = document.getElementById("sliderDescription");

    // All slides
    const slides = [
        {
            image: "https://themesflat.co/html/modave/images/slider/slider-chicHaven.jpg",
            title: "Elegent Women Stylish Clothing Collection",
            description: "Discover a modern collection of men’s stylish clothing designed for confidence and comfort."
        },
        {
            image: "https://img.kwcdn.com/product/fancy/ae24c47c-ee88-402a-9b5b-8e40923b2466.jpg?imageView2/2/w/800/q/70/format/avif",
            title: "Kids Fresh & Modern Outfits for Every Occasion",
            description: "Upgrade your style with trend-forward outfits made from high-quality fabrics and smart tailoring."
        },
        {
            image: "https://berlin-lifestyle.myshopify.com/cdn/shop/files/hero1-2.5x-min.webp?v=1686901151&width=2000",
            title: "Premium Men’s Stylish Clothing Collection",
            description: "Discover a modern collection of men’s stylish clothing designed for confidence  and comfort. From casual wear to refined outfits, each piece blends quality fabrics with trend-forward designs. Perfect for daily wear, events, or professional settings," 
             
        },
        {
            image: "https://img.pikbest.com/wp/202403/laptop-tablet-grey-isolated-3d-render-of-and-phone-set-mockup_9823434.jpg!bw700",
            title: "Cutting-Edge Electronics for Modern Living",
            description: "Explore our range of high-performance electronics designed to simplify and enhance your lifestyle. From smart gadgets and home devices to audio-visual equipment, each product combines innovation, quality, and sleek design. Stay connected, entertained, and efficient with electronics that deliver reliability, style, and the latest technology for every need."
        },
        {
            image: "https://img.freepik.com/premium-photo/modern-interior-design-yellow-armchair-sofa-living-room-with-mock-up-poster-frame_143683-8405.jpg?w=996",
            title: "Elegant and Modern Furniture Collection",
            description: "Upgrade your space with our stylish and functional furniture collection. From contemporary sofas and tables to ergonomic chairs and storage solutions, each piece combines quality craftsmanship with modern design. Perfect for home or office, our furniture enhances comfort, aesthetics, and organization, creating spaces that are both practical and visually stunning"
        }
    ];

    let index = 0;

    // Function to change the slide
    function changeSlide() {
    const slide = slides[index];

    // slider.style.opacity = 0; // fade out

    setTimeout(() => {
        slider.style.backgroundImage = `
            linear-gradient(40deg, rgba(241, 159, 132, 0)),
            url(${slide.image})
        `;
        slider.style.backgroundSize = "full 100vh";
        slider.style.backgroundPosition = "center";
        // slider.style.marginTop = "10px";
       

        titleEl.textContent = slide.title;
        descEl.textContent = slide.description.slice(0, 120);

        

        // Change text color dynamically
        if (index === 0) {
            titleEl.style.color = "white";
            descEl.style.color = "wheat";
        } else if (index === 1) {
            titleEl.style.color = "white";
            descEl.style.color = "wheat";
        } else if (index === 2) {
            titleEl.style.color = "white";
            descEl.style.color = "wheat";
        } else if (index === 3) {
            titleEl.style.color = "white";
            descEl.style.color = "wheat";
        } else {
            titleEl.style.color = "white";
            descEl.style.color = "wheat";
          

        }

        // slider.style.opacity = 1; // fade in
    }, 500);
}


    // Show first slide
    changeSlide();

    // Change slide every 3 seconds
    setInterval(() => {
        index++;
        if (index >= slides.length) index = 0; // loop back

        changeSlide();
    }, 3000);
}

window.onload = backgroundImageSlider;
