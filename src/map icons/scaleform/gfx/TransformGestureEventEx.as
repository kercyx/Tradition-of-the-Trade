package scaleform.gfx
{
   import flash.events.TransformGestureEvent;
   
   public final class TransformGestureEventEx extends TransformGestureEvent
   {
      
      public var inertia:Boolean = false;
      
      public function TransformGestureEventEx(param1:String)
      {
         super(param1);
      }
   }
}

