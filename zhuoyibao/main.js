// 获取元素
const menuBtn = document.getElementById('menuBtn');
const menuMask = document.getElementById('menuMask');
const closeMenu = document.getElementById('closeMenu');
const cardList = document.querySelectorAll('.card');

// 打开侧边菜单
menuBtn.addEventListener('click', () => {
  menuMask.style.display = 'block';
});

// 关闭菜单
closeMenu.addEventListener('click', () => {
  menuMask.style.display = 'none';
});
// 点击遮罩空白处关闭菜单
menuMask.addEventListener('click', (e) => {
  if (e.target === menuMask) {
    menuMask.style.display = 'none';
  }
});

// 卡片点击弹窗交互
cardList.forEach(card => {
  card.addEventListener('click', function () {
    const num = this.dataset.num;
    alert(`你点击了第${num}个功能卡片`);
  });
});

// 页面加载完成提示
window.addEventListener('load', () => {
  console.log('移动端页面加载完成');
});