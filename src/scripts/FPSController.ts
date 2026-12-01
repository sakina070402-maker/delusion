import {
    FreeCamera,
    Vector3,
    KeyboardEventTypes,
    Quaternion,
    Ray,
    Scene,
} from "@babylonjs/core";
export default class FPSFreeCameraController {
    private _camera!: FreeCamera;
    private _scene!: Scene;
    private _canvas!: HTMLCanvasElement;

    private _verticalVelocity = 0;
    private _isGrounded = true;

    private readonly GRAVITY_ACCEL = -2000;
    private readonly JUMP_FORCE = 600;
    private readonly EYE_HEIGHT = 180;

    public onStart(node: FreeCamera): void {
        this._camera = node;
        this._scene = this._camera.getScene();
        this._canvas = this._scene.getEngine().getRenderingCanvas()!;

        this._camera.rotationQuaternion = new Quaternion();

        this._camera.keysUp = [87, 38];
        this._camera.keysDown = [83, 40];
        this._camera.keysLeft = [65, 37];
        this._camera.keysRight = [68, 39];
        this._camera.speed = 10;

        this._scene.gravity = new Vector3(0, -15, 0);
        this._scene.collisionsEnabled = true;
        // 关键：关闭相机自带碰撞，消除拉扯抖动
        this._camera.checkCollisions = false;
        this._camera.ellipsoid = new Vector3(50, 90, 50);

        this._setupPointerLock();

        this._scene.onKeyboardObservable.add((info) => {
            if (
                info.type === KeyboardEventTypes.KEYDOWN &&
                info.event.code === "Space" &&
                this._isGrounded
            ) {
                this._verticalVelocity = this.JUMP_FORCE;
                this._isGrounded = false;
            }
        });
    }

    public onUpdate(): void {
        const dt = this._scene.getEngine().getDeltaTime() / 1000;
        if (dt <= 0) return;

        const ray = new Ray(this._camera.position, Vector3.Down(), 110);
        const hit = this._scene.pickWithRay(ray, (m) => m.checkCollisions);

        if (hit?.hit && this._verticalVelocity <= 0) {
            this._isGrounded = true;
            this._verticalVelocity = 0;
            const groundY = hit.pickedPoint!.y + 90;
            if (this._camera.position.y < groundY) {
                this._camera.position.y = groundY;
            }
        } else {
            this._isGrounded = false;
            this._verticalVelocity += this.GRAVITY_ACCEL * dt;
            this._camera.position.y += this._verticalVelocity * dt;
        }
    }

    private _setupPointerLock(): void {
        let isLocked = false;

        this._scene.onPointerDown = () => {
            if (!isLocked) {
                this._canvas.requestPointerLock();
            }
        };
        document.addEventListener("pointerlockchange", () => {
            isLocked = document.pointerLockElement === this._canvas;
            if (isLocked) {
                this._camera.attachControl(this._canvas, true);
            } else {
                this._camera.detachControl();
            }
        });
    }
}
