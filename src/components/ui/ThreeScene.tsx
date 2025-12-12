import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// 这些模块是 three.js 自带的，不需要额外 npm install 其他包
// 在 Vite 中通常可以直接这样引入
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
const SaturnScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // --- 1. 资源准备：动态生成粒子纹理 ---
    // 为了避免引入外部图片导致跨域或加载问题，我们用 Canvas 画一个发光圆
    const getSprite = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const context = canvas.getContext('2d');
      if (context) {
        const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(255,255,255,1)');
        gradient.addColorStop(0.2, 'rgba(240,255,240,0.6)');
        gradient.addColorStop(0.5, 'rgba(128,128,128,0.1)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        context.fillStyle = gradient;
        context.fillRect(0, 0, 32, 32);
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    };
    const particleTexture = getSprite();

    // --- 2. 基础场景设置 ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.002); // 使用指数雾，过渡更自然

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 15, 60);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false, // 开启后期处理时通常关闭原生抗锯齿以提升性能
      powerPreference: 'high-performance',
      stencil: false,
      depth: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ReinhardToneMapping; // 更好的色彩映射
    mountRef.current.appendChild(renderer.domElement);

    // --- 3. 后期处理 (Bloom 辉光) ---
    const renderScene = new RenderPass(scene, camera);

    // 参数: 分辨率, 强度, 半径, 阈值
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.5,  // 强度：关键参数，越高越亮
      0.4,  // 半径
      0.85  // 阈值：只有超过这个亮度的像素才会发光
    );

    const composer = new EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);

    // --- 4. 土星实体核心 (遮挡用) ---
    // 在粒子内部放一个黑色球体，用来遮挡背后的粒子，创造体积感
    const coreGeometry = new THREE.SphereGeometry(9.5, 32, 32);
    const coreMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const saturnCore = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(saturnCore);

    // --- 5. 土星本体粒子 ---
    const createSaturnBody = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 20000;
      const positions = [];
      const colors = [];
      const sizes = [];

      const color1 = new THREE.Color(0xffaa33); // 金橙色
      const color2 = new THREE.Color(0xd4af37); // 暗金色
      const color3 = new THREE.Color(0xcd853f); // 秘鲁色

      for (let i = 0; i < count; i++) {
        // 球体表面分布
        const r = 10 + Math.random() * 0.5; // 半径略大于核心
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);

        positions.push(x, y, z);

        // 颜色条纹生成 logic (利用 y 轴坐标模拟纬度条纹)
        const lat = Math.abs(y);
        let c = new THREE.Color();
        if (lat < 2) c.copy(color1);
        else if (lat < 5) c.copy(color2);
        else c.copy(color3);

        // 随机微调颜色
        c.offsetHSL(0, 0, (Math.random() - 0.5) * 0.2);
        colors.push(c.r, c.g, c.b);

        sizes.push(Math.random() * 1.5);
      }

      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));

      const material = new THREE.PointsMaterial({
        size: 0.5,
        map: particleTexture, // 使用圆形纹理
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        depthWrite: false, // 关键：防止粒子相互遮挡产生黑边
        blending: THREE.AdditiveBlending,
      });

      return new THREE.Points(geometry, material);
    };

    const saturnParticles = createSaturnBody();
    scene.add(saturnParticles);

    // --- 6. 优化的土星环 ---
    const createSaturnRings = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 60000; // 更多粒子，但更细小
      const positions = [];
      const colors = [];

      const innerColor = new THREE.Color(0xffeebb); // 内部暖白
      const outerColor = new THREE.Color(0x78a1bb); // 外部冷蓝

      for (let i = 0; i < count; i++) {
        // 环的半径分布，模拟几个主要环带
        let rad = 0;
        const belt = Math.random();

        // 模拟环缝 (Cassini Division): 避开 19-21 这个区间
        if (belt < 0.3) rad = 14 + Math.random() * 4;       // 内环 (14-18)
        else if (belt < 0.4) continue;                      // 缝隙 (跳过)
        else if (belt < 0.8) rad = 20 + Math.random() * 5;  // 主环 (20-25)
        else rad = 26 + Math.random() * 3;                  // 外环 (26-29)

        const angle = Math.random() * Math.PI * 2;

        // 极薄的 y 轴厚度
        const dist = Math.random();
        const thickness = Math.pow(dist, 2) * 0.4; // 边缘薄，中间稍厚
        const y = (Math.random() - 0.5) * thickness;

        const x = Math.cos(angle) * rad;
        const z = Math.sin(angle) * rad;

        positions.push(x, y, z);

        // 颜色插值
        const normalizedRad = (rad - 14) / 15;
        const c = innerColor.clone().lerp(outerColor, normalizedRad);
        // 增加亮度变化
        const brightness = 0.5 + Math.random() * 0.5;
        colors.push(c.r * brightness, c.g * brightness, c.b * brightness);
      }

      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 0.25, // 粒子更小更细腻
        map: particleTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const rings = new THREE.Points(geometry, material);
      rings.rotation.x = -Math.PI / 6; // 稍微倾斜
      rings.rotation.z = -Math.PI / 8;
      return rings;
    };

    const saturnRings = createSaturnRings();
    scene.add(saturnRings);

    // --- 7. 背景星空 ---
    const createStars = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 3000;
      const positions = [];
      const colors = [];

      for (let i = 0; i < count; i++) {
        const x = (Math.random() - 0.5) * 600;
        const y = (Math.random() - 0.5) * 600;
        const z = (Math.random() - 0.5) * 600;
        positions.push(x, y, z);

        // 星星颜色随机微调
        const starType = Math.random();
        let c = new THREE.Color(0xffffff);
        if (starType > 0.9) c = new THREE.Color(0xaaaaaa); // 暗星
        else if (starType > 0.7) c = new THREE.Color(0xffddaa); // 暖星
        else if (starType > 0.5) c = new THREE.Color(0xaaddff); // 冷星

        colors.push(c.r, c.g, c.b);
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 0.8,
        map: particleTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
      });
      return new THREE.Points(geometry, material);
    };
    const stars = createStars();
    scene.add(stars);

    // --- 8. 环境光照 ---
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    // 添加一个主光源模拟太阳
    const sunLight = new THREE.DirectionalLight(0xffffff, 1);
    sunLight.position.set(50, 20, 30);
    scene.add(sunLight);

    // --- 9. 动画循环 ---
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();

      // 旋转
      saturnParticles.rotation.y = time * 0.05;
      saturnCore.rotation.y = time * 0.05; // 核心也要一起转（如果有纹理的话）

      // 环的旋转需要根据自身的倾角轴
      saturnRings.rotation.z -= 0.001;

      // 简单的鼠标/滚动交互模拟 (围绕土星缓慢漂浮)
      const camX = Math.sin(time * 0.1) * 50;
      const camZ = Math.cos(time * 0.1) * 50;
      camera.position.x = camX;
      camera.position.z = camZ;
      camera.lookAt(0, 0, 0);

      // 必须使用 composer 渲染而不是 renderer
      composer.render();
      requestAnimationFrame(animate);
    };

    animate();

    // Resize 处理
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      composer.dispose(); // 记得销毁后期
      // 释放几何体和材质内存...
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 bg-black" />;
};

export default SaturnScene;