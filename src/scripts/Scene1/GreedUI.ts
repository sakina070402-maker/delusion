import * as BABYLON from "@babylonjs/core";
import * as GUI from "@babylonjs/gui";

export function createGreedUI(scene: BABYLON.Scene, onGreedComplete?: () => void) {
    const ui = GUI.AdvancedDynamicTexture.CreateFullscreenUI("DesireUI", true, scene);
    ui.idealWidth = 1920;
    ui.idealHeight = 1080;
    ui.useSmallestIdeal = true;

    // 底部提示+进度条
    const panel = new GUI.StackPanel();
    panel.horizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
    panel.verticalAlignment = GUI.Control.VERTICAL_ALIGNMENT_BOTTOM;
    panel.top = "-120px";
    panel.spacing = 12;
    ui.addControl(panel);

    const promptText = new GUI.TextBlock();
    promptText.text = "[ HOLD LMB ON COIN + E TO COLLECT ]";
    promptText.color = "#D8B66A";
    promptText.fontSize = 18;
    promptText.alpha = 0;
    panel.addControl(promptText);

    const progressBg = new GUI.Rectangle();
    progressBg.width = "260px";
    progressBg.height = "10px";
    progressBg.background = "#17130F";
    progressBg.thickness = 1;
    progressBg.color = "#D8B66A";
    progressBg.alpha = 0;
    panel.addControl(progressBg);

    const progressFill = new GUI.Rectangle();
    progressFill.width = "0px";
    progressFill.height = "100%";
    progressFill.background = "#D8B66A";
    progressBg.addControl(progressFill);

    // 弹窗遮罩
    const mask = new GUI.Rectangle();
    mask.width = "100%";
    mask.height = "100%";
    mask.background = "rgba(0,0,0,0.75)";
    mask.alpha = 0;
    ui.addControl(mask);

    const storyStack = new GUI.StackPanel();
    storyStack.horizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
    storyStack.verticalAlignment = GUI.Control.VERTICAL_ALIGNMENT_CENTER;
    storyStack.spacing = 24;
    mask.addControl(storyStack);

    const titleTxt = new GUI.TextBlock();
    titleTxt.text = "DESIRE";
    titleTxt.color = "#D8B66A";
    titleTxt.fontSize = 36;
    titleTxt.alpha = 0;
    storyStack.addControl(titleTxt);

    const descTxt = new GUI.TextBlock();
    descTxt.text = "Nothing is enough.";
    descTxt.color = "#b89b60";
    descTxt.fontSize = 20;
    descTxt.alpha = 0;
    storyStack.addControl(descTxt);

    const continueBtn = GUI.Button.CreateSimpleButton("continueBtn", "CONTINUE");
    continueBtn.width = "200px";
    continueBtn.height = "50px";
    continueBtn.color = "#D8B66A";
    continueBtn.background = "#17130F";
    continueBtn.thickness = 1;
    continueBtn.fontSize = 20;
    continueBtn.alpha = 0;
    continueBtn.onPointerUpObservable.add(() => onGreedComplete?.());
    storyStack.addControl(continueBtn);

    return { promptText, progressBg, progressFill, mask, titleTxt, descTxt, continueBtn };
}
