import * as BABYLON from "@babylonjs/core";
import { createGreedUI } from "./GreedUI";
import { HoldChargeOrb } from "./HoldChargeOrb";

export function createGreedScene(engine: BABYLON.Engine) {
    const scene = new BABYLON.Scene(engine);
    scene.clearColor = new BABYLON.Color4(0.05,0.05,0.05,1);

    // 相机、灯光
    const camera = new BABYLON.ArcRotateCamera("cam", -Math.PI/2, Math.PI/3, 12, BABYLON.Vector3.Zero(), scene);
    camera.attachControl(engine.getRenderingCanvas(), true);
    const light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0,1,0), scene);

    // 创建金币模型
    const goldBall = BABYLON.MeshBuilder.CreateSphere("goldOrb", {diameter:2}, scene);
    const goldMat = new BABYLON.StandardMaterial("goldMat", scene);
    goldMat.diffuseColor = new BABYLON.Color3(1, 0.84, 0.3);
    goldBall.material = goldMat;

    // 【创建UI】调用GreedUI里面的函数
    const greedUI = createGreedUI(scene, () => {
        // 点击CONTINUE：关闭弹窗
        greedUI.mask.alpha = 0;
        greedUI.titleTxt.alpha = 0;
        greedUI.descTxt.alpha = 0;
        greedUI.continueBtn.alpha = 0;
    });

    // 【创建金币充能逻辑实例】
    const orb = new HoldChargeOrb();
    orb.onStart(goldBall, () => {
        // ? 金币充满，弹出叙事弹窗
        greedUI.mask.alpha = 1;
        greedUI.titleTxt.alpha = 1;
        greedUI.descTxt.alpha = 1;
        greedUI.continueBtn.alpha = 1;
    });

    // 标记：鼠标是否悬浮在金币上
    let isHoverCoin = false;
    scene.onPointerObservable.add((info)=>{
        if(info.pickInfo?.pickedMesh === goldBall){
            isHoverCoin = true;
        }else{
            isHoverCoin = false;
            orb.stopCharge();
        }
    })

    // 键盘E控制充能
    scene.onKeyboardObservable.add((kbInfo) => {
        if(kbInfo.type === BABYLON.KeyboardEventTypes.KEYDOWN){
            if(kbInfo.event.key === "e" && isHoverCoin){
                orb.startCharge();
            }
        }
        if(kbInfo.type === BABYLON.KeyboardEventTypes.KEYUP){
            if(kbInfo.event.key === "e"){
                orb.stopCharge();
            }
        }
    })

    // 每帧更新：驱动充能+进度条UI
    scene.onBeforeRenderObservable.add(() => {
        const delta = engine.getDeltaTime() / 1000;
        orb.onUpdate(delta);
        const p = orb.getProgress();

        if(p > 0){
            greedUI.promptText.alpha = 1;
            greedUI.progressBg.alpha = 1;
            greedUI.progressFill.width = `${p * 260}px`;
        }else{
            greedUI.promptText.alpha = 0;
            greedUI.progressBg.alpha = 0;
            greedUI.progressFill.width = "0px";
        }
    })

    return scene;
}
