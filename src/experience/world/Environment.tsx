import {
  SRGBColorSpace,
  Texture,
  Scene,
  DirectionalLight,
  Mesh,
  AmbientLight,
  Vector3,
} from "three";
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
  public staticLight!: AmbientLight;
  public directionalLight!: DirectionalLight;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;
    //this.setAmbientLight();
    this.setDirectionalLight();
    this.setEnvironmentMap();
  }

  public setEnvironmentMap(): void {
    this.environmentMap = {
      intensity: 1,
      texture: this.resources.items.environmentMapTexture,
      updateMaterials: () => {
        this.scene.traverse((child) => {
          if (child instanceof Mesh) {
            child.material.envMap = this.environmentMap.texture;
            child.material.envMapIntensity = this.environmentMap.intensity;
            child.material.needsUpdate = true;
          }
        });
      },
    };
    this.environmentMap.texture.colorSpace = SRGBColorSpace;
    this.scene.environment = this.environmentMap.texture;
    //this.scene.background = this.environmentMap.texture;
    this.environmentMap.updateMaterials();
  }

  public setAmbientLight(): void {
    this.staticLight = new AmbientLight("white", 0.5);
    this.scene.add(this.staticLight);
  }

  public setDirectionalLight(): void {
    this.directionalLight = new DirectionalLight("#59b7d9", 2);
    this.directionalLight.position.set(-2, 0, 15);
    this.directionalLight.lookAt(new Vector3(0, 0, 0));
    this.scene.add(this.directionalLight);
  }

  public update(): void {}
}
