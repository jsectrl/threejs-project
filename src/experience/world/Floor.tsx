import {
  Mesh,
  MeshStandardMaterial,
  NearestFilter,
  BoxGeometry,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  Texture,
} from "three";
import Experience from "../Experience";
import type Resources from "../Resources";

interface TextureObject {
  color: Texture;
  ambientOcclusion: Texture;
  normal: Texture;
  height: Texture;
  roughness: Texture;
}

export default class Floor {
  public experience!: Experience;
  public resources!: Resources;
  public scene!: Scene;
  public canvas!: HTMLCanvasElement;
  public textures!: TextureObject;
  public material!: MeshStandardMaterial;
  public geometry!: BoxGeometry;
  public mesh!: Mesh;

  constructor() {
    this.experience = new Experience();
    this.resources = this.experience.resources;
    this.scene = this.experience.scene;
    this.canvas = this.experience.canvas;

    this.setGeometry();
    this.setTextures();
    this.setMaterial();
    this.setMesh();
  }

  public setGeometry(): void {
    this.geometry = new BoxGeometry(3, 0.25, 4);
  }

  public setTextures(): void {
    this.textures = {
      color: this.resources.items.floorColor,
      ambientOcclusion: this.resources.items.floorAmbientOcclusion,
      height: this.resources.items.floorHeight,
      normal: this.resources.items.floorNormal,
      roughness: this.resources.items.floorRoughness,
    };
    this.textures.color.colorSpace = SRGBColorSpace;
    this.textures.color.repeat.set(4, 4);
    this.textures.color.magFilter = NearestFilter;
    this.textures.color.wrapS = RepeatWrapping;
    this.textures.color.wrapT = RepeatWrapping;
  }

  public setMaterial(): void {
    this.material = new MeshStandardMaterial({});
  }

  public setMesh(): void {
    this.mesh = new Mesh(this.geometry, this.material);
    this.mesh.receiveShadow = true;
    this.mesh.position.set(0, -0.25 / 2, 0.25);
    this.scene.add(this.mesh);
  }
}
