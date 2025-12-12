import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

const SaturnScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  // 使用 useRef 存储滚动状态，解决闭包陷阱，保证由于 React 更新导致的数据丢失问题
  const scrollState = useRef({
    target: 0,    // 目标进度 (0-1)
    current: 0,   // 当前平滑进度
    velocity: 0   // 滚动速度（用于特效）
  });

  useEffect(() => {
    if (!mountRef.current) return;

    // --- 1. 性能优先配置 ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.002);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false, // 后期处理开启时关闭抗锯齿
      powerPreference: 'high-performance',
      depth: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    // 【关键优化】强制使用 1倍像素比。
    // 在高分屏上开启 Bloom 如果用 2倍/3倍像素比，GPU 负载会爆炸导致卡顿。
    renderer.setPixelRatio(1);
    renderer.toneMapping = THREE.ReinhardToneMapping;
    mountRef.current.appendChild(renderer.domElement);

    // --- 2. 资源准备 ---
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

    // --- 3. 后期处理 (辉光) ---
    const renderScene = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.2,  // 稍微降低强度
      0.4,
      0.85
    );
    const composer = new EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);

    // --- 4. 场景物体构建 (减少粒子数，提升性能) ---

    // 遮挡核心
    const coreGeometry = new THREE.SphereGeometry(9.5, 32, 32);
    const coreMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const saturnCore = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(saturnCore);

    // 土星本体 (减少到 10000)
    const createSaturnBody = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 10000; // 优化数量
      const positions = [];
      const colors = [];
      const color1 = new THREE.Color(0xffaa33);
      const color2 = new THREE.Color(0xd4af37);
      const color3 = new THREE.Color(0xcd853f);

      for (let i = 0; i < count; i++) {
        const r = 10 + Math.random() * 0.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);
        positions.push(x, y, z);

        const lat = Math.abs(y);
        let c = new THREE.Color();
        if (lat < 2) c.copy(color1);
        else if (lat < 5) c.copy(color2);
        else c.copy(color3);
        c.offsetHSL(0, 0, (Math.random() - 0.5) * 0.2);
        colors.push(c.r, c.g, c.b);
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 0.6, // 粒子变少，尺寸稍微调大一点填补空隙
        map: particleTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      return new THREE.Points(geometry, material);
    };
    const saturnParticles = createSaturnBody();
    scene.add(saturnParticles);

    // 土星环 (减少到 20000)
    const createSaturnRings = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 20000; // 优化数量
      const positions = [];
      const colors = [];
      const innerColor = new THREE.Color(0xffeebb);
      const outerColor = new THREE.Color(0x78a1bb);

      for (let i = 0; i < count; i++) {
        let rad = 0;
        const belt = Math.random();
        if (belt < 0.3) rad = 14 + Math.random() * 4;
        else if (belt < 0.4) continue;
        else if (belt < 0.8) rad = 20 + Math.random() * 5;
        else rad = 26 + Math.random() * 3;

        const angle = Math.random() * Math.PI * 2;
        const x = Math.cos(angle) * rad;
        const z = Math.sin(angle) * rad;
        // 简化厚度计算
        const y = (Math.random() - 0.5) * 0.2;

        positions.push(x, y, z);

        const normalizedRad = (rad - 14) / 15;
        const c = innerColor.clone().lerp(outerColor, normalizedRad);
        colors.push(c.r, c.g, c.b);
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 0.35,
        map: particleTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const rings = new THREE.Points(geometry, material);
      rings.rotation.x = -Math.PI / 6;
      rings.rotation.z = -Math.PI / 8;
      return rings;
    };
    const saturnRings = createSaturnRings();
    scene.add(saturnRings);

    // 星空 (保持少量)
    const createStars = () => {
      const geometry = new THREE.BufferGeometry();
      const count = 2000;
      const positions = [];
      for (let i = 0; i < count; i++) {
        positions.push((Math.random() - 0.5) * 600, (Math.random() - 0.5) * 600, (Math.random() - 0.5) * 600);
      }
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        size: 0.8, color: 0xffffff, map: particleTexture,
        transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending
      });
      return new THREE.Points(geometry, material);
    };
    scene.add(createStars());

    scene.add(new THREE.AmbientLight(0x404040, 0.5));
    const sunLight = new THREE.DirectionalLight(0xffffff, 1);
    sunLight.position.set(50, 20, 30);
    scene.add(sunLight);

    // --- 5. 路径系统 ---
    // 定义一条更平滑、范围更广的曲线
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 10, 70),      // 1. 正面远景
      new THREE.Vector3(50, 20, 30),     // 2. 侧面拉近
      new THREE.Vector3(20, 40, 0),      // 3. 顶部俯视 (高潮点)
      new THREE.Vector3(-40, 10, -30),   // 4. 背面回望
      new THREE.Vector3(0, -30, 60),     // 5. 底部仰视
    ]);

    // --- 6. 事件监听 (监听页面滚动) ---
    const handleScroll = () => {
      // 获取页面滚动进度
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;

      // 将滚动进度映射到3D视角 (0-1)
      scrollState.current.target = scrollProgress;
    };

    // 监听页面滚动事件
    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- 7. 动画循环 ---
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();

      // 自转动画
      saturnParticles.rotation.y = time * 0.04;
      saturnCore.rotation.y = time * 0.04;
      saturnRings.rotation.z -= 0.001;

      // 滚动逻辑 (Lerp 插值实现平滑)
      const state = scrollState.current;
      // 让 current 慢慢追上 target，0.05 是平滑系数
      state.current += (state.target - state.current) * 0.05;

      // 计算速度用于特效
      state.velocity = Math.abs(state.target - state.current);

      // 获取路径点
      // 保护机制：确保 getPointAt 参数永远在 0-1 之间
      const p = Math.max(0, Math.min(1, state.current));
      const point = curve.getPointAt(p);

      camera.position.copy(point);
      camera.lookAt(0, 0, 0);

      // 动态 FOV 特效：速度越快，FOV 越大（拉伸感）
      // 基础 60，最大加到 80
      const targetFov = 60 + state.velocity * 400;
      camera.fov += (targetFov - camera.fov) * 0.1;
      camera.updateProjectionMatrix();

      composer.render();
      requestAnimationFrame(animate);
    };

    animate();

    // --- 8. 清理 ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      composer.dispose();
    };
  }, []);

  return (
    <div ref={mountRef} className="fixed inset-0 bg-black overflow-hidden">
      {/* 提示文案 */}
      <div className="absolute bottom-10 left-0 w-full text-center pointer-events-none z-10">
        <p className="text-white/50 text-sm tracking-[0.2em] animate-pulse">
          SCROLL TO FLY
        </p>
      </div>
    </div>
  );
};

export default SaturnScene;