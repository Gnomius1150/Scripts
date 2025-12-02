document.addEventListener('DOMContentLoaded', function() {
    const textElement = document.getElementById('animated-text');
    const text = textElement.textContent;
    textElement.textContent = '';
    
    text.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.opacity = '0';
        span.style.transform = 'translateY(10px)';
        span.style.transition = `all 0.4s ease ${i * 0.05}s`;
        
        textElement.appendChild(span);
        
        setTimeout(() => {
            span.style.opacity = '1';
            span.style.transform = 'translateY(0)';
        }, 10);
    });
});
