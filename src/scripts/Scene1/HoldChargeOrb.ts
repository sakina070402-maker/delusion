import { Mesh, Scene, Color3, PBRMaterial, PointerEventTypes, KeyboardEventTypes } from "@babylonjs/core";

export default class HoldChargeOrb {
    private _mesh!: Mesh;
    private _scene!: Scene;

    private _originY = 0;
    private _time = 0;
    private readonly _floatSpeed = 1.2;
    private readonly _floatRange = 7;

    private _finished = false;

    private _pointerOnMeHold = false;
    private _isHover = false;  
    private _keyEHeld = false;
    private _chargeProgress = 0;
    private readonly _chargeDuration = 1.8;

    public onComplete?: () => void;

    public onStart(node: Mesh): void {
        this._mesh = node;
        this._scene = this._mesh.getScene();
        this._originY = this._mesh.position.y;
        this._time = 0;
        this._finished = false;
        this._chargeProgress = 0;
        this._pointerOnMeHold = false;
        this._keyEHeld = false;
        this._isHover = false;

        this._mesh.isPickable = true;

        this._scene.onPointerObservable.add((info) => {
            if (this._finished) return;
            const isHitSelf = info.pickInfo?.pickedMesh === this._mesh;

            this._isHover = isHitSelf;

            if (info.type === PointerEventTypes.POINTERDOWN && isHitSelf) {
                this._pointerOnMeHold = true;
            }
            if (info.type === PointerEventTypes.POINTERUP) {
                this._pointerOnMeHold = false;
            }
        });

        this._scene.onKeyboardObservable.add((kbInfo) => {
            if (kbInfo.event.key.toLowerCase() === "e") {
                this._keyEHeld = kbInfo.type === KeyboardEventTypes.KEYDOWN;
            }
        });
    }

    public onUpdate(): void {
        if (this._finished) return;

        const dt = this._scene.getEngine().getDeltaTime() / 1000;
        this._time += dt;
       
        this._mesh.position.y = this._originY + Math.sin(this._time * this._floatSpeed) * this._floatRange;
        this._mesh.rotation.y += dt * 0.4;

         
        if (this._pointerOnMeHold && this._keyEHeld && this._isHover) {
            this._chargeProgress += dt / this._chargeDuration;
            this._chargeProgress = Math.min(this._chargeProgress, 1);

            const mat = this._mesh.material as PBRMaterial;
            mat.emissiveIntensity = 1.3 + this._chargeProgress * 2;

            if (this._chargeProgress >= 1) {
                this._finished = true;
                this._mesh.setEnabled(false);
                this.onComplete?.();  
            }
        } else {
            this._chargeProgress = 0;
            const mat = this._mesh.material as PBRMaterial;
            mat.emissiveIntensity = 1.3;
        }
    }

    public getProgress(): number {
        return this._finished ? 0 : this._chargeProgress;
    }

   
    public isHovering() {
        return this._isHover;
    }
}
