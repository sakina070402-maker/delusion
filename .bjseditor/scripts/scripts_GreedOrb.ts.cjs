var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../DELLUSION/src/scripts/GreedOrb.ts
var GreedOrb_exports = {};
__export(GreedOrb_exports, {
  default: () => GreedOrb
});
module.exports = __toCommonJS(GreedOrb_exports);
var GreedOrb = class {
  static {
    __name(this, "GreedOrb");
  }
  _mesh;
  _scene;
  floatSpeed = 1.2;
  floatRange = 12;
  _originY = 0;
  _time = 0;
  onStart(node) {
    this._mesh = node;
    this._scene = this._mesh.getScene();
    this._originY = this._mesh.position.y;
    this._time = 0;
  }
  onUpdate() {
    const dt = this._scene.getEngine().getDeltaTime() / 1e3;
    this._time += dt;
    this._mesh.position.y = this._originY + Math.sin(this._time * this.floatSpeed) * this.floatRange;
    this._mesh.rotation.y += dt * 0.4;
  }
};
