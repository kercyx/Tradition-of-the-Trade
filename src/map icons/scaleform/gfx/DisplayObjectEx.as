package scaleform.gfx
{
   import flash.display.DisplayObject;
   import flash.display.DisplayObjectContainer;
   import flash.geom.Point;
   
   public class DisplayObjectEx
   {
      
      public function DisplayObjectEx()
      {
         super();
      }
      
      public static function disableBatching(param1:DisplayObject, param2:Boolean) : void
      {
      }
      
      public static function isBatchingDisabled(param1:DisplayObject) : Boolean
      {
         return false;
      }
      
      public static function setRendererString(param1:DisplayObject, param2:String) : void
      {
      }
      
      public static function getRendererString(param1:DisplayObject) : String
      {
         return null;
      }
      
      public static function setRendererFloat(param1:DisplayObject, param2:Number) : void
      {
      }
      
      public static function getRendererFloat(param1:DisplayObject) : Number
      {
         return Number.NaN;
      }
      
      public static function getLocalMousePosition(param1:DisplayObject, param2:uint = 0) : Point
      {
         return new Point(0,0);
      }
      
      public static function getObjectsUnderMousePointer(param1:DisplayObjectContainer, param2:uint = 0) : Array
      {
         return [];
      }
      
      public static function skipNextMatrixLerp(param1:DisplayObject) : void
      {
      }
   }
}

