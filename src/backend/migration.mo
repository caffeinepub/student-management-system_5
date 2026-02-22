import Map "mo:core/Map";
import Text "mo:core/Text";
import List "mo:core/List";

module {
  type OldStudent = {
    name : Text;
    mobileNumber : Text;
    rollNumber : Text;
    personalDetails : Text;
  };

  type OldActor = {
    students : Map.Map<Text, OldStudent>;
    attendanceRecords : Map.Map<Text, List.List<{ rollNumber : Text; date : Text; status : Text }>>;
  };

  type NewStudent = {
    name : Text;
    mobileNumber : Text;
    rollNumber : Text;
    personalDetails : Text;
    studentClass : Text;
    branch : Text;
  };

  type NewActor = {
    students : Map.Map<Text, NewStudent>;
    attendanceRecords : Map.Map<Text, List.List<{ rollNumber : Text; date : Text; status : Text }>>;
  };

  public func run(old : OldActor) : NewActor {
    let newStudents = old.students.map<Text, OldStudent, NewStudent>(
      func(_rollNumber, oldStudent) {
        {
          oldStudent with
          studentClass = "Not Set";
          branch = "Not Set";
        };
      }
    );
    { old with students = newStudents };
  };
};
