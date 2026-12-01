import { FreeCamera, Scene } from "@babylonjs/core";

export default class LockCamera {
    private _camera!: FreeCamera;
    private _scene!: Scene;
    public onStart(): void {
        const node = (this as any).node;
        if (!(node instanceof FreeCamera)) return;
        this._camera = node;
        this._scene = this._camera.getScene();
        this._scene.onBeforeRenderObservable.add(()=>{
            this._camera.inputs.clear();
            this._camera.detachControl();
        })
    }
}
