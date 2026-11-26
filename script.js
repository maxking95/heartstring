
// 页面加载完成后执行
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Heartstring!");

    // 获取所有导航链接
    const links = document.querySelectorAll("nav a");

    // 点击导航时显示对应页面区域
    links.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("正在访问：" + link.textContent);
        });
    });

   
    // 优化后的鼠标追随光晕
    const cursorGlow = document.querySelector(".cursor-glow");

    if (
        cursorGlow &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
        let mouseX = -500;
        let mouseY = -500;
        let ticking = false;

        document.addEventListener("pointermove", function (event) {
            mouseX = event.clientX - 130;
            mouseY = event.clientY - 130;

            if (!ticking) {
                ticking = true;

                requestAnimationFrame(function () {
                    cursorGlow.style.transform =
                        `translate3d(${mouseX}px, ${mouseY}px, 0)`;

                    ticking = false;
                });
            }
        });
    }


});
// ===== Scroll Reveal =====

const sections = document.querySelectorAll(".content-section");

const observer = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

sections.forEach(function (section) {
    observer.observe(section);
});