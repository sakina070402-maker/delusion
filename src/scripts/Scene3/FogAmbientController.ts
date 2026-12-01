import { Mesh, Scene, Vector3, ParticleSystem, Color4, DynamicTexture } from "@babylonjs/core";

export default class FogParticleController {
    private _scene!: Scene;
    private _ps!: ParticleSystem;

    public onStart(node: Mesh): void {
        this._scene = node.getScene();
        this._ps = new ParticleSystem("spaceFog", 220, this._scene);

        const texSize = 128;
        const fogTex = new DynamicTexture("fogCircle", { width: texSize, height: texSize }, this._scene, true);
        const ctx = fogTex.getContext();
        ctx.clearRect(0,0,texSize,texSize);
        const grad = ctx.createRadialGradient(texSize/2, texSize/2, 0, texSize/2, texSize/2, texSize/2);
        grad.addColorStop(0, "rgba(255,255,255,1)");
        grad.addColorStop(0.5, "rgba(255,255,255,0.4)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0,0,texSize,texSize);
        fogTex.update();
        this._ps.particleTexture = fogTex;

        this._ps.emitter = node;
        // ===== 重点：放大发射盒，铺满你的镜子空间，按需改数值 =====
        this._ps.minEmitBox = new Vector3(-120, -50, -120);
        this._ps.maxEmitBox = new Vector3(120, 50, 120);

        // 压低透明度，避免叠加发白
        this._ps.color1 = new Color4(0.75, 0.7, 0.9, 0.06);
        this._ps.color2 = new Color4(0.85, 0.8, 0.95, 0.03);
        this._ps.colorDead = new Color4(0.6, 0.55, 0.8, 0);

        this._ps.minSize = 3;
        this._ps.maxSize = 7;
        this._ps.minLifeTime = 7;
        this._ps.maxLifeTime = 14;
        this._ps.emitRate = 22;

        // 非常缓慢流动，不是猛冲
        this._ps.direction1 = new Vector3(-0.08, -0.04, -0.08);
        this._ps.direction2 = new Vector3(0.08, 0.04, 0.08);
        this._ps.minAngularSpeed = -0.06;
        this._ps.maxAngularSpeed = 0.06;
        this._ps.minEmitPower = 0.01;
        this._ps.maxEmitPower = 0.04;
        this._ps.updateSpeed = 0.008;

        this._ps.start();
    }

    public onUpdate(): void {}
}
