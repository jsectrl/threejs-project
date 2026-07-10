import {
  SRGBColorSpace,
  Texture,
  Scene,
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  Color,
  Vector3,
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
    this.setEnvironmentMap();
    //this.setStaticLight();
    this.setRotatingLight();
  }

  public setEnvironmentMap(): void {
    this.environmentMap = {
      intensity: 0.4,
      texture: this.resources.items.environmentMapTexture,
      updateMaterials: () => {
        this.scene.traverse((child) => {
          if (
            child instanceof Mesh &&
            child.material instanceof MeshStandardMaterial
          ) {
            child.material.envMap = this.environmentMap.texture;
            child.material.envMapIntensity = this.environmentMap.intensity;
            child.material.needsUpdate = true;
          }
        });
      },
    };
    this.environmentMap.texture.colorSpace = SRGBColorSpace;
    this.scene.background = new Color("black");
    this.environmentMap.updateMaterials();
  }

  public setStaticLight(): void {
    this.staticLight = new AmbientLight("white", 0.5);
    this.scene.add(this.staticLight);
  }

  public setRotatingLight(): void {
    this.rotatingLight = new DirectionalLight("#12375e", 10);
    this.rotatingLight.position.set(0, 0, 4);
    this.scene.add(this.rotatingLight);
  }

  public update(): void {
    this.rotatingLight.position.x =
      4 * Math.cos(this.experience.time.elapsed / 3000);
    this.rotatingLight.position.z =
      4 * Math.sin(this.experience.time.elapsed / 3000);
  }
}
