package common
{
   import flash.display.JointStyle;
   import flash.display.LineScaleMode;
   import flash.display.Sprite;
   import flash.display.Stage;
   import flash.geom.Point;
   
   public class BaseControlEditorDebug
   {
      
      private static var s_debugSprite:Sprite;
      
      private static var s_stage:Stage;
      
      public function BaseControlEditorDebug()
      {
         super();
      }
      
      public static function setDebugObject(param1:BaseControl, param2:Number, param3:Number) : Sprite
      {
         if(s_debugSprite != null)
         {
            unsetDebugObject(s_debugSprite);
         }
         if(param1 == null || param1.stage == null)
         {
            return null;
         }
         Log.info(Log.ChannelDebug,param1,"sizeX:" + param2 + " sizeY:" + param3);
         var _loc4_:int = 16711935;
         var _loc5_:int = 65535;
         var _loc6_:Point = new Point(param1.x,param1.y);
         var _loc7_:Point = param1.parent.localToGlobal(_loc6_);
         var _loc8_:Point = param1.parent.globalToLocal(new Point(0,0));
         var _loc9_:Sprite = new Sprite();
         param1.parent.addChild(_loc9_);
         _loc9_.x = _loc8_.x;
         _loc9_.y = _loc8_.y;
         var _loc10_:Point = _loc9_.localToGlobal(new Point(param2,param3));
         Log.info(Log.ChannelDebug,param1,"widthHeightGlobal:" + _loc10_.x + " x " + _loc10_.y);
         param1.parent.removeChild(_loc9_);
         s_debugSprite = new Sprite();
         s_debugSprite.name = "EditorSelectionDebugNode";
         var _loc11_:Number = 2;
         var _loc12_:Number = Math.floor(_loc11_ / 2);
         s_debugSprite.graphics.beginFill(_loc4_,0.1);
         s_debugSprite.graphics.lineStyle(_loc11_,_loc4_,1,true,LineScaleMode.NONE,null,JointStyle.MITER);
         s_debugSprite.graphics.drawRect(_loc12_,_loc12_,_loc10_.x - _loc11_,_loc10_.y - _loc11_);
         s_debugSprite.graphics.drawCircle(_loc10_.x / 2,_loc10_.y / 2,10);
         var _loc13_:Number = 20;
         s_debugSprite.graphics.lineStyle(2,_loc5_,1,true,LineScaleMode.NONE,null,JointStyle.MITER);
         s_debugSprite.graphics.moveTo(-_loc13_,0);
         s_debugSprite.graphics.lineTo(_loc13_,0);
         s_debugSprite.graphics.moveTo(0,-_loc13_);
         s_debugSprite.graphics.lineTo(0,_loc13_);
         s_debugSprite.graphics.endFill();
         s_debugSprite.x = _loc7_.x;
         s_debugSprite.y = _loc7_.y;
         s_stage = param1.stage;
         s_stage.addChild(s_debugSprite);
         return s_debugSprite;
      }
      
      public static function unsetDebugObject(param1:Sprite) : void
      {
         if(param1 == null || s_debugSprite != param1)
         {
            return;
         }
         s_stage.removeChild(s_debugSprite);
         s_debugSprite = null;
         s_stage = null;
      }
   }
}

