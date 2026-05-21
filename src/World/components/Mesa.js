import * as THREE from 'three';

class Mesa {
  static create() {
    // create a geometry
    const geometry = new THREE.CylinderGeometry(20, 20, 0.5, 15);

    // create a default (white) Basic material
    const material = new THREE.MeshPhongMaterial();

    // create a Mesh containing the geometry and material
    const mesh = new THREE.Mesh(geometry, material);    
    mesh.castShadow = true;
    
    return mesh;
  }
}


export { Mesa };
