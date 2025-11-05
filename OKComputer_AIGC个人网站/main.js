// 全局变量
let particles = [];
let particleSystem;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    initParticles();
    initSkillsChart();
    initScrollAnimations();
    initTypingEffect();
});

// 初始化动画
function initAnimations() {
    // Hero区域动画
    anime.timeline({
        easing: 'easeOutExpo',
        duration: 1000
    })
    .add({
        targets: '.hero-title',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: 500
    })
    .add({
        targets: '.hero-subtitle',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: 200
    }, '-=800')
    .add({
        targets: '.hero-links',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: 300
    }, '-=600');

    // 头像悬停动画
    const avatar = document.querySelector('.avatar');
    avatar.addEventListener('mouseenter', () => {
        anime({
            targets: avatar,
            scale: 1.05,
            rotate: '5deg',
            duration: 300,
            easing: 'easeOutQuad'
        });
    });

    avatar.addEventListener('mouseleave', () => {
        anime({
            targets: avatar,
            scale: 1,
            rotate: '0deg',
            duration: 300,
            easing: 'easeOutQuad'
        });
    });

    // 技能标签悬停动画
    const skillTags = document.querySelectorAll('.skill-tag, .aigc-tool');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            anime({
                targets: tag,
                scale: 1.1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });

        tag.addEventListener('mouseleave', () => {
            anime({
                targets: tag,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });

    // 项目卡片悬停动画
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            anime({
                targets: card,
                translateY: -10,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });

        card.addEventListener('mouseleave', () => {
            anime({
                targets: card,
                translateY: 0,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });

    // 统计数字动画
    const statNumbers = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalText = target.textContent;
                
                if (finalText.includes('.')) {
                    // GPA动画
                    anime({
                        targets: { value: 0 },
                        value: parseFloat(finalText),
                        duration: 2000,
                        easing: 'easeOutQuad',
                        update: function(anim) {
                            target.textContent = anim.animatables[0].target.value.toFixed(2);
                        }
                    });
                } else if (!isNaN(parseInt(finalText))) {
                    // 数字动画
                    anime({
                        targets: { value: 0 },
                        value: parseInt(finalText),
                        duration: 2000,
                        easing: 'easeOutQuad',
                        update: function(anim) {
                            target.textContent = Math.round(anim.animatables[0].target.value) + '%';
                        }
                    });
                }
                
                observer.unobserve(target);
            }
        });
    });

    statNumbers.forEach(stat => observer.observe(stat));
}

// 初始化粒子系统
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    // 使用p5.js创建粒子系统
    new p5((p) => {
        let particles = [];
        const numParticles = 50;

        p.setup = () => {
            const canvas = p.createCanvas(container.offsetWidth, container.offsetHeight);
            canvas.parent(container);
            
            // 创建粒子
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    opacity: p.random(0.3, 0.8)
                });
            }
        };

        p.draw = () => {
            p.clear();
            
            // 更新和绘制粒子
            particles.forEach(particle => {
                // 更新位置
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // 边界检测
                if (particle.x < 0 || particle.x > p.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > p.height) particle.vy *= -1;
                
                // 绘制粒子
                p.fill(255, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
            });
            
            // 绘制连接线
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        const alpha = p.map(dist, 0, 100, 0.3, 0);
                        p.stroke(255, alpha * 255);
                        p.strokeWeight(1);
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };

        p.windowResized = () => {
            p.resizeCanvas(container.offsetWidth, container.offsetHeight);
        };
    });
}

// 初始化技能雷达图
function initSkillsChart() {
    const chartContainer = document.getElementById('skillsChart');
    if (!chartContainer) return;

    const chart = echarts.init(chartContainer);
    
    const option = {
        radar: {
            indicator: [
                { name: '3D建模', max: 100 },
                { name: '视频制作', max: 100 },
                { name: '编程开发', max: 100 },
                { name: 'UI设计', max: 100 },
                { name: 'AIGC工具', max: 100 },
                { name: '硬件开发', max: 100 }
            ],
            radius: '70%',
            axisName: {
                color: '#666',
                fontSize: 12
            },
            splitLine: {
                lineStyle: {
                    color: '#ddd'
                }
            },
            axisLine: {
                lineStyle: {
                    color: '#ddd'
                }
            }
        },
        series: [{
            type: 'radar',
            data: [{
                value: [85, 90, 80, 75, 95, 70],
                name: '技能水平',
                areaStyle: {
                    color: 'rgba(25, 118, 210, 0.3)'
                },
                lineStyle: {
                    color: '#1976D2',
                    width: 2
                },
                itemStyle: {
                    color: '#1976D2'
                }
            }],
            animationDuration: 2000,
            animationEasing: 'cubicOut'
        }]
    };
    
    chart.setOption(option);
    
    // 响应式调整
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

// 初始化滚动动画
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // 为卡片添加交错动画
                if (entry.target.classList.contains('card') || 
                    entry.target.classList.contains('project-card')) {
                    anime({
                        targets: entry.target,
                        opacity: [0, 1],
                        translateY: [30, 0],
                        duration: 800,
                        easing: 'easeOutQuad'
                    });
                }
            }
        });
    }, observerOptions);

    // 观察所有需要动画的元素
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// 初始化打字机效果
function initTypingEffect() {
    const subtitle = document.getElementById('heroSubtitle');
    if (!subtitle) return;

    const text = subtitle.textContent;
    subtitle.textContent = '';
    subtitle.classList.add('typing-text');

    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            // 打字完成后移除闪烁光标
            setTimeout(() => {
                subtitle.classList.remove('typing-text');
            }, 2000);
        }
    };

    // 延迟开始打字效果
    setTimeout(typeWriter, 1500);
}

// 技能标签点击事件
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('skill-tag') || e.target.classList.contains('aigc-tool')) {
        const skillName = e.target.textContent;
        
        // 显示技能详情弹窗
        showSkillModal(skillName);
        
        // 添加点击动画
        anime({
            targets: e.target,
            scale: [1, 1.2, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
    }
});

// 显示技能详情弹窗
function showSkillModal(skillName) {
    const skillDetails = {
        'Blender': '熟练掌握Blender三维建模、动画制作和渲染技术，能够独立完成从建模到后期制作的全流程工作。',
        'UE5': '精通Unreal Engine 5实时渲染技术，擅长制作高质量的实时交互内容和影视级渲染效果。',
        'Python': '具备扎实的Python编程能力，擅长数据可视化、网络爬虫和机器学习项目开发。',
        'Midjourney': '熟练使用Midjourney进行AI艺术创作，能够精准控制生成效果，创作高质量的视觉内容。',
        'ComfyUI': '深入掌握ComfyUI工作流，能够构建复杂的AI图像生成和处理流程。',
        'nanobanana': '熟练使用nanobanana等AI工具，具备丰富的AI内容创作经验。'
    };

    const detail = skillDetails[skillName] || `${skillName} 技能详情正在完善中...`;
    
    // 创建模态框
    const modal = document.createElement('div');
    modal.className = 'skill-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h4>${skillName}</h4>
                <span class="modal-close">&times;</span>
            </div>
            <div class="modal-body">
                <p>${detail}</p>
            </div>
        </div>
    `;
    
    // 添加样式
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        border-radius: 12px;
        padding: 2rem;
        max-width: 500px;
        margin: 2rem;
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(modal);
    
    // 显示动画
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);
    
    // 关闭事件
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.style.cssText = `
        cursor: pointer;
        font-size: 1.5rem;
        color: #999;
        transition: color 0.3s ease;
    `;
    
    closeBtn.addEventListener('click', () => {
        modal.style.opacity = '0';
        modalContent.style.transform = 'scale(0.8)';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeBtn.click();
        }
    });
}

// 导航链接点击事件
document.addEventListener('click', function(e) {
    if (e.target.closest('.nav-links a')) {
        const link = e.target.closest('a');
        const href = link.getAttribute('href');
        
        // 添加点击动画
        anime({
            targets: link,
            scale: [1, 0.95, 1],
            duration: 200,
            easing: 'easeOutQuad'
        });
        
        // 如果是外部链接，直接跳转
        if (href.startsWith('http')) {
            return true;
        }
        
        // 如果是内部页面跳转，添加页面过渡效果
        if (href.endsWith('.html')) {
            e.preventDefault();
            
            // 页面淡出效果
            anime({
                targets: 'body',
                opacity: [1, 0],
                duration: 300,
                easing: 'easeOutQuad',
                complete: () => {
                    window.location.href = href;
                }
            });
        }
    }
});

// 页面进入动画
window.addEventListener('load', () => {
    anime({
        targets: 'body',
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutQuad'
    });
});

// 响应式处理
window.addEventListener('resize', () => {
    // 重新调整粒子系统
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer && particlesContainer.querySelector('canvas')) {
        // p5.js会自动处理resize
    }
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 添加页面加载完成后的额外动画
window.addEventListener('load', () => {
    // 延迟添加一些微妙的动画效果
    setTimeout(() => {
        // 为hero背景添加微妙的浮动效果
        anime({
            targets: '.hero-bg',
            scale: [1, 1.05, 1],
            duration: 20000,
            easing: 'easeInOutSine',
            loop: true
        });
        
        // 为技能雷达图添加脉冲效果
        const skillsChart = document.getElementById('skillsChart');
        if (skillsChart) {
            anime({
                targets: skillsChart,
                scale: [1, 1.02, 1],
                duration: 4000,
                easing: 'easeInOutSine',
                loop: true
            });
        }
    }, 2000);
});