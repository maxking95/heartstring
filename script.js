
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

});
