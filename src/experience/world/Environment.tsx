import {
  SRGBColorSpace,
  Texture,
  Scene,
  DirectionalLight,
  Mesh,
  AmbientLight,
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
  public rotatingLight!: DirectionalLight;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;
    //this.setStaticLight();
    this.setRotatingLight();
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

  public setStaticLight(): void {
    this.staticLight = new AmbientLight("white", 5);
    this.scene.add(this.staticLight);
  }

  public setRotatingLight(): void {
    this.rotatingLight = new DirectionalLight("white", 10);
    this.rotatingLight.position.set(0, 0, 0);
    this.scene.add(this.rotatingLight);
  }

  public update(): void {}
}
