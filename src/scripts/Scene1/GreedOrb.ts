import { Mesh, Scene, Vector3, Color3, PBRMaterial, PointerEventTypes } from "@babylonjs/core";

interface BallData {
    mesh: Mesh;
    velocity: Vector3;
}

export default class GreedOrb {
    private _mesh!: Mesh;
    private _scene!: Scene;
    private readonly _floatSpeed = 1.2;
    private readonly _floatRange = 7;
    private _originY = 0;
    private _time = 0;

    private _exploded = false;
    private _ballList: BallData[] = [];
    private readonly _gravity = -300;

    public onStart(node: Mesh): void {
        this._mesh = node;
        this._scene = this._mesh.getScene();
        this._originY = this._mesh.position.y;
        this._time = 0;
        this._exploded = false;

        this._mesh.isPickable = true;
        this._scene.onPointerObservable.add((info) => {
            if (info.type === PointerEventTypes.POINTERPICK && info.pickInfo?.hit && info.pickInfo.pickedMesh === this._mesh && !this._exploded)
            {
                this._exploded = true;
                this.spawnExplodeBalls();
            }
        });
    }

    private spawnExplodeBalls() {
        const count = 50;
        for(let i = 0; i < count; i++){
            const ball = Mesh.CreateSphere("goldBall", 8, 5, this._scene);
            ball.position.copyFrom(this._mesh.absolutePosition);
            const mat = new PBRMaterial("goldMat", this._scene);
            mat.albedoColor = new Color3(1,0.75,0.2);
            mat.emissiveColor = new Color3(0.9,0.5,0.12);
            mat.emissiveIntensity = 1.3;
            ball.material = mat;

            const vel = new Vector3(
                (Math.random()-0.5)*120,
                (Math.random()-0.5)*60 + 40,
                (Math.random()-0.5)*60
            );
            this._ballList.push({mesh:ball, velocity:vel});
        }
        this._mesh.setEnabled(false);
    }

    public onUpdate(): void {
        if(this._exploded){
            const dt = this._scene.getEngine().getDeltaTime() / 1000;
            for(const b of this._ballList){
                b.velocity.y += this._gravity * dt;
                b.mesh.position.addInPlace(b.velocity.multiplyByFloats(dt,dt,dt));
            }
            return;
        }

        const dt = this._scene.getEngine().getDeltaTime() / 1000;
        this._time += dt;
        this._mesh.position.y = this._originY + Math.sin(this._time * this._floatSpeed) * this._floatRange;
        this._mesh.rotation.y += dt * 0.4;
    }
}
