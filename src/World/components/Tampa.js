import * as THREE from 'three';

class Tampa {
  static create() {
    // create a geometry
    const geometry = new THREE.CylinderGeometry(1.02, 1, 0.07, 38 );

    // create a default (white) Basic material
    const material = new THREE.MeshPhongMaterial();

    // create a Mesh containing the geometry and material
    const mesh = new THREE.Mesh(geometry, material);    
    mesh.castShadow = true;
    
    return mesh;
  }
}


export { Tampa };
