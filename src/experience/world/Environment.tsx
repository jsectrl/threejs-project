import { SRGBColorSpace, Texture, Scene } from "three";
import * as THREE from "three";
import Experience from "../Experience";
import type Resources from "../Resources";

interface EnviromentMap {
  intensity: number;
  texture: Texture;
  updateMaterials: Function;
}

export default class Environment {
  public experience: Experience;
  public resources: Resources;
  public scene: Scene;
  public environmentMap!: EnviromentMap;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;
    this.setEnvironmentMap();
    //this.setAmbientLight();
  }

  public setEnvironmentMap(): void {
    this.environmentMap = {
      intensity: 0.4,
      texture: this.resources.items.environmentMapTexture,
      updateMaterials: () => {
        this.scene.traverse((child) => {
          if (
            child instanceof THREE.Mesh &&
            child.material instanceof THREE.MeshStandardMaterial
          ) {
            child.material.envMap = this.environmentMap.texture;
            child.material.envMapIntensity = this.environmentMap.intensity;
            child.material.needsUpdate = true;
          }
        });
      },
    };
    this.environmentMap.texture.colorSpace = SRGBColorSpace;
    this.scene.background = new THREE.Color("#50b8de");
    this.environmentMap.updateMaterials();
  }

  public setAmbientLight(): void {
    const light = new THREE.AmbientLight("white"); // soft white light

    this.scene.add(light);
  }
}
