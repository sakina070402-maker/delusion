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

// ../../DELLUSION/src/scripts/fpsCamera.ts
var fpsCamera_exports = {};
__export(fpsCamera_exports, {
  run: () => run
});
module.exports = __toCommonJS(fpsCamera_exports);
function run(scene, owner) {
  const cam = owner;
  cam.attachControl(true);
  cam.speed = 0.04;
  cam.keysUp.push(87);
  cam.keysDown.push(83);
  cam.keysLeft.push(65);
  cam.keysRight.push(68);
}
__name(run, "run");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  run
});
