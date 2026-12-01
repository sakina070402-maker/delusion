import { Mesh, Scene, Vector3, PointerEventTypes, PBRMaterial, Color3 } from "@babylonjs/core";

interface DustData {
    mesh: Mesh;
    velocity: Vector3;
}

export default class VirusFloatController {
    private _mesh!: Mesh;
    private _scene!: Scene;
    private _originPos = {x:0,y:0,z:0};
    private _timer = 0;

    private readonly FloatRangeMin = 4;
    private readonly FloatRangeMax = 9;
    private readonly FloatSpeedMin = 10;
    private readonly FloatSpeedMax = 8;
    private readonly DriftRangeMin = 2;
    private readonly DriftRangeMax = 5;
    private readonly RotateSpeedMin = 3;
    private readonly RotateSpeedMax = 7;

    private floatRange = 0;
    private floatSpeed = 0;
    private driftRange = 0;
    private rotateSpeed = 0;
    private phaseOffset = 0;

    private _isBroken = false;
    private readonly count = 25;
    private _dustList: DustData[] = [];

    public onStart(node: Mesh): void {
        this._mesh = node;
        this._scene = this._mesh.getScene();
        this._originPos.x = this._mesh.position.x;
        this._originPos.y = this._mesh.position.y;
        this._originPos.z = this._mesh.position.z;

        this.floatRange = this.FloatRangeMin + Math.random() * (this.FloatRangeMax - this.FloatRangeMin);
        this.floatSpeed = this.FloatSpeedMin + Math.random() * (this.FloatSpeedMax - this.FloatSpeedMin);
        this.driftRange = this.DriftRangeMin + Math.random() * (this.DriftRangeMax - this.DriftRangeMin);
        this.rotateSpeed = this.RotateSpeedMin + Math.random() * (this.RotateSpeedMax - this.RotateSpeedMin);
        this.phaseOffset = Math.random() * Math.PI * 2;
        this._timer = 0;

        this._mesh.isPickable = true;
        this._scene.onPointerObservable.add((info) => {
            if(info.type === PointerEventTypes.POINTERPICK && info.pickInfo?.hit && info.pickInfo.pickedMesh === this._mesh && !this._isBroken)
            {
                this.BreakVirus();
            }
        })
    }

    private BreakVirus()
    {
        this._isBroken = true;
        this._mesh.setEnabled(false);

        const dustMat = new PBRMaterial("dustMat", this._scene);
        dustMat.albedoColor = new Color3(1, 0.25, 0.25);
        dustMat.emissiveColor = new Color3(1, 0.15, 0.15);
        dustMat.emissiveIntensity = 2.4;
        dustMat.disableLighting = true;

        // 核心：获取模型包围盒几何中心，无视轴心偏移
        const center = this._mesh.getBoundingInfo().boundingBox.centerWorld;

        for(let i = 0; i < this.count; i++)
        {
            const dust = Mesh.CreateSphere("dust", 8, 1, this._scene);
            dust.position.copyFrom(center);
            dust.material = dustMat;
            dust.alwaysSelectAsActiveMesh = true;

            const vel = new Vector3(
                (Math.random() - 0.5) * 1.8,
                Math.random() * 2.8 + 1.4,
                (Math.random() - 0.5) * 1.8
            );
            this._dustList.push({mesh: dust, velocity: vel});
        }
    }

    public onUpdate(): void {
        if(this._isBroken)
        {
            const dt = this._scene.getEngine().getDeltaTime() / 1000;
            for(const d of this._dustList)
            {
                d.mesh.position.addInPlace(d.velocity.multiplyByFloats(dt,dt,dt));
                d.mesh.rotation.y += dt * 1.5;
            }
            return;
        }

        const dt = this._scene.getEngine().getDeltaTime() / 1000;
        this._timer += dt;
        const t = this._timer + this.phaseOffset;

        this._mesh.position.y = this._originPos.y + Math.sin(t * this.floatSpeed) * this.floatRange;
        this._mesh.position.x = this._originPos.x + Math.sin(t * 0.8) * this.driftRange;
        this._mesh.position.z = this._originPos.z + Math.cos(t * 1.1) * this.driftRange;
        this._mesh.rotation.y += this.rotateSpeed * dt;
    }
}
