import { ActionManager, ExecuteCodeAction, Mesh, SceneLoader, Scene } from "@babylonjs/core";

export default class StartButton {
    private _mesh!: Mesh;
    public onStart(): void {
        const node = (this as any).node;
        if (!(node instanceof Mesh)) return;
        this._mesh = node;

        this._mesh.actionManager = new ActionManager(this._mesh.getScene());

        this._mesh.actionManager.registerAction(
            new ExecuteCodeAction(ActionManager.OnPickTrigger, async () => {
                const oldScene = this._mesh.getScene();
                const engine = oldScene.getEngine();
                oldScene.dispose();
                const newScene = new Scene(engine);
                await SceneLoader.LoadAsync("./", "Intro.babylon", engine);
                engine.runRenderLoop(() => newScene.render());
            })
        )
        this._mesh.actionManager.registerAction(new ExecuteCodeAction(ActionManager.OnPointerOverTrigger, ()=>{
            this._mesh.scaling.set(1.05,1.05,1);
        }))
        this._mesh.actionManager.registerAction(new ExecuteCodeAction(ActionManager.OnPointerOutTrigger, ()=>{
            this._mesh.scaling.set(1,1,1);
        }))
    }
}
