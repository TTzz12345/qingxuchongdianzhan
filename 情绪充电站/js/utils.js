// 工具函数

// 随机数生成
export const random = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// 防抖函数
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// 节流函数
export const throttle = (func, limit) => {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// 生成渐变
export const generateGradient = (color1, color2) => {
    return `linear-gradient(135deg, ${color1}, ${color2})`;
};

// 淡入效果
export const fadeIn = (element, duration = 300) => {
    element.style.opacity = '0';
    element.style.display = 'block';
    let start = performance.now();
    
    const animate = (time) => {
        let progress = time - start;
        let opacity = Math.min(progress / duration, 1);
        element.style.opacity = opacity;
        
        if (progress < duration) {
            requestAnimationFrame(animate);
        }
    };
    
    requestAnimationFrame(animate);
};

// 淡出效果
export const fadeOut = (element, duration = 300) => {
    element.style.opacity = '1';
    let start = performance.now();
    
    const animate = (time) => {
        let progress = time - start;
        let opacity = Math.max(1 - progress / duration, 0);
        element.style.opacity = opacity;
        
        if (progress < duration) {
            requestAnimationFrame(animate);
        } else {
            element.style.display = 'none';
        }
    };
    
    requestAnimationFrame(animate);
};

// 复制到剪贴板
export const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Failed to copy text: ', err);
        return false;
    }
};

// 保存图片
export const saveImage = (canvas, filename = 'doodle.png') => {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL();
    link.click();
};

// 生成唯一ID
export const generateId = () => {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

// 检查是否为移动设备
export const isMobile = () => {
    return window.innerWidth < 768;
};

// 获取画布坐标
export const getCanvasCoordinates = (event, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    let x, y;
    if (event.touches && event.touches.length > 0) {
        x = (event.touches[0].clientX - rect.left) * scaleX;
        y = (event.touches[0].clientY - rect.top) * scaleY;
    } else {
        x = (event.clientX - rect.left) * scaleX;
        y = (event.clientY - rect.top) * scaleY;
    }
    
    return { x, y };
};

// 显示提示信息
export const showToast = (message, duration = 2000) => {
    // 创建toast元素
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    // 添加样式
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.padding = '12px 24px';
    toast.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    toast.style.color = 'white';
    toast.style.borderRadius = '4px';
    toast.style.fontSize = '14px';
    toast.style.zIndex = '9999';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    
    // 添加到页面
    document.body.appendChild(toast);
    
    // 显示toast
    setTimeout(() => {
        toast.style.opacity = '1';
    }, 100);
    
    // 隐藏并移除toast
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, duration);
};

// 切换类
export const toggleClass = (element, className) => {
    element.classList.toggle(className);
};

// 添加类
export const addClass = (element, className) => {
    element.classList.add(className);
};

// 移除类
export const removeClass = (element, className) => {
    element.classList.remove(className);
};

// 检查类是否存在
export const hasClass = (element, className) => {
    return element.classList.contains(className);
};

// 设置样式
export const setStyle = (element, styles) => {
    Object.assign(element.style, styles);
};

// 获取样式
export const getStyle = (element, property) => {
    return window.getComputedStyle(element)[property];
};

// 移动元素
export const moveElement = (element, targetX, targetY, duration = 300) => {
    const startX = element.offsetLeft;
    const startY = element.offsetTop;
    const distanceX = targetX - startX;
    const distanceY = targetY - startY;
    let startTime = null;
    
    const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // 使用缓动函数
        const easeOutQuad = progress * (2 - progress);
        
        element.style.left = `${startX + distanceX * easeOutQuad}px`;
        element.style.top = `${startY + distanceY * easeOutQuad}px`;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };
    
    requestAnimationFrame(animate);
};

// 检查颜色是否为亮色
export const isLightColor = (color) => {
    // 移除可能的#符号
    color = color.replace('#', '');
    
    // 将颜色转换为RGB
    const r = parseInt(color.substring(0, 2), 16);
    const g = parseInt(color.substring(2, 4), 16);
    const b = parseInt(color.substring(4, 6), 16);
    
    // 计算亮度 (0-255)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    
    // 如果亮度 > 128，则认为是亮色
    return brightness > 128;
};

// 获取随机温暖内容
export const getRandomWarmth = () => {
    const warmths = [
        // 情绪小贴士
        {
            type: 'tip',
            text: '慌的时候，试试盯着窗外的树看10秒，让呼吸慢下来。',
            illustration: '🌳'
        },
        {
            type: 'tip',
            text: '不开心时，可以试着写下三件今天让你感激的小事。',
            illustration: '📝'
        },
        {
            type: 'tip',
            text: '深呼吸是最好的解压方式：吸气4秒，屏息4秒，呼气6秒。',
            illustration: '💨'
        },
        {
            type: 'tip',
            text: '给自己一个温暖的拥抱，身体会释放出安心的信号。',
            illustration: '🤗'
        },
        {
            type: 'tip',
            text: '喝一杯温水，照顾好身体，心情也会慢慢好起来。',
            illustration: '💧'
        },
        {
            type: 'tip',
            text: '闭上眼睛，想象你最喜欢的地方，让思绪短暂逃离。',
            illustration: '🌄'
        },
        // 暖心话
        {
            type: 'warm',
            text: '你已经做得很好了，慢慢来，一切都会好起来的。',
            illustration: '💖'
        },
        {
            type: 'warm',
            text: '今天的你也很可爱，记得给自己一个微笑。',
            illustration: '😊'
        },
        {
            type: 'warm',
            text: '不要害怕，你永远不是一个人在战斗。',
            illustration: '🤝'
        },
        {
            type: 'warm',
            text: '每一个努力的日子，都在为更好的自己铺路。',
            illustration: '🌟'
        },
        {
            type: 'warm',
            text: '生活有时候会有点苦，但你可以自己加一点糖。',
            illustration: '🍬'
        },
        // ASCII艺术画
        {            type: 'art',            text: '这里有一朵小花，送给可爱的你',            illustration: '🌼'        },        {            type: 'art',            text: '给你一个温暖的小太阳',            illustration: '☀️'        },        {
            type: 'art',
            text: '温暖小爱心',
            illustration: '   💖💖💖💖  \n💖💖💖💖💖💖💖\n💖💖💖💖💖💖💖💖\n💖💖💖💖💖💖💖💖\n 💖💖💖💖💖💖\n   💖💖💖💖\n     💖💖'
        },
        {
            type: 'art',
            text: '一只可爱的小猫',
            illustration: '\n🐱\n\n  /\\_/\\\n ( o.o )\n  > ^ <'
        }
    ];
    
    return warmths[random(0, warmths.length - 1)];
};