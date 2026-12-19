gdjs.Game_32Scene2Code = {};
gdjs.Game_32Scene2Code.localVariables = [];
gdjs.Game_32Scene2Code.idToCallbackMap = new Map();
gdjs.Game_32Scene2Code.GDRoad_95953DObjects1= [];
gdjs.Game_32Scene2Code.GDRoad_95953DObjects2= [];
gdjs.Game_32Scene2Code.GDRoad_95953DObjects3= [];
gdjs.Game_32Scene2Code.GDPlayerCarObjects1= [];
gdjs.Game_32Scene2Code.GDPlayerCarObjects2= [];
gdjs.Game_32Scene2Code.GDPlayerCarObjects3= [];
gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects1= [];
gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2= [];
gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects3= [];
gdjs.Game_32Scene2Code.GDTrafficConeObjects1= [];
gdjs.Game_32Scene2Code.GDTrafficConeObjects2= [];
gdjs.Game_32Scene2Code.GDTrafficConeObjects3= [];
gdjs.Game_32Scene2Code.GDWalls_95953DObjects1= [];
gdjs.Game_32Scene2Code.GDWalls_95953DObjects2= [];
gdjs.Game_32Scene2Code.GDWalls_95953DObjects3= [];
gdjs.Game_32Scene2Code.GDTerrainObjects1= [];
gdjs.Game_32Scene2Code.GDTerrainObjects2= [];
gdjs.Game_32Scene2Code.GDTerrainObjects3= [];
gdjs.Game_32Scene2Code.GDGasPedalObjects1= [];
gdjs.Game_32Scene2Code.GDGasPedalObjects2= [];
gdjs.Game_32Scene2Code.GDGasPedalObjects3= [];
gdjs.Game_32Scene2Code.GDBrakePedalObjects1= [];
gdjs.Game_32Scene2Code.GDBrakePedalObjects2= [];
gdjs.Game_32Scene2Code.GDBrakePedalObjects3= [];


gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDSteer_95959595JoystickObjects2Objects = Hashtable.newFrom({"Steer_Joystick": gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2});
gdjs.Game_32Scene2Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Steer_Joystick"), gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2[i].ActivateControl(false, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Steer_Joystick"), gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__HasTouchStartedOnScreenSide.func(runtimeScene, gdjs.Game_32Scene2Code.mapOfGDgdjs_9546Game_959532Scene2Code_9546GDSteer_95959595JoystickObjects2Objects, "Left", null);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2 */
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2[i].TeleportAndPress(null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GasPedal"), gdjs.Game_32Scene2Code.GDGasPedalObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Scene2Code.GDGasPedalObjects2.length;i<l;++i) {
    if ( gdjs.Game_32Scene2Code.GDGasPedalObjects2[i].getBehavior("MultitouchButton").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Scene2Code.GDGasPedalObjects2[k] = gdjs.Game_32Scene2Code.GDGasPedalObjects2[i];
        ++k;
    }
}
gdjs.Game_32Scene2Code.GDGasPedalObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Scene2Code.GDGasPedalObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32Scene2Code.GDPlayerCarObjects2);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDPlayerCarObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDPlayerCarObjects2[i].getBehavior("PhysicsCar3D").simulateForwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDGasPedalObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDGasPedalObjects2[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GasPedal"), gdjs.Game_32Scene2Code.GDGasPedalObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Scene2Code.GDGasPedalObjects2.length;i<l;++i) {
    if ( !(gdjs.Game_32Scene2Code.GDGasPedalObjects2[i].getBehavior("MultitouchButton").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Scene2Code.GDGasPedalObjects2[k] = gdjs.Game_32Scene2Code.GDGasPedalObjects2[i];
        ++k;
    }
}
gdjs.Game_32Scene2Code.GDGasPedalObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Scene2Code.GDGasPedalObjects2 */
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDGasPedalObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDGasPedalObjects2[i].getBehavior("Opacity").setOpacity(130);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BrakePedal"), gdjs.Game_32Scene2Code.GDBrakePedalObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Scene2Code.GDBrakePedalObjects2.length;i<l;++i) {
    if ( gdjs.Game_32Scene2Code.GDBrakePedalObjects2[i].getBehavior("MultitouchButton").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Scene2Code.GDBrakePedalObjects2[k] = gdjs.Game_32Scene2Code.GDBrakePedalObjects2[i];
        ++k;
    }
}
gdjs.Game_32Scene2Code.GDBrakePedalObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Scene2Code.GDBrakePedalObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32Scene2Code.GDPlayerCarObjects2);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDPlayerCarObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDPlayerCarObjects2[i].getBehavior("PhysicsCar3D").simulateBackwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDBrakePedalObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDBrakePedalObjects2[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BrakePedal"), gdjs.Game_32Scene2Code.GDBrakePedalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32Scene2Code.GDBrakePedalObjects1.length;i<l;++i) {
    if ( !(gdjs.Game_32Scene2Code.GDBrakePedalObjects1[i].getBehavior("MultitouchButton").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32Scene2Code.GDBrakePedalObjects1[k] = gdjs.Game_32Scene2Code.GDBrakePedalObjects1[i];
        ++k;
    }
}
gdjs.Game_32Scene2Code.GDBrakePedalObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Scene2Code.GDBrakePedalObjects1 */
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDBrakePedalObjects1.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDBrakePedalObjects1[i].getBehavior("Opacity").setOpacity(130);
}
}
}

}


};gdjs.Game_32Scene2Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.systemInfo.hasTouchScreen(runtimeScene));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BrakePedal"), gdjs.Game_32Scene2Code.GDBrakePedalObjects2);
gdjs.copyArray(runtimeScene.getObjects("GasPedal"), gdjs.Game_32Scene2Code.GDGasPedalObjects2);
gdjs.copyArray(runtimeScene.getObjects("Steer_Joystick"), gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2);
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDGasPedalObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDGasPedalObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32Scene2Code.GDBrakePedalObjects2.length ;i < len;++i) {
    gdjs.Game_32Scene2Code.GDBrakePedalObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.systemInfo.hasTouchScreen(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Game_32Scene2Code.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32Scene2Code.eventsList2 = function(runtimeScene) {

{


gdjs.Game_32Scene2Code.eventsList1(runtimeScene);
}


};

gdjs.Game_32Scene2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32Scene2Code.GDRoad_95953DObjects1.length = 0;
gdjs.Game_32Scene2Code.GDRoad_95953DObjects2.length = 0;
gdjs.Game_32Scene2Code.GDRoad_95953DObjects3.length = 0;
gdjs.Game_32Scene2Code.GDPlayerCarObjects1.length = 0;
gdjs.Game_32Scene2Code.GDPlayerCarObjects2.length = 0;
gdjs.Game_32Scene2Code.GDPlayerCarObjects3.length = 0;
gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects1.length = 0;
gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2.length = 0;
gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects3.length = 0;
gdjs.Game_32Scene2Code.GDTrafficConeObjects1.length = 0;
gdjs.Game_32Scene2Code.GDTrafficConeObjects2.length = 0;
gdjs.Game_32Scene2Code.GDTrafficConeObjects3.length = 0;
gdjs.Game_32Scene2Code.GDWalls_95953DObjects1.length = 0;
gdjs.Game_32Scene2Code.GDWalls_95953DObjects2.length = 0;
gdjs.Game_32Scene2Code.GDWalls_95953DObjects3.length = 0;
gdjs.Game_32Scene2Code.GDTerrainObjects1.length = 0;
gdjs.Game_32Scene2Code.GDTerrainObjects2.length = 0;
gdjs.Game_32Scene2Code.GDTerrainObjects3.length = 0;
gdjs.Game_32Scene2Code.GDGasPedalObjects1.length = 0;
gdjs.Game_32Scene2Code.GDGasPedalObjects2.length = 0;
gdjs.Game_32Scene2Code.GDGasPedalObjects3.length = 0;
gdjs.Game_32Scene2Code.GDBrakePedalObjects1.length = 0;
gdjs.Game_32Scene2Code.GDBrakePedalObjects2.length = 0;
gdjs.Game_32Scene2Code.GDBrakePedalObjects3.length = 0;

gdjs.Game_32Scene2Code.eventsList2(runtimeScene);
gdjs.Game_32Scene2Code.GDRoad_95953DObjects1.length = 0;
gdjs.Game_32Scene2Code.GDRoad_95953DObjects2.length = 0;
gdjs.Game_32Scene2Code.GDRoad_95953DObjects3.length = 0;
gdjs.Game_32Scene2Code.GDPlayerCarObjects1.length = 0;
gdjs.Game_32Scene2Code.GDPlayerCarObjects2.length = 0;
gdjs.Game_32Scene2Code.GDPlayerCarObjects3.length = 0;
gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects1.length = 0;
gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects2.length = 0;
gdjs.Game_32Scene2Code.GDSteer_9595JoystickObjects3.length = 0;
gdjs.Game_32Scene2Code.GDTrafficConeObjects1.length = 0;
gdjs.Game_32Scene2Code.GDTrafficConeObjects2.length = 0;
gdjs.Game_32Scene2Code.GDTrafficConeObjects3.length = 0;
gdjs.Game_32Scene2Code.GDWalls_95953DObjects1.length = 0;
gdjs.Game_32Scene2Code.GDWalls_95953DObjects2.length = 0;
gdjs.Game_32Scene2Code.GDWalls_95953DObjects3.length = 0;
gdjs.Game_32Scene2Code.GDTerrainObjects1.length = 0;
gdjs.Game_32Scene2Code.GDTerrainObjects2.length = 0;
gdjs.Game_32Scene2Code.GDTerrainObjects3.length = 0;
gdjs.Game_32Scene2Code.GDGasPedalObjects1.length = 0;
gdjs.Game_32Scene2Code.GDGasPedalObjects2.length = 0;
gdjs.Game_32Scene2Code.GDGasPedalObjects3.length = 0;
gdjs.Game_32Scene2Code.GDBrakePedalObjects1.length = 0;
gdjs.Game_32Scene2Code.GDBrakePedalObjects2.length = 0;
gdjs.Game_32Scene2Code.GDBrakePedalObjects3.length = 0;


return;

}

gdjs['Game_32Scene2Code'] = gdjs.Game_32Scene2Code;
