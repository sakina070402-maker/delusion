import { Mesh, Scene, Vector3 } from "@babylonjs/core";

export default class MirrorFloatController {
    private _mesh!: Mesh;
    private _scene!: Scene;

    private _originPos = new Vector3(0, 0, 0);
    private _originRot = new Vector3(0, 0, 0);

    private _timer = 0;

    // 上下抖动范围
    private readonly floatRangeMin = 5;
    private readonly floatRangeMax = 10;

    // 上下抖动速度
    private readonly floatSpeedMin = 1.5;
    private readonly floatSpeedMax = 3.5;

    // 左右位移范围
    private readonly moveXRangeMin = 3;
    private readonly moveXRangeMax = 10;

    // 左右位移速度
    private readonly moveXSpeedMin = 1.2;
    private readonly moveXSpeedMax = 2.8;

    // 前后位移范围
    private readonly moveZRangeMin = 0.2;
    private readonly moveZRangeMax = 0.8;

    // 前后位移速度
    private readonly moveZSpeedMin = 1.0;
    private readonly moveZSpeedMax = 2.2;

    // 左右旋转角度范围
    private readonly rotationRangeMin = 2;
    private readonly rotationRangeMax = 6;

    // 旋转速度
    private readonly rotationSpeedMin = 0.8;
    private readonly rotationSpeedMax = 2.0;

    // 每个镜子随机参数
    private floatRange = 0;
    private floatSpeed = 0;

    private moveXRange = 0;
    private moveXSpeed = 0;

    private moveZRange = 0;
    private moveZSpeed = 0;

    private rotationRange = 0;
    private rotationSpeed = 0;

    private phaseOffset = 0;
    private phaseOffsetX = 0;
    private phaseOffsetZ = 0;
    private phaseOffsetRot = 0;

    public onStart(node: Mesh): void {
        this._mesh = node;
        this._scene = this._mesh.getScene();

        this._originPos.copyFrom(this._mesh.position);
        this._originRot.copyFrom(this._mesh.rotation);

        this.randomizeParameters();
    }

    private randomizeParameters(): void {
        this.floatRange = this.floatRangeMin + Math.random() * (this.floatRangeMax - this.floatRangeMin);
        this.floatSpeed = this.floatSpeedMin + Math.random() * (this.floatSpeedMax - this.floatSpeedMin);

        this.moveXRange = this.moveXRangeMin + Math.random() * (this.moveXRangeMax - this.moveXRangeMin);
        this.moveXSpeed = this.moveXSpeedMin + Math.random() * (this.moveXSpeedMax - this.moveXSpeedMin);

        this.moveZRange = this.moveZRangeMin + Math.random() * (this.moveZRangeMax - this.moveZRangeMin);
        this.moveZSpeed = this.moveZSpeedMin + Math.random() * (this.moveZSpeedMax - this.moveZSpeedMin);

        this.rotationRange = this.rotationRangeMin + Math.random() * (this.rotationRangeMax - this.rotationRangeMin);
        this.rotationSpeed = this.rotationSpeedMin + Math.random() * (this.rotationSpeedMax - this.rotationSpeedMin);

        this.phaseOffset = Math.random() * Math.PI * 2;
        this.phaseOffsetX = Math.random() * Math.PI * 2;
        this.phaseOffsetZ = Math.random() * Math.PI * 2;
        this.phaseOffsetRot = Math.random() * Math.PI * 2;
    }

    public onUpdate(): void {
        const dt = this._scene.getEngine().getDeltaTime() / 1000;
        this._timer += dt;

        const t = this._timer;

        // 上下抖动
        this._mesh.position.y = this._originPos.y + Math.sin(t * this.floatSpeed + this.phaseOffset) * this.floatRange;

        // 左右移动
        this._mesh.position.x = this._originPos.x + Math.sin(t * this.moveXSpeed + this.phaseOffsetX) * this.moveXRange;

        // 前后移动
        this._mesh.position.z = this._originPos.z + Math.sin(t * this.moveZSpeed + this.phaseOffsetZ) * this.moveZRange;

        // 左右旋转
        this._mesh.rotation.y = this._originRot.y + Math.sin(t * this.rotationSpeed + this.phaseOffsetRot) * this.rotationRange;
    }
}
