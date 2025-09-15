import * as THREE from "three";
import Experience from "../Experience.js";

const CARD_WIDTH = 0.856 * 10;
const CARD_HEIGHT = 0.5398 * 10;

export default class IDCard {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;
    this.group = new THREE.Group();
    this.group.name = "ID_Card";
    this.setGeometry();
    this.setTextures();
    this.setMaterial();
    this.setMesh();
  }

  setGeometry() {
    this.geometry = new THREE.PlaneGeometry(CARD_WIDTH, CARD_HEIGHT);
  }

  setTextures() {
    this.textures = {};

    this.textures.front = this.resources.items.idCardFront;
    this.textures.front.colorSpace = THREE.SRGBColorSpace;

    this.textures.back = this.resources.items.idCardBack;
    this.textures.back.colorSpace = THREE.SRGBColorSpace;
  }

  setMaterial() {
    this.materialFront = new THREE.MeshStandardMaterial({
      map: this.textures.front,
      // alphaTest: 0.1,
      transparent: true,
      metalness: 0.35,
      envMap: this.experience.resources.items.environmentMapHdr,
      envMapIntensity: 0.65,
      roughness: 0.075,
      envMapRotation: Math.PI,
    });
    this.materialBack = new THREE.MeshStandardMaterial({
      map: this.textures.back,
      // alphaTest: 0.1,
      transparent: true,
      metalness: 0.15,
      envMap: this.experience.resources.items.environmentMapHdr,
      envMapIntensity: 1.35,
      roughness: 0.075,
      envMapRotation: Math.PI,
    });
  }

  setMesh() {
    this.meshFront = new THREE.Mesh(this.geometry, this.materialFront);
    this.meshFront.position.y = 0.01;
    this.meshFront.position.z = 0.01;
    this.group.add(this.meshFront);

    this.meshBack = new THREE.Mesh(this.geometry, this.materialBack);
    this.meshBack.position.y = 0.01;
    this.meshBack.rotation.y = Math.PI;
    this.group.add(this.meshBack);

    this.scene.add(this.group);
    this.group.rotation.y = Math.PI /2;
  }
}
