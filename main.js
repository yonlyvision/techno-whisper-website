// Configuration
const WHATSAPP_PHONE_NUMBER = "13435758084"; // Updated per client request
const TOTAL_FRAMES = 31;
const FRAME_RATE = 200; // milliseconds per frame (~5 fps) for a very slow, dramatic build

// Logo Animation Logic (Canvas with Background Removal)
const animatedLogoCanvas = document.getElementById("animated-logo");
const ctx = animatedLogoCanvas ? animatedLogoCanvas.getContext("2d", { willReadFrequently: true }) : null;
let currentFrame = 1;
let loadedFrames = 0;
const preloadedImages = [];

for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    const frameNumber = String(i).padStart(3, '0');
    // Preload image
    img.src = `assets/frame-TW/ezgif-frame-${frameNumber}.jpg`;
    preloadedImages.push(img);
}

function drawLogoFrame() {
    if (!ctx || currentFrame > TOTAL_FRAMES) return;

    const img = preloadedImages[currentFrame - 1];

    // If the image is not yet loaded, wait and try again
    if (!img.complete) {
        setTimeout(drawLogoFrame, 50);
        return;
    }

    if (currentFrame === 1 && img.naturalWidth) {
        // Initialize canvas resolution on the first frame
        animatedLogoCanvas.width = img.naturalWidth;
        animatedLogoCanvas.height = img.naturalHeight;
    }

    // Draw the JPEG onto the canvas
    ctx.drawImage(img, 0, 0, animatedLogoCanvas.width, animatedLogoCanvas.height);

    // Grab pixel data
    const imgData = ctx.getImageData(0, 0, animatedLogoCanvas.width, animatedLogoCanvas.height);
    const data = imgData.data;

    // Process pixels to completely remove the black background
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const lum = (r * 0.299 + g * 0.587 + b * 0.114);

        if (lum < 15) {
            // Absolute black or dark compression artifact
            data[i + 3] = 0; // Alpha = 0 (Transparent)
        } else if (lum < 40) {
            // Anti-alias softening for the very edge of the logo
            data[i + 3] = Math.floor(((lum - 15) / 25) * 255);
        }
    }

    // Put modified pixels back
    ctx.putImageData(imgData, 0, 0);

    currentFrame++;
    setTimeout(drawLogoFrame, FRAME_RATE);
}

// Start animation on load
window.addEventListener('DOMContentLoaded', () => {
    drawLogoFrame();
    loadTransparentLogo("nav-logo-canvas", "assets/nav-logo.png");
    loadTransparentLogo("footer-logo-canvas", "assets/nav-logo.png");
});

// Canvas Background Removal Utility function
function loadTransparentLogo(canvasId, imgSrc) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.src = imgSrc;

    img.onload = () => {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        // Draw the JPEG/PNG onto the canvas
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Grab pixel data
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        // Process pixels to completely remove the absolute black background
        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            // Check if pixel is pure black or very dark
            const lum = (r * 0.299 + g * 0.587 + b * 0.114);
            if (lum < 20) {
                // Completely transparent
                data[i + 3] = 0;
            } else if (lum < 50) {
                // Smooth anti-aliasing edge
                data[i + 3] = Math.floor(((lum - 20) / 30) * 255);
            }
        }

        // Put modified pixels back
        ctx.putImageData(imgData, 0, 0);
    };
}


// Modal Logic
const quoteModal = document.getElementById("quoteModal");
const contactModal = document.getElementById("contactModal");

function openQuoteModal() {
    quoteModal.style.display = "flex";

    // GSAP Entry Animations
    gsap.fromTo("#quoteModal .modal-content",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
    );

    gsap.fromTo("#quoteModal .modal-title span",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, delay: 0.3, duration: 1, ease: "power4.out" }
    );

    gsap.fromTo("#quoteModal .form-group",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, delay: 0.6, duration: 0.8, ease: "power3.out" }
    );

    setTimeout(() => {
        document.getElementById("make").focus();
    }, 500); // slightly delayed focus due to animation
}

function closeQuoteModal() {
    quoteModal.style.display = "none";
    document.getElementById("quoteForm").reset();

    // Reset magnetic tilt when closing
    const content = quoteModal.querySelector('.modal-content');
    if (content) {
        content.style.transform = `scale(1) rotateX(0deg) rotateY(0deg) translate(0px, 0px)`;
    }
}

function openContactModal() {
    contactModal.style.display = "flex";

    // GSAP Entry Animations
    gsap.fromTo("#contactModal .modal-content",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
    );

    gsap.fromTo("#contactModal .modal-title span",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, delay: 0.3, duration: 1, ease: "power4.out" }
    );

    gsap.fromTo("#contactModal .contact-card",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, delay: 0.5, duration: 0.8, ease: "power3.out" }
    );
}

function closeContactModal() {
    contactModal.style.display = "none";

    // Reset magnetic tilt when closing
    const content = contactModal.querySelector('.modal-content');
    if (content) {
        content.style.transform = `scale(1) rotateX(0deg) rotateY(0deg) translate(0px, 0px)`;
    }
}

// Close modal when clicking outside of the content
window.onclick = function (event) {
    if (event.target === quoteModal) {
        closeQuoteModal();
    } else if (event.target === contactModal) {
        closeContactModal();
    }
}

// Magnetic Modal Interaction (Translating GSAP to Vanilla)
const modalContents = document.querySelectorAll(".modal-content");
modalContents.forEach((modalContent) => {
    modalContent.addEventListener("mousemove", (e) => {
        const r = modalContent.getBoundingClientRect();
        // Calculate mouse position relative to center of the card
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;

        // Gentle tilt mapping (Adjusted from GSAP snippet values for pure CSS 3D Transforms)
        const moveX = x * 0.05;
        const moveY = y * 0.05;
        const rotateX = -y * 0.015;
        const rotateY = x * 0.015;

        modalContent.style.transition = "transform 0.1s ease-out";
        modalContent.style.transform = `scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate(${moveX}px, ${moveY}px)`;
    });

    modalContent.addEventListener("mouseleave", () => {
        // Return to resting state smoothly
        modalContent.style.transition = "transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)";
        modalContent.style.transform = `scale(1) rotateX(0deg) rotateY(0deg) translate(0px, 0px)`;
    });
});

// Generate payload according to Schema
function generateWhatsAppLink(event) {
    event.preventDefault(); // Prevent standard form submission

    const btn = document.getElementById("wa-submit-btn");
    btn.textContent = "Redirecting...";
    btn.style.opacity = "0.7";

    // Grab Data
    const make = document.getElementById("make").value.trim();
    const model = document.getElementById("model").value.trim();

    // Gather selected checkboxes
    const checkboxes = document.querySelectorAll('input[name="issue_type"]:checked');
    let selectedIssues = [];
    checkboxes.forEach((cb) => {
        if (cb.value !== "Other") {
            selectedIssues.push(cb.value);
        }
    });

    // Grab custom issue description (if Other is checked or if they just typed something)
    const customIssue = document.getElementById("issue").value.trim();

    // Format the issues string
    let finalIssuesStr = selectedIssues.join(", ");
    if (customIssue) {
        finalIssuesStr += finalIssuesStr ? ` - Other: ${customIssue}` : customIssue;
    }

    if (!finalIssuesStr) {
        finalIssuesStr = "Not specified.";
    }

    // Construct Payload
    const message = `Hi! I need a repair quote.\nMake: ${make}\nModel: ${model}\nIssues: ${finalIssuesStr}`;

    // URL Encode & Decode Phone Number
    const encodedMessage = encodeURIComponent(message);
    const decodedNumber = atob(OBFUSCATED_WA);
    const finalURI = `https://wa.me/${decodedNumber}?text=${encodedMessage}`;

    // Execute Redirect ("Trigger")
    setTimeout(() => {
        window.location.href = finalURI;
        btn.textContent = "Sent!";
        // Reset modal logic after short delay
        setTimeout(() => closeQuoteModal(), 1000);
    }, 600);
}

// =====================================
// Premium Glass Button Spotlight Effect
// =====================================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.glass-btn').forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            button.style.setProperty('--mouse-x', x + '%');
            button.style.setProperty('--mouse-y', y + '%');
        });
        button.addEventListener('mouseleave', () => {
            button.style.setProperty('--mouse-x', '50%');
            button.style.setProperty('--mouse-y', '50%');
        });
    });
});

// =========================================
// GLOBAL CONFIGURATION
// =========================================
const OBFUSCATED_WA = "MTM0MzU3NTgwODQ="; // Base64 for 13435758084
// To deter basic scrapers from lifting the phone number in plain text.

// =====================================
// Custom Contact Link Handler
// =====================================
function openContactWhatsApp() {
    const decodedNumber = atob(OBFUSCATED_WA);
    const message = "Hello! I would like a quote for a repair.";
    const finalURI = `https://wa.me/${decodedNumber}?text=${encodeURIComponent(message)}`;
    window.open(finalURI, "_blank", "noopener,noreferrer");
}

// =====================================
// Anti-Snoop Security Measures
// =====================================
// Disable Right-Click Context Menu
document.addEventListener('contextmenu', event => event.preventDefault());

// Disable common developer shortcut keys (F12, Ctrl+Shift+I, Ctrl+U)
document.onkeydown = function (e) {
    if (e.keyCode == 123) { // F12
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { // View Source
        return false;
    }
};

// =====================================
// Google Review Link Handler
// =====================================
document.addEventListener('DOMContentLoaded', () => {
    const reviewBtn = document.getElementById('google-review-link');
    if (reviewBtn) {
        reviewBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.open("https://g.page/r/CbyxocXOsGZeEBM/review", "_blank", "noopener,noreferrer");
        });
    }
});
// =====================================
// Hero WebGL Nebula Background
// =====================================
function initHeroNebula() {
    const canvas = document.getElementById('hero-nebula-canvas');
    if (!canvas) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
        console.warn('WebGL not supported for the Nebula background.');
        return;
    }

    function resizeCanvas() {
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function createShader(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.error('Shader compile error:', gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    function createProgram(vertexShader, fragmentShader) {
        const program = gl.createProgram();
        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.error('Program link error:', gl.getProgramInfoLog(program));
            gl.deleteProgram(program);
            return null;
        }
        return program;
    }

    const vertexShaderSource = document.getElementById('vertexShader').textContent;
    const fragmentShaderSource = document.getElementById('fragmentShader').textContent;

    const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
    if (!vertexShader || !fragmentShader) return;

    const program = createProgram(vertexShader, fragmentShader);
    if (!program) return;

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uMouse = gl.getUniformLocation(program, 'uMouse');

    const positions = new Float32Array([
        -1, -1,
        1, -1,
        -1, 1,
        1, 1,
    ]);
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    // Track mouse over the whole window for the nebula perspective shift
    window.addEventListener('mousemove', (e) => {
        mouse.targetX = e.clientX / window.innerWidth;
        // Invert Y so up is positive in GL
        mouse.targetY = 1.0 - (e.clientY / window.innerHeight);
    });

    let startTime = Date.now();
    function render() {
        const currentTime = (Date.now() - startTime) * 0.001;

        // Smooth mouse follow
        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        gl.clearColor(0.0, 0.0, 0.0, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);

        gl.uniform1f(uTime, currentTime);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform2f(uMouse, mouse.x, mouse.y);

        const positionLocation = gl.getAttribLocation(program, 'position');
        gl.enableVertexAttribArray(positionLocation);
        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
        gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        requestAnimationFrame(render);
    }

    // Start loop
    render();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initHeroNebula);
