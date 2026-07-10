export default [
  {
    name: "environmentMapTexture",
    type: "cubeTexture",
    path: [
      "textures/environmentMap/px.png",
      "textures/environmentMap/nx.png",
      "textures/environmentMap/py.png",
      "textures/environmentMap/ny.png",
      "textures/environmentMap/pz.png",
      "textures/environmentMap/nz.png",
    ],
  },
  { name: "houseModel", type: "gltfModel", path: "models/house/house.gltf" },
  { name: "spiderModel", type: "gltfModel", path: "models/spider/spider.glb" },
  { name: "antModel", type: "gltfModel", path: "models/ant/ant.glb" },
  { name: "waspModel", type: "gltfModel", path: "models/wasp/wasp.glb" },
  { name: "ratModel", type: "gltfModel", path: "models/rat/rat.glb" },
  { name: "mothModel", type: "gltfModel", path: "models/moth/moth.glb" },
  { name: "roachModel", type: "gltfModel", path: "models/roach/roach.glb" },

  {
    name: "mountainModel",
    type: "gltfModel",
    path: "models/mountain/scene.gltf",
  },
  { name: "proFont", type: "font", path: "fonts/Kanit_ExtraBoldItalic.json" },
  {
    name: "floorColor",
    type: "texture",
    path: "textures/floor/baseColor.jpg",
  },
  {
    name: "floorAmbientOcclusion",
    type: "texture",
    path: "textures/floor/ambientOcclusion.jpg",
  },
  {
    name: "floorHeight",
    type: "texture",
    path: "textures/floor/height.png",
  },
  {
    name: "floorNormal",
    type: "texture",
    path: "textures/floor/normal.jpg",
  },
  {
    name: "floorRoughness",
    type: "texture",
    path: "textures/floor/roughness.jpg",
  },
];
