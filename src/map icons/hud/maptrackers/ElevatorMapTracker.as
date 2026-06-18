package hud.maptrackers
{
   public class ElevatorMapTracker extends BaseMapTracker
   {
      
      private var m_view:minimapBlipElevatorView;
      
      public function ElevatorMapTracker()
      {
         super();
         this.setupElevatorMapTracker();
      }
      
      private function setupElevatorMapTracker() : void
      {
         this.m_view = new minimapBlipElevatorView();
         setMainView(this.m_view);
      }
   }
}

