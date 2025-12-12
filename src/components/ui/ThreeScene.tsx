import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // 创建场景
    const scene = new THREE.Scene();

    // 添加雾效增强深度感
    scene.fog = new THREE.Fog(0x0f0f23, 30, 200);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 10, 30);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x0f0f23, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    // 创建更多几何体
    const geometries = [
      { geo: new THREE.BoxGeometry(4, 4, 4), pos: [-10, 0, 0], color: 0x8b5cf6 },
      { geo: new THREE.SphereGeometry(2.5, 32, 32), pos: [0, 0, 0], color: 0x3b82f6 },
      { geo: new THREE.ConeGeometry(3, 5, 12), pos: [10, 0, 0], color: 0xec4899 },
      { geo: new THREE.TorusGeometry(2, 0.8, 16, 100), pos: [-5, 0, -8], color: 0x10b981 },
      { geo: new THREE.OctahedronGeometry(3), pos: [5, 0, -8], color: 0xf59e0b },
      { geo: new THREE.TetrahedronGeometry(3), pos: [0, 5, 5], color: 0xef4444 },
      { geo: new THREE.IcosahedronGeometry(2.5), pos: [-8, -3, 5], color: 0x8b5a2b },
    ];

    const meshes: THREE.Mesh[] = [];
    geometries.forEach((item) => {
      const material = new THREE.MeshPhongMaterial({
        color: item.color,
        emissive: item.color,
        emissiveIntensity: 0.2,
        shininess: 100,
        transparent: true,
        opacity: 0.8,
        wireframe: Math.random() > 0.5,
      });

      const mesh = new THREE.Mesh(item.geo, material);
      mesh.position.set(item.pos[0], item.pos[1], item.pos[2]);
      mesh.userData.originalY = item.pos[1];
      mesh.userData.originalX = item.pos[0];
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      meshes.push(mesh);
      scene.add(mesh);
    });

    // 创建大量粒子
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 3000;
    const positions = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 100;
      positions[i + 1] = (Math.random() - 0.5) * 100;
      positions[i + 2] = (Math.random() - 0.5) * 100;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // 添加颜色属性
    const colors = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      colors[i] = 0.545 + Math.random() * 0.1;
      colors[i + 1] = 0.365 + Math.random() * 0.1;
      colors[i + 2] = 0.965 + Math.random() * 0.035;
    }
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.1,
      transparent: true,
      opacity: 0.6,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // 添加网格地面
    const gridHelper = new THREE.GridHelper(100, 50, 0x4c1d95, 0x4c1d9533);
    gridHelper.position.y = -15;
    scene.add(gridHelper);

    // 环境光
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    // 多个方向光
    const directionalLights = [
      { color: 0x8b5cf6, pos: [50, 50, 50] },
      { color: 0x3b82f6, pos: [-50, 50, -50] },
      { color: 0xec4899, pos: [0, 50, 100] },
      { color: 0x10b981, pos: [0, -30, 0] },
    ];

    directionalLights.forEach(light => {
      const dirLight = new THREE.DirectionalLight(light.color, 0.6);
      dirLight.position.set(light.pos[0], light.pos[1], light.pos[2]);
      dirLight.castShadow = true;
      scene.add(dirLight);
    });

    // 点光源增加动态效果
    const pointLight = new THREE.PointLight(0xffffff, 0.8, 30);
    scene.add(pointLight);

    // 动画循环
    let scrollY = 0;
    const animate = () => {
      requestAnimationFrame(animate);

      const time = Date.now() * 0.001;

      // 获取滚动值
      scrollY = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const scrollProgress = scrollY / maxScroll;

      // 复杂的几何体动画
      meshes.forEach((mesh, index) => {
        // 基础旋转
        mesh.rotation.x += 0.005 + index * 0.001;
        mesh.rotation.y += 0.008 + index * 0.002;

        // 根据滚动的复杂运动
      const originalY = parseFloat(mesh.userData.originalY || 0);
      const originalX = parseFloat(mesh.userData.originalX || 0);

      mesh.position.y = originalY + Math.sin(time * 2 + index) * 0.5;
      mesh.position.x = originalX + Math.cos(time + index) * 0.3;

      // 滚动影响
      mesh.position.y += Math.sin(scrollProgress * Math.PI * 4 + index) * 3;
      });

      // 相机环绕运动
      const radius = 40;
      camera.position.x = Math.sin(scrollProgress * Math.PI * 2) * radius;
      camera.position.y = 10 + Math.sin(scrollProgress * Math.PI) * 15;
      camera.position.z = Math.cos(scrollProgress * Math.PI * 2) * radius;
      camera.lookAt(0, 0, 0);

      // 更新雾效
      const fog = scene.fog as THREE.Fog;
      if (fog) {
        fog.near = 30 + scrollProgress * 20;
        fog.far = 150 + scrollProgress * 100;
      }

      // 粒子系统动画
      particles.rotation.y += 0.001;
      particles.rotation.x = Math.sin(time * 0.5) * 0.2;

      // 点光源动态移动
      pointLight.position.x = Math.sin(time * 2) * 20;
      pointLight.position.z = Math.cos(time * 2) * 20;
      pointLight.position.y = 10 + Math.sin(time * 3) * 5;

      renderer.render(scene, camera);
    };

    animate();

    // 监听窗口大小
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 z-0" />;
};

export default ThreeScene;