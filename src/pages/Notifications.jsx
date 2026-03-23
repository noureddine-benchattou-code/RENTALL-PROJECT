import MyNavbar from "../components/MyNavBar";
import Notification from "../components/Notification";

function Notifications() {
  return (
    <div className="min-h-screen bg-gray-50">
      <MyNavbar />
      <div className="pt-24 px-4">
        <Notification />
      </div>
    </div>
  );
}

export default Notifications;
