import { SpotLight, ShadowGenerator, Scene } from "@babylonjs/core";

export default class SpotlightShadowSetup
{
    private _light!: SpotLight;
    private _shadowGen!: ShadowGenerator;
    private _scene!: Scene;

    public onStart(node: SpotLight): void
    {
        this._light = node;
        this._scene = this._light.getScene();

        this._shadowGen = new ShadowGenerator(1024, this._light);
        this._shadowGen.useBlurExponentialShadowMap = true;
        this._shadowGen.setDarkness(0.6);
        this._shadowGen.bias = 0.001;
        this._shadowGen.normalBias = 0.002;

        this._light.shadowMinZ = 0.1;
        this._light.shadowMaxZ = 15;

        this._scene.meshes.forEach(mesh => {
            if (!mesh.name.startsWith("__"))
            {
                this._shadowGen.addShadowCaster(mesh, true);
            }
        });
    }
}
