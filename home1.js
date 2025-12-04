function backgroundImagechanger() {
    const section = document.querySelector(".slider-container");
    const h1 = document.getElementById("sliderTitle");
    const h3 = document.getElementById("sliderDescription");

    if (!section || !h1 || !h3) {
        console.error("Slider elements not found!");
        return;
    }

    let index = 0;

    setInterval(() => {

        if (index === 0) {
            section.style.backgroundImage = `
                linear-gradient(40deg,rgba(0,0,0,0.7)),
                url("https://img.freepik.com/premium-photo/digital-painting-portrait-beautiful-girl-with-hat-people-portraits_743855-17834.jpg")
            `;

            h1.innerHTML = "Premium Women’s Stylish Clothing Collection";
            h3.innerHTML = "Discover a modern collection of men’s stylish clothing designed for confidence and comfort.";

            h1.style.color = "rgba(166, 34, 34, 1)";
            h3.style.color = "rgba(195, 184, 184, 1)";
        }

        else if (index === 1) {
            section.style.backgroundImage = `
                linear-gradient(40deg,rgba(0,0,0,0.7)),
                url("https://innovexpanse.com/wp-content/uploads/2024/07/kids-modeling-career.jpg")
            `;

            h1.innerHTML = "Kids Fresh & Modern Outfits for Every Occasion";
            h3.innerHTML = "Discover a modern collection of men’s stylish clothing designed for confidence and comfort.";

            h1.style.color = "rgba(166, 34, 34, 1)";
            h3.style.color = "rgba(195, 184, 184, 1)";
        }
        else if (index === 2) {
            section.style.backgroundImage = `
                linear-gradient(40deg,rgba(0,0,0,0.6)),
                url("https://berlin-lifestyle.myshopify.com/cdn/shop/files/hero1-2.5x-min.webp?v=1686901151&width=2000")
            `;

            h1.innerHTML = "Premium Men’s Stylish Clothing Collection";
            h3.innerHTML = "Discover a modern collection of men’s stylish clothing designed for confidence and comfort.";

            h1.style.color = "rgba(166, 34, 34, 1)";
            h3.style.color = "rgba(195, 184, 184, 1)";
        }
        else if (index === 3) {
            section.style.backgroundImage = `
                linear-gradient(40deg,rgba(0,0,0,0.6)),
                url("https://img.pikbest.com/wp/202403/laptop-tablet-grey-isolated-3d-render-of-and-phone-set-mockup_9823434.jpg!bw700")
            `;

            h1.innerHTML = "Cutting-Edge Electronics for Modern Living";
            h3.innerHTML = "Explore our range of high-performance electronics designed to simplify and enhance your lifestyle.";

            h1.style.color = "rgba(166, 34, 34, 1)";
            h3.style.color = "rgba(195, 184, 184, 1)";
        }
        else if (index === 4) {
            section.style.backgroundImage = `
                linear-gradient(40deg,rgba(0,0,0,0.6)),
                url("https://tse3.mm.bing.net/th/id/OIP.UVYZoBaonB8neU1jFQ3xbQHaEo?rs=1&pid=ImgDetMain&o=7&rm=3")
            `;

            h1.innerHTML = "Luxury Jewelry Collection";
            h3.innerHTML = "Discover elegant, handcrafted jewelry designed to elevate any look with timeless beauty, premium materials, and captivating sparkle for every occasion.";

            h1.style.color = "rgba(166, 34, 34, 1)";
            h3.style.color = "rgba(195, 184, 184, 1)";
        }

        else {
            section.style.backgroundImage = `
                linear-gradient(40deg,rgba(0,0,0,0.7)),
                url("https://img.freepik.com/premium-photo/modern-interior-design-yellow-armchair-sofa-living-room-with-mock-up-poster-frame_143683-8405.jpg?w=996")
            `;

            h1.innerHTML = "Elegant and Modern Furniture Collection";
            h3.innerHTML = "Upgrade your space with our stylish and functional furniture collection. From contemporary sofas and tables to ergonomic chairs and storage solutions, each piece combines quality craftsmanship with modern design. Perfect for home or office, our furniture enhances comfort, aesthetics, and organization, creating spaces that are both practical and visually ";

            h1.style.color = "rgba(166, 34, 34, 1)";
            h3.style.color = "rgba(195, 184, 184, 1)";
        }

        index = (index + 1) % 6;

    }, 3000);
}
