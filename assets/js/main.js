// Update footer year; open external links in a new tab
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('a[href^="http"]').forEach(a=>{
  a.setAttribute('target','_blank');
  a.setAttribute('rel','noopener noreferrer');
});
