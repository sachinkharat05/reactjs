import Attendance from "./components/Attendance";
import SessionTimer from "./components/SessionTimer";
import StudentProfile from "./components/StudentProfile";

function App() {
  return (
    <div>
      <StudentProfile name="Sachin Kharat" />
      <Attendance />
      <SessionTimer />
    </div>
  );
}

export default App;