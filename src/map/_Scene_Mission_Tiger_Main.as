package
{
   import _Scene_Mission_Tiger.SLICE_00;
   import _Scene_Mission_Tiger.SLICE_01;
   import _Scene_Mission_Tiger.SLICE_02;
   import _Scene_Mission_Tiger.SLICE_03;
   import _Scene_Mission_Tiger.SLICE_04;
   import _Scene_Mission_Tiger.SLICE_05;
   import flash.display.Sprite;
   import hud.maptrackers.BaseMapTracker;
   import hud.maptrackers.ElevatorMapTracker;
   
   public class _Scene_Mission_Tiger_Main extends Sprite
   {
      
      public function _Scene_Mission_Tiger_Main()
      {
         super();
         var _loc1_:Array = [SLICE_00,SLICE_01,SLICE_02,SLICE_03,SLICE_04,SLICE_05,BaseMapTracker,ElevatorMapTracker];
      }
   }
}

