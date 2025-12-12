import * as THREE from 'three';

// 测试Three.js是否正确加载
export function testThreeJS() {
  console.log('Testing Three.js...');
  console.log('THREE version:', THREE.REVISION);

  // 测试WebGL支持
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

  if (!gl) {
    console.error('WebGL is not supported');
    return false;
  }

  console.log('WebGL is supported');
  console.log('WebGL Version:', gl.getParameter(gl.VERSION));
  console.log('WebGL Vendor:', gl.getParameter(gl.VENDOR));
  console.log('WebGL Renderer:', gl.getParameter(gl.RENDERER));

  return true;
}