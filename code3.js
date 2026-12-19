gdjs.GarageCode = {};
gdjs.GarageCode.localVariables = [];
gdjs.GarageCode.idToCallbackMap = new Map();
gdjs.GarageCode.GDDodgeObjects1= [];
gdjs.GarageCode.GDDodgeObjects2= [];
gdjs.GarageCode.GDNewTextObjects1= [];
gdjs.GarageCode.GDNewTextObjects2= [];
gdjs.GarageCode.GDNewText2Objects1= [];
gdjs.GarageCode.GDNewText2Objects2= [];
gdjs.GarageCode.GDHologramOutlineButtonObjects1= [];
gdjs.GarageCode.GDHologramOutlineButtonObjects2= [];
gdjs.GarageCode.GDNewPanelSpriteObjects1= [];
gdjs.GarageCode.GDNewPanelSpriteObjects2= [];
gdjs.GarageCode.GDMcLarenObjects1= [];
gdjs.GarageCode.GDMcLarenObjects2= [];
gdjs.GarageCode.GDSUVObjects1= [];
gdjs.GarageCode.GDSUVObjects2= [];
gdjs.GarageCode.GDNewSpriteObjects1= [];
gdjs.GarageCode.GDNewSpriteObjects2= [];
gdjs.GarageCode.GDToyboxBlueButtonObjects1= [];
gdjs.GarageCode.GDToyboxBlueButtonObjects2= [];
gdjs.GarageCode.GDOffroaderObjects1= [];
gdjs.GarageCode.GDOffroaderObjects2= [];
gdjs.GarageCode.GDUseObjects1= [];
gdjs.GarageCode.GDUseObjects2= [];
gdjs.GarageCode.GDNewPanelSprite2Objects1= [];
gdjs.GarageCode.GDNewPanelSprite2Objects2= [];
gdjs.GarageCode.GDSports_9595CoupeObjects1= [];
gdjs.GarageCode.GDSports_9595CoupeObjects2= [];
gdjs.GarageCode.GDElectricObjects1= [];
gdjs.GarageCode.GDElectricObjects2= [];


gdjs.GarageCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.GarageCode.GDNewText2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GarageCode.GDNewText2Objects1.length;i<l;++i) {
    if ( gdjs.GarageCode.GDNewText2Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GarageCode.GDNewText2Objects1[k] = gdjs.GarageCode.GDNewText2Objects1[i];
        ++k;
    }
}
gdjs.GarageCode.GDNewText2Objects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).sub(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.GarageCode.GDNewTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GarageCode.GDNewTextObjects1.length;i<l;++i) {
    if ( gdjs.GarageCode.GDNewTextObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GarageCode.GDNewTextObjects1[k] = gdjs.GarageCode.GDNewTextObjects1[i];
        ++k;
    }
}
gdjs.GarageCode.GDNewTextObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Use"), gdjs.GarageCode.GDUseObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GarageCode.GDUseObjects1.length;i<l;++i) {
    if ( gdjs.GarageCode.GDUseObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GarageCode.GDUseObjects1[k] = gdjs.GarageCode.GDUseObjects1[i];
        ++k;
    }
}
gdjs.GarageCode.GDUseObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Dodge"), gdjs.GarageCode.GDDodgeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Electric"), gdjs.GarageCode.GDElectricObjects1);
gdjs.copyArray(runtimeScene.getObjects("McLaren"), gdjs.GarageCode.GDMcLarenObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.GarageCode.GDNewText2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Offroader"), gdjs.GarageCode.GDOffroaderObjects1);
gdjs.copyArray(runtimeScene.getObjects("SUV"), gdjs.GarageCode.GDSUVObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sports_Coupe"), gdjs.GarageCode.GDSports_9595CoupeObjects1);
{for(var i = 0, len = gdjs.GarageCode.GDDodgeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDDodgeObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GarageCode.GDMcLarenObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDMcLarenObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.GarageCode.GDNewText2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSUVObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSUVObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDOffroaderObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDOffroaderObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSports_9595CoupeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSports_9595CoupeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDElectricObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDElectricObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Dodge"), gdjs.GarageCode.GDDodgeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Electric"), gdjs.GarageCode.GDElectricObjects1);
gdjs.copyArray(runtimeScene.getObjects("McLaren"), gdjs.GarageCode.GDMcLarenObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.GarageCode.GDNewText2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Offroader"), gdjs.GarageCode.GDOffroaderObjects1);
gdjs.copyArray(runtimeScene.getObjects("SUV"), gdjs.GarageCode.GDSUVObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sports_Coupe"), gdjs.GarageCode.GDSports_9595CoupeObjects1);
{for(var i = 0, len = gdjs.GarageCode.GDMcLarenObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDMcLarenObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GarageCode.GDDodgeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDDodgeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.GarageCode.GDNewText2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSUVObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSUVObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDOffroaderObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDOffroaderObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSports_9595CoupeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSports_9595CoupeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDElectricObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDElectricObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Dodge"), gdjs.GarageCode.GDDodgeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Electric"), gdjs.GarageCode.GDElectricObjects1);
gdjs.copyArray(runtimeScene.getObjects("McLaren"), gdjs.GarageCode.GDMcLarenObjects1);
gdjs.copyArray(runtimeScene.getObjects("Offroader"), gdjs.GarageCode.GDOffroaderObjects1);
gdjs.copyArray(runtimeScene.getObjects("SUV"), gdjs.GarageCode.GDSUVObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sports_Coupe"), gdjs.GarageCode.GDSports_9595CoupeObjects1);
{for(var i = 0, len = gdjs.GarageCode.GDSUVObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSUVObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GarageCode.GDDodgeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDDodgeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDMcLarenObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDMcLarenObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDOffroaderObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDOffroaderObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSports_9595CoupeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSports_9595CoupeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDElectricObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDElectricObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Dodge"), gdjs.GarageCode.GDDodgeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Electric"), gdjs.GarageCode.GDElectricObjects1);
gdjs.copyArray(runtimeScene.getObjects("McLaren"), gdjs.GarageCode.GDMcLarenObjects1);
gdjs.copyArray(runtimeScene.getObjects("Offroader"), gdjs.GarageCode.GDOffroaderObjects1);
gdjs.copyArray(runtimeScene.getObjects("SUV"), gdjs.GarageCode.GDSUVObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sports_Coupe"), gdjs.GarageCode.GDSports_9595CoupeObjects1);
{for(var i = 0, len = gdjs.GarageCode.GDOffroaderObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDOffroaderObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GarageCode.GDDodgeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDDodgeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDMcLarenObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDMcLarenObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSUVObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSUVObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSports_9595CoupeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSports_9595CoupeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDElectricObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDElectricObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 5);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Dodge"), gdjs.GarageCode.GDDodgeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Electric"), gdjs.GarageCode.GDElectricObjects1);
gdjs.copyArray(runtimeScene.getObjects("McLaren"), gdjs.GarageCode.GDMcLarenObjects1);
gdjs.copyArray(runtimeScene.getObjects("Offroader"), gdjs.GarageCode.GDOffroaderObjects1);
gdjs.copyArray(runtimeScene.getObjects("SUV"), gdjs.GarageCode.GDSUVObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sports_Coupe"), gdjs.GarageCode.GDSports_9595CoupeObjects1);
{for(var i = 0, len = gdjs.GarageCode.GDSports_9595CoupeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSports_9595CoupeObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GarageCode.GDDodgeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDDodgeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDMcLarenObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDMcLarenObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDOffroaderObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDOffroaderObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSUVObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSUVObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDElectricObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDElectricObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 6);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Dodge"), gdjs.GarageCode.GDDodgeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Electric"), gdjs.GarageCode.GDElectricObjects1);
gdjs.copyArray(runtimeScene.getObjects("McLaren"), gdjs.GarageCode.GDMcLarenObjects1);
gdjs.copyArray(runtimeScene.getObjects("Offroader"), gdjs.GarageCode.GDOffroaderObjects1);
gdjs.copyArray(runtimeScene.getObjects("SUV"), gdjs.GarageCode.GDSUVObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sports_Coupe"), gdjs.GarageCode.GDSports_9595CoupeObjects1);
{for(var i = 0, len = gdjs.GarageCode.GDElectricObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDElectricObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GarageCode.GDDodgeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDDodgeObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDMcLarenObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDMcLarenObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDOffroaderObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDOffroaderObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSUVObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSUVObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GarageCode.GDSports_9595CoupeObjects1.length ;i < len;++i) {
    gdjs.GarageCode.GDSports_9595CoupeObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.GarageCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GarageCode.GDDodgeObjects1.length = 0;
gdjs.GarageCode.GDDodgeObjects2.length = 0;
gdjs.GarageCode.GDNewTextObjects1.length = 0;
gdjs.GarageCode.GDNewTextObjects2.length = 0;
gdjs.GarageCode.GDNewText2Objects1.length = 0;
gdjs.GarageCode.GDNewText2Objects2.length = 0;
gdjs.GarageCode.GDHologramOutlineButtonObjects1.length = 0;
gdjs.GarageCode.GDHologramOutlineButtonObjects2.length = 0;
gdjs.GarageCode.GDNewPanelSpriteObjects1.length = 0;
gdjs.GarageCode.GDNewPanelSpriteObjects2.length = 0;
gdjs.GarageCode.GDMcLarenObjects1.length = 0;
gdjs.GarageCode.GDMcLarenObjects2.length = 0;
gdjs.GarageCode.GDSUVObjects1.length = 0;
gdjs.GarageCode.GDSUVObjects2.length = 0;
gdjs.GarageCode.GDNewSpriteObjects1.length = 0;
gdjs.GarageCode.GDNewSpriteObjects2.length = 0;
gdjs.GarageCode.GDToyboxBlueButtonObjects1.length = 0;
gdjs.GarageCode.GDToyboxBlueButtonObjects2.length = 0;
gdjs.GarageCode.GDOffroaderObjects1.length = 0;
gdjs.GarageCode.GDOffroaderObjects2.length = 0;
gdjs.GarageCode.GDUseObjects1.length = 0;
gdjs.GarageCode.GDUseObjects2.length = 0;
gdjs.GarageCode.GDNewPanelSprite2Objects1.length = 0;
gdjs.GarageCode.GDNewPanelSprite2Objects2.length = 0;
gdjs.GarageCode.GDSports_9595CoupeObjects1.length = 0;
gdjs.GarageCode.GDSports_9595CoupeObjects2.length = 0;
gdjs.GarageCode.GDElectricObjects1.length = 0;
gdjs.GarageCode.GDElectricObjects2.length = 0;

gdjs.GarageCode.eventsList0(runtimeScene);
gdjs.GarageCode.GDDodgeObjects1.length = 0;
gdjs.GarageCode.GDDodgeObjects2.length = 0;
gdjs.GarageCode.GDNewTextObjects1.length = 0;
gdjs.GarageCode.GDNewTextObjects2.length = 0;
gdjs.GarageCode.GDNewText2Objects1.length = 0;
gdjs.GarageCode.GDNewText2Objects2.length = 0;
gdjs.GarageCode.GDHologramOutlineButtonObjects1.length = 0;
gdjs.GarageCode.GDHologramOutlineButtonObjects2.length = 0;
gdjs.GarageCode.GDNewPanelSpriteObjects1.length = 0;
gdjs.GarageCode.GDNewPanelSpriteObjects2.length = 0;
gdjs.GarageCode.GDMcLarenObjects1.length = 0;
gdjs.GarageCode.GDMcLarenObjects2.length = 0;
gdjs.GarageCode.GDSUVObjects1.length = 0;
gdjs.GarageCode.GDSUVObjects2.length = 0;
gdjs.GarageCode.GDNewSpriteObjects1.length = 0;
gdjs.GarageCode.GDNewSpriteObjects2.length = 0;
gdjs.GarageCode.GDToyboxBlueButtonObjects1.length = 0;
gdjs.GarageCode.GDToyboxBlueButtonObjects2.length = 0;
gdjs.GarageCode.GDOffroaderObjects1.length = 0;
gdjs.GarageCode.GDOffroaderObjects2.length = 0;
gdjs.GarageCode.GDUseObjects1.length = 0;
gdjs.GarageCode.GDUseObjects2.length = 0;
gdjs.GarageCode.GDNewPanelSprite2Objects1.length = 0;
gdjs.GarageCode.GDNewPanelSprite2Objects2.length = 0;
gdjs.GarageCode.GDSports_9595CoupeObjects1.length = 0;
gdjs.GarageCode.GDSports_9595CoupeObjects2.length = 0;
gdjs.GarageCode.GDElectricObjects1.length = 0;
gdjs.GarageCode.GDElectricObjects2.length = 0;


return;

}

gdjs['GarageCode'] = gdjs.GarageCode;
