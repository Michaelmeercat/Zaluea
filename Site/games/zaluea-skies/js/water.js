// Ocean surface: one large plane that follows the camera; all detail is in the shader.
import * as THREE from '../lib/three.module.min.js';
import { waterMaterial } from './shaders.js';

export class Water {
  constructor(scene) {
    const geo = new THREE.PlaneGeometry(64000, 64000, 4, 4);
    geo.rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(geo, waterMaterial());
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 0;
    scene.add(this.mesh);
  }

  update(cam) {
    this.mesh.position.set(Math.round(cam.x / 256) * 256, 0, Math.round(cam.z / 256) * 256);
  }
}
