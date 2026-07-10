import { CubeTextureLoader, Texture, TextureLoader } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import EventEmitter from "../utils/EventEmitter";
import { FontLoader } from "three/examples/jsm/Addons.js";

export default class Resources extends EventEmitter {
  public sources: Array<any>;
  public items: Record<string, Texture> = {};
  public loaders = {
    cubeTextureLoader: new CubeTextureLoader(),
    gltfLoader: new GLTFLoader(),
    fontLoader: new FontLoader(),
    textureLoader: new TextureLoader(),
  };
  public toLoad: number;
  public loaded = 0;
  public font: any;

  constructor(sources: Array<any>) {
    super();
    this.sources = sources;
    this.toLoad = this.sources.length;
    this.startLoading();
  }

  public startLoading(): void {
    for (const source of this.sources) {
      if (source.type == "cubeTexture") {
        this.loaders.cubeTextureLoader.load(source.path, (file) => {
          this.sourceLoaded(source, file);
        });
      } else if (source.type == "gltfModel") {
        this.loaders.gltfLoader.load(source.path, (file) => {
          this.sourceLoaded(source, file);
        });
      } else if (source.type == "font") {
        this.loaders.fontLoader.load(source.path, (file) => {
          this.sourceLoaded(source, file);
          this.font = file;
        });
      } else if (source.type == "texture") {
        this.loaders.textureLoader.load(source.path, (file) => {
          this.sourceLoaded(source, file);
        });
      }
    }
  }

  public sourceLoaded(source: any, file: any): void {
    this.items[source.name] = file;
    this.loaded++;

    if (this.loaded === this.toLoad) {
      this.trigger("ready");
    }
  }
}
