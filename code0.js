gdjs.Game_32SceneCode = {};
gdjs.Game_32SceneCode.localVariables = [];
gdjs.Game_32SceneCode.idToCallbackMap = new Map();
gdjs.Game_32SceneCode.GDRoad_95953DObjects1= [];
gdjs.Game_32SceneCode.GDRoad_95953DObjects2= [];
gdjs.Game_32SceneCode.GDRoad_95953DObjects3= [];
gdjs.Game_32SceneCode.GDPlayerCarObjects1= [];
gdjs.Game_32SceneCode.GDPlayerCarObjects2= [];
gdjs.Game_32SceneCode.GDPlayerCarObjects3= [];
gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects1= [];
gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2= [];
gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects3= [];
gdjs.Game_32SceneCode.GDTrafficConeObjects1= [];
gdjs.Game_32SceneCode.GDTrafficConeObjects2= [];
gdjs.Game_32SceneCode.GDTrafficConeObjects3= [];
gdjs.Game_32SceneCode.GDWalls_95953DObjects1= [];
gdjs.Game_32SceneCode.GDWalls_95953DObjects2= [];
gdjs.Game_32SceneCode.GDWalls_95953DObjects3= [];
gdjs.Game_32SceneCode.GDGasPedalObjects1= [];
gdjs.Game_32SceneCode.GDGasPedalObjects2= [];
gdjs.Game_32SceneCode.GDGasPedalObjects3= [];
gdjs.Game_32SceneCode.GDBrakePedalObjects1= [];
gdjs.Game_32SceneCode.GDBrakePedalObjects2= [];
gdjs.Game_32SceneCode.GDBrakePedalObjects3= [];
gdjs.Game_32SceneCode.GDRoad_9595Ramp_9595Long_9595WallObjects1= [];
gdjs.Game_32SceneCode.GDRoad_9595Ramp_9595Long_9595WallObjects2= [];
gdjs.Game_32SceneCode.GDRoad_9595Ramp_9595Long_9595WallObjects3= [];
gdjs.Game_32SceneCode.GDCustomLobbiesObjects1= [];
gdjs.Game_32SceneCode.GDCustomLobbiesObjects2= [];
gdjs.Game_32SceneCode.GDCustomLobbiesObjects3= [];
gdjs.Game_32SceneCode.GDDetail_9595AwningObjects1= [];
gdjs.Game_32SceneCode.GDDetail_9595AwningObjects2= [];
gdjs.Game_32SceneCode.GDDetail_9595AwningObjects3= [];
gdjs.Game_32SceneCode.GDPlayerCar3Objects1= [];
gdjs.Game_32SceneCode.GDPlayerCar3Objects2= [];
gdjs.Game_32SceneCode.GDPlayerCar3Objects3= [];
gdjs.Game_32SceneCode.GDPlayerCar2Objects1= [];
gdjs.Game_32SceneCode.GDPlayerCar2Objects2= [];
gdjs.Game_32SceneCode.GDPlayerCar2Objects3= [];
gdjs.Game_32SceneCode.GDPlayerCar4Objects1= [];
gdjs.Game_32SceneCode.GDPlayerCar4Objects2= [];
gdjs.Game_32SceneCode.GDPlayerCar4Objects3= [];
gdjs.Game_32SceneCode.GDPlayerCar5Objects1= [];
gdjs.Game_32SceneCode.GDPlayerCar5Objects2= [];
gdjs.Game_32SceneCode.GDPlayerCar5Objects3= [];
gdjs.Game_32SceneCode.GDPlayerCar6Objects1= [];
gdjs.Game_32SceneCode.GDPlayerCar6Objects2= [];
gdjs.Game_32SceneCode.GDPlayerCar6Objects3= [];


gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDSteer_95959595JoystickObjects2Objects = Hashtable.newFrom({"Steer_Joystick": gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2});
gdjs.Game_32SceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Steer_Joystick"), gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2[i].ActivateControl(false, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Steer_Joystick"), gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__SpriteMultitouchJoystick__HasTouchStartedOnScreenSide.func(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDSteer_95959595JoystickObjects2Objects, "Left", null);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2[i].TeleportAndPress(null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GasPedal"), gdjs.Game_32SceneCode.GDGasPedalObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDGasPedalObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDGasPedalObjects2[i].getBehavior("MultitouchButton").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDGasPedalObjects2[k] = gdjs.Game_32SceneCode.GDGasPedalObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDGasPedalObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDGasPedalObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects2[i].getBehavior("PhysicsCar3D").simulateForwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDGasPedalObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDGasPedalObjects2[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GasPedal"), gdjs.Game_32SceneCode.GDGasPedalObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDGasPedalObjects2.length;i<l;++i) {
    if ( !(gdjs.Game_32SceneCode.GDGasPedalObjects2[i].getBehavior("MultitouchButton").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDGasPedalObjects2[k] = gdjs.Game_32SceneCode.GDGasPedalObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDGasPedalObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDGasPedalObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDGasPedalObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDGasPedalObjects2[i].getBehavior("Opacity").setOpacity(130);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BrakePedal"), gdjs.Game_32SceneCode.GDBrakePedalObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDBrakePedalObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDBrakePedalObjects2[i].getBehavior("MultitouchButton").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDBrakePedalObjects2[k] = gdjs.Game_32SceneCode.GDBrakePedalObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDBrakePedalObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDBrakePedalObjects2 */
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects2[i].getBehavior("PhysicsCar3D").simulateBackwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBrakePedalObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBrakePedalObjects2[i].getBehavior("Opacity").setOpacity(255);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BrakePedal"), gdjs.Game_32SceneCode.GDBrakePedalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDBrakePedalObjects1.length;i<l;++i) {
    if ( !(gdjs.Game_32SceneCode.GDBrakePedalObjects1[i].getBehavior("MultitouchButton").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDBrakePedalObjects1[k] = gdjs.Game_32SceneCode.GDBrakePedalObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDBrakePedalObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDBrakePedalObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBrakePedalObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBrakePedalObjects1[i].getBehavior("Opacity").setOpacity(130);
}
}
}

}


};gdjs.Game_32SceneCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.systemInfo.hasTouchScreen(runtimeScene));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BrakePedal"), gdjs.Game_32SceneCode.GDBrakePedalObjects2);
gdjs.copyArray(runtimeScene.getObjects("GasPedal"), gdjs.Game_32SceneCode.GDGasPedalObjects2);
gdjs.copyArray(runtimeScene.getObjects("Steer_Joystick"), gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDGasPedalObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDGasPedalObjects2[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBrakePedalObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBrakePedalObjects2[i].deleteFromScene(runtimeScene);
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
gdjs.Game_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.Game_32SceneCode.eventsList2 = function(runtimeScene) {

{


gdjs.Game_32SceneCode.eventsList1(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Nobody - Treblo.mp3", false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].getBehavior("PhysicsCar3D").simulateForwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].getBehavior("PhysicsCar3D").simulateForwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].getBehavior("PhysicsCar3D").simulateForwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].getBehavior("PhysicsCar3D").simulateForwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].getBehavior("PhysicsCar3D").simulateForwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].getBehavior("PhysicsCar3D").simulateForwardKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].getBehavior("PhysicsCar3D").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].getBehavior("PhysicsCar3D").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].getBehavior("PhysicsCar3D").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].getBehavior("PhysicsCar3D").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].getBehavior("PhysicsCar3D").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].getBehavior("PhysicsCar3D").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].getBehavior("PhysicsCar3D").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].getBehavior("PhysicsCar3D").simulateBackwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].getBehavior("PhysicsCar3D").simulateBackwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].getBehavior("PhysicsCar3D").simulateBackwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].getBehavior("PhysicsCar3D").simulateBackwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].getBehavior("PhysicsCar3D").simulateBackwardKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].getBehavior("PhysicsCar3D").simulateBackwardKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].getBehavior("PhysicsCar3D").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].getBehavior("PhysicsCar3D").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].getBehavior("PhysicsCar3D").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].getBehavior("PhysicsCar3D").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].getBehavior("PhysicsCar3D").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].getBehavior("PhysicsCar3D").simulateRightKey();
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].deleteFromScene(runtimeScene);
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
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].deleteFromScene(runtimeScene);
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
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].deleteFromScene(runtimeScene);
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
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].deleteFromScene(runtimeScene);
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
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].deleteFromScene(runtimeScene);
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
gdjs.copyArray(runtimeScene.getObjects("PlayerCar"), gdjs.Game_32SceneCode.GDPlayerCarObjects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar2"), gdjs.Game_32SceneCode.GDPlayerCar2Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar3"), gdjs.Game_32SceneCode.GDPlayerCar3Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar4"), gdjs.Game_32SceneCode.GDPlayerCar4Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar5"), gdjs.Game_32SceneCode.GDPlayerCar5Objects1);
gdjs.copyArray(runtimeScene.getObjects("PlayerCar6"), gdjs.Game_32SceneCode.GDPlayerCar6Objects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar6Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCarObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCarObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar2Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar3Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar4Objects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerCar5Objects1[i].deleteFromScene(runtimeScene);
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

gdjs.Game_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32SceneCode.GDRoad_95953DObjects1.length = 0;
gdjs.Game_32SceneCode.GDRoad_95953DObjects2.length = 0;
gdjs.Game_32SceneCode.GDRoad_95953DObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCarObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCarObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCarObjects3.length = 0;
gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects1.length = 0;
gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2.length = 0;
gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects3.length = 0;
gdjs.Game_32SceneCode.GDTrafficConeObjects1.length = 0;
gdjs.Game_32SceneCode.GDTrafficConeObjects2.length = 0;
gdjs.Game_32SceneCode.GDTrafficConeObjects3.length = 0;
gdjs.Game_32SceneCode.GDWalls_95953DObjects1.length = 0;
gdjs.Game_32SceneCode.GDWalls_95953DObjects2.length = 0;
gdjs.Game_32SceneCode.GDWalls_95953DObjects3.length = 0;
gdjs.Game_32SceneCode.GDGasPedalObjects1.length = 0;
gdjs.Game_32SceneCode.GDGasPedalObjects2.length = 0;
gdjs.Game_32SceneCode.GDGasPedalObjects3.length = 0;
gdjs.Game_32SceneCode.GDBrakePedalObjects1.length = 0;
gdjs.Game_32SceneCode.GDBrakePedalObjects2.length = 0;
gdjs.Game_32SceneCode.GDBrakePedalObjects3.length = 0;
gdjs.Game_32SceneCode.GDRoad_9595Ramp_9595Long_9595WallObjects1.length = 0;
gdjs.Game_32SceneCode.GDRoad_9595Ramp_9595Long_9595WallObjects2.length = 0;
gdjs.Game_32SceneCode.GDRoad_9595Ramp_9595Long_9595WallObjects3.length = 0;
gdjs.Game_32SceneCode.GDCustomLobbiesObjects1.length = 0;
gdjs.Game_32SceneCode.GDCustomLobbiesObjects2.length = 0;
gdjs.Game_32SceneCode.GDCustomLobbiesObjects3.length = 0;
gdjs.Game_32SceneCode.GDDetail_9595AwningObjects1.length = 0;
gdjs.Game_32SceneCode.GDDetail_9595AwningObjects2.length = 0;
gdjs.Game_32SceneCode.GDDetail_9595AwningObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar3Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar3Objects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar2Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar2Objects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar4Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar4Objects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar5Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar5Objects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar6Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar6Objects3.length = 0;

gdjs.Game_32SceneCode.eventsList2(runtimeScene);
gdjs.Game_32SceneCode.GDRoad_95953DObjects1.length = 0;
gdjs.Game_32SceneCode.GDRoad_95953DObjects2.length = 0;
gdjs.Game_32SceneCode.GDRoad_95953DObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCarObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCarObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCarObjects3.length = 0;
gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects1.length = 0;
gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects2.length = 0;
gdjs.Game_32SceneCode.GDSteer_9595JoystickObjects3.length = 0;
gdjs.Game_32SceneCode.GDTrafficConeObjects1.length = 0;
gdjs.Game_32SceneCode.GDTrafficConeObjects2.length = 0;
gdjs.Game_32SceneCode.GDTrafficConeObjects3.length = 0;
gdjs.Game_32SceneCode.GDWalls_95953DObjects1.length = 0;
gdjs.Game_32SceneCode.GDWalls_95953DObjects2.length = 0;
gdjs.Game_32SceneCode.GDWalls_95953DObjects3.length = 0;
gdjs.Game_32SceneCode.GDGasPedalObjects1.length = 0;
gdjs.Game_32SceneCode.GDGasPedalObjects2.length = 0;
gdjs.Game_32SceneCode.GDGasPedalObjects3.length = 0;
gdjs.Game_32SceneCode.GDBrakePedalObjects1.length = 0;
gdjs.Game_32SceneCode.GDBrakePedalObjects2.length = 0;
gdjs.Game_32SceneCode.GDBrakePedalObjects3.length = 0;
gdjs.Game_32SceneCode.GDRoad_9595Ramp_9595Long_9595WallObjects1.length = 0;
gdjs.Game_32SceneCode.GDRoad_9595Ramp_9595Long_9595WallObjects2.length = 0;
gdjs.Game_32SceneCode.GDRoad_9595Ramp_9595Long_9595WallObjects3.length = 0;
gdjs.Game_32SceneCode.GDCustomLobbiesObjects1.length = 0;
gdjs.Game_32SceneCode.GDCustomLobbiesObjects2.length = 0;
gdjs.Game_32SceneCode.GDCustomLobbiesObjects3.length = 0;
gdjs.Game_32SceneCode.GDDetail_9595AwningObjects1.length = 0;
gdjs.Game_32SceneCode.GDDetail_9595AwningObjects2.length = 0;
gdjs.Game_32SceneCode.GDDetail_9595AwningObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar3Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar3Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar3Objects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar2Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar2Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar2Objects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar4Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar4Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar4Objects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar5Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar5Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar5Objects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar6Objects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar6Objects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerCar6Objects3.length = 0;


return;

}

gdjs['Game_32SceneCode'] = gdjs.Game_32SceneCode;
