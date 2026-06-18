package _Scene_Mission_Tiger
{
   import common.Animate;
   import common.BaseControl;
   import flash.display.Shape;
   import flash.display.Sprite;
   import hud.HudConstants;
   
   public class SLICE_00 extends BaseControl
   {
      
      private var ZMapView:Class = SLICE_00_ZMapView;
      
      private var m_mapView:Sprite;
      
      private var m_boundary:Shape;
      
      public function SLICE_00()
      {
         super();
         this.m_mapView = new this.ZMapView();
         addChild(this.m_mapView);
         this.m_boundary = new Shape();
         addChild(this.m_boundary);
      }
      
      public function setLayer(param1:int, param2:int) : void
      {
         trace("SLICE_00 setLayer layer and total " + param1 + " " + param2);
         var _loc3_:Number = param1 == 0 ? 1 : 0.2;
         Animate.to(this,HudConstants.MapFadeInFadeOutTime,0,{"alpha":_loc3_},Animate.ExpoOut);
      }
      
      public function setBounds(param1:Number, param2:Number, param3:Number, param4:Number) : void
      {
         trace("SLICE_00 setLayerBounds x y w h " + param1 + " " + param2 + " " + param3 + " " + param4);
         this.m_boundary.graphics.clear();
         this.m_boundary.graphics.lineStyle(1,1118481,0.1);
         this.m_boundary.graphics.drawRect(0,0,param3,param4);
         this.m_boundary.graphics.endFill();
      }
      
      override public function onSetVisible(param1:Boolean) : void
      {
         var thisMap:SLICE_00 = null;
         var visible:Boolean = param1;
         trace("SLICE_00 onSetVisible " + visible);
         Animate.kill(this);
         if(visible)
         {
            this.visible = true;
            Animate.to(this,HudConstants.MapFadeInFadeOutTime,0,{"alpha":1},Animate.ExpoOut);
         }
         else
         {
            thisMap = this;
            Animate.to(this,HudConstants.MapFadeInFadeOutTime,0,{"alpha":0},Animate.ExpoOut,function():void
            {
               thisMap.visible = false;
            });
         }
      }
   }
}

