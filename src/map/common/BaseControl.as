package common
{
   import flash.display.Sprite;
   import flash.events.Event;
   import flash.external.ExternalInterface;
   import flash.geom.Rectangle;
   
   public class BaseControl extends Sprite
   {
      
      public var bounds:Rectangle;
      
      private var m_editorDebugSprite:Sprite = null;
      
      public var CallEntity:Function;
      
      public function BaseControl()
      {
         super();
         this.bounds = new Rectangle();
         var _loc1_:Boolean = ExternalInterface.call("CommonUtilsGetBoundsChangeDebug");
         if(_loc1_)
         {
            addEventListener(Event.ENTER_FRAME,this.onEnterFrameHandler);
         }
      }
      
      public function onEnterFrameHandler() : void
      {
         var _loc1_:Rectangle = getBounds(this);
         if(this.bounds.x != _loc1_.x || this.bounds.y != _loc1_.y || this.bounds.width != _loc1_.width || this.bounds.height != _loc1_.height)
         {
            this.bounds = _loc1_;
         }
      }
      
      public function onAttached() : void
      {
      }
      
      public function onChildrenAttached() : void
      {
         this.bounds = getBounds(this);
      }
      
      public function onEditorSelected(param1:Boolean, param2:Number, param3:Number) : void
      {
         if(param1)
         {
            this.m_editorDebugSprite = BaseControlEditorDebug.setDebugObject(this,param2,param3);
         }
         else
         {
            BaseControlEditorDebug.unsetDebugObject(this.m_editorDebugSprite);
            this.m_editorDebugSprite = null;
         }
      }
      
      public function clearMatrix3D() : void
      {
         transform.perspectiveProjection = null;
         transform.matrix3D = null;
      }
      
      public function getContainer() : Sprite
      {
         return this;
      }
      
      public function onSetConstrained(param1:Boolean) : void
      {
      }
      
      public function onSetSize(param1:Number, param2:Number) : void
      {
      }
      
      public function onSetViewport(param1:Number, param2:Number, param3:Number) : void
      {
      }
      
      public function onSetVisible(param1:Boolean) : void
      {
      }
      
      public function onMouseEnabled(param1:Boolean) : void
      {
         this.mouseEnabled = param1;
         this.mouseChildren = param1;
      }
      
      protected function print(param1:*) : void
      {
         if(this.CallEntity != null)
         {
            this.CallEntity(1,param1 as String);
         }
      }
      
      protected function sendEventWithValue(param1:String, param2:*) : void
      {
         if(this.CallEntity != null)
         {
            this.CallEntity(2,param1,param2);
         }
      }
      
      protected function sendEvent(param1:String) : void
      {
         if(this.CallEntity != null)
         {
            this.CallEntity(2,param1);
         }
      }
      
      protected function getProperty(param1:String) : *
      {
         if(this.CallEntity != null)
         {
            return this.CallEntity(3,param1);
         }
         return null;
      }
   }
}

