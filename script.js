// Wait for DOM to load
document.addEventListener("DOMContentLoaded", (event) => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initial Hero Animations
    const tl = gsap.timeline();

    // Navbar animation
    tl.from(".navbar", {
        y: -100,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });

    // Title lines staggered
    tl.from(".hero-title span", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    }, "-=0.4");

    // Description fade in
    tl.from(".hero-desc", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.4");

    // CTA Button fade in
    tl.from(".hero-cta", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.6");

    // Cup animation
    tl.from(".hero-image-wrapper", {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    }, "-=1.0");

    // Floating Coffees entrance
    tl.from(".dec-coffee img", {
        scale: 0,
        opacity: 0,
        rotation: 180,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.5)"
    }, "-=0.8");
    
    // Navbar scroll effect
    window.addEventListener("scroll", () => {
        const nav = document.querySelector(".navbar");
        if (window.scrollY > 50) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }
    });

    // Initialize Lucide Icons
    lucide.createIcons();

    // Section 2: Diferenciales Animations
    gsap.from(".diferenciales .section-title", {
        scrollTrigger: {
            trigger: ".diferenciales",
            start: "top 80%"
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });

    gsap.from(".premium-card", {
        scrollTrigger: {
            trigger: ".cards-wrapper",
            start: "top 85%"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Section 3: Interactive Products Showcase
    const sbProducts = [
        {
            title: "Caramel Frappuccino",
            desc: "Una deliciosa mezcla de espresso rico y audaz, combinada con hielo, dulzura de vainilla y coronada con un toque generoso de caramelo.",
            tipo: "Bebida Fría Licuada",
            notas: "Caramelo y café tostado",
            ingredientes: "Hielo, leche, caramelo, crema batida",
            intensidad: "Suave",
            estilo: "Indulgente",
            img: "040c8b8d83f6fbd7a772f8eb67adb78a-removebg-preview.png",
            bg: "#f2e3d5"
        },
        {
            title: "Matcha Cream Frappuccino",
            desc: "Una bebida cremosa y refrescante que combina el distintivo sabor del auténtico té verde matcha japonés con leche y hielo.",
            tipo: "Bebida Fría sin Café",
            notas: "Té verde vainilla dulzona",
            ingredientes: "Té matcha, leche, hielo, vainilla, crema",
            intensidad: "Media",
            estilo: "Refrescante",
            img: "41b3f510d86b2fd348aa71ac64f4af59-removebg-preview.png",
            bg: "#dceada"
        },
        {
            title: "Java Chip Frappuccino",
            desc: "El paraíso de los amantes del chocolate con salsa mocha, chips crujientes Frappuccino, y una abundante crema batida.",
            tipo: "Bebida Fría Licuada",
            notas: "Chocolate intenso y cacao",
            ingredientes: "Salsa mocha, chips, café, leche, hielo",
            intensidad: "Fuerte",
            estilo: "Postre en vaso",
            img: "5905bcbacc562235740e0b8242fe532e-removebg-preview.png",
            bg: "#e8dccb"
        },
        {
            title: "Strawberry Acai Refresher",
            desc: "Refrescante combinación dulce con notas de fruta de la pasión, fresas reales y extracto de té verde vigorizante.",
            tipo: "Bebida Refrescante Frutal",
            notas: "Fresa crujiente y acai perfumado",
            ingredientes: "Base de fresa, extracto de té, liofilizadas",
            intensidad: "Ligera",
            estilo: "Frutal y vibrante",
            img: "7fd1850e20c00d8ef133306f4f6a5491-removebg-preview.png",
            bg: "#f7d6de"
        },
        {
            title: "Nitro Cold Brew",
            desc: "Nuestro exclusivo Cold Brew de extracción lenta infundido con nitrógeno para crear una dulce y aterciopelada textura en cascada.",
            tipo: "Café Frío de Especialidad",
            notas: "Cacao oscuro y malta tostada",
            ingredientes: "Café Cold Brew 100% arábica, Nitrógeno",
            intensidad: "Muy Fuerte",
            estilo: "Intenso y cremoso",
            img: "a931669295a2bad67e2da96994277940-removebg-preview.png",
            bg: "#d8c8b8"
        }
    ];

    const ipBg = document.getElementById("interactive-bg");
    const ipMainImg = document.getElementById("ip-main-img");
    const ipTitle = document.getElementById("ip-title");
    const ipDesc = document.getElementById("ip-desc");
    const ipTipo = document.getElementById("ip-tipo");
    const ipNotas = document.getElementById("ip-notas");
    const ipIngredientes = document.getElementById("ip-ingredientes");
    const ipIntensidad = document.getElementById("ip-intensidad");
    const ipEstilo = document.getElementById("ip-estilo");
    const thumbs = document.querySelectorAll(".ip-thumb");

    let isAnimating = false;

    // Optional entrance animation for the section
    gsap.from(".ip-container > *", {
        scrollTrigger: {
            trigger: ".interactive-products",
            start: "top 70%"
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    thumbs.forEach(thumb => {
        thumb.addEventListener("click", () => {
            if (isAnimating) return;
            if (thumb.classList.contains("active")) return;
            
            isAnimating = true;
            
            // Update active class
            thumbs.forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");
            
            const index = thumb.getAttribute("data-index");
            const data = sbProducts[index];
            
            // Update background color immediately smoothly
            ipBg.style.backgroundColor = data.bg;
            
            // GSAP Animations specifically for swapping content
            const tl = gsap.timeline({
                onComplete: () => { isAnimating = false; }
            });
            
            // Animate out main elements
            tl.to([ipTitle, ipDesc, ".ip-feature"], {
                y: -15,
                opacity: 0,
                duration: 0.25,
                stagger: 0.03,
                ease: "power1.inOut"
            }, 0)
            .to(ipMainImg, {
                y: -30,
                scale: 0.9,
                opacity: 0,
                duration: 0.3,
                ease: "power1.inOut"
            }, 0);
            
            // Swap data logic
            tl.call(() => {
                ipMainImg.src = data.img;
                ipTitle.textContent = data.title;
                ipDesc.textContent = data.desc;
                ipTipo.textContent = data.tipo;
                ipNotas.textContent = data.notas;
                ipIngredientes.textContent = data.ingredientes;
                ipIntensidad.textContent = data.intensidad;
                ipEstilo.textContent = data.estilo;
                
                // Reset positions right away (prep for enter animation)
                gsap.set([ipTitle, ipDesc, ".ip-feature"], { y: 20 });
                gsap.set(ipMainImg, { y: 30, scale: 0.8 });
            });
            
            // Animate in the main elements back
            tl.to([ipTitle, ipDesc, ".ip-feature"], {
                y: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.05,
                ease: "back.out(1.2)"
            })
            .to(ipMainImg, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.6,
                ease: "back.out(1.5)"
            }, "-=0.3");
        });
    });

    // Section 4: Vertical Timeline Animations
    // Title animation
    gsap.from(".timeline-section .section-title, .timeline-hero-desc", {
        scrollTrigger: {
            trigger: ".timeline-section",
            start: "top 75%"
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    // Sequential Flow -> Step -> Stamp Animation
    const flowBlocks = gsap.utils.toArray(".tl-flow");
    flowBlocks.forEach((flow) => {
        const step = flow.nextElementSibling;
        if (!step || !step.classList.contains("tl-step")) return;
        
        const stamp = step.querySelector(".tl-stamp");
        
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: flow,
                start: "top 80%", // Trigger when the flow path enters
                toggleActions: "play none none reverse"
            }
        });

        // 1. Draw Flow organically from top to bottom
        tl.fromTo(flow, 
            { opacity: 0, height: 0 },
            { opacity: 1, height: 180, duration: 0.8, ease: "power2.inOut" }
        )
        // 2. Reveal Step Card
        .to(step, {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "back.out(1.2)"
        }, "-=0.2")
        // 3. Stamp Impact
        .to(stamp, {
            scale: 1,
            opacity: 0.85,
            rotation: () => Math.random() * 20 - 10, // Slight random offset for realism (-10deg to 10deg)
            duration: 0.4,
            ease: "back.out(3)" // Strong bounce for impact
        }, "+=0.1");
    });

});
