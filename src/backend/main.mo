import Text "mo:core/Text";
import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Student = {
    name : Text;
    mobileNumber : Text;
    rollNumber : Text;
    personalDetails : Text;
    studentClass : Text;
    branch : Text;
  };

  type AttendanceRecord = {
    rollNumber : Text;
    date : Text;
    status : Text; // "Present", "Absent"
  };

  let students = Map.empty<Text, Student>();
  let attendanceRecords = Map.empty<Text, List.List<AttendanceRecord>>();

  public shared ({ caller }) func addStudent(
    name : Text,
    mobileNumber : Text,
    rollNumber : Text,
    personalDetails : Text,
    studentClass : Text,
    branch : Text,
  ) : async () {
    switch (students.get(rollNumber)) {
      case (null) {
        let newStudent : Student = {
          name;
          mobileNumber;
          rollNumber;
          personalDetails;
          studentClass;
          branch;
        };
        students.add(rollNumber, newStudent);
      };
      case (?_) {
        Runtime.trap("A student with this roll number has already been entered.");
      };
    };
  };

  public shared ({ caller }) func recordAttendance(rollNumber : Text, date : Text, status : Text) : async () {
    let newRecord : AttendanceRecord = {
      rollNumber;
      date;
      status;
    };

    let existingRecords = switch (attendanceRecords.get(rollNumber)) {
      case (null) { List.empty<AttendanceRecord>() };
      case (?records) { records };
    };

    existingRecords.add(newRecord);
    attendanceRecords.add(rollNumber, existingRecords);
  };

  public query ({ caller }) func getStudent(rollNumber : Text) : async Student {
    switch (students.get(rollNumber)) {
      case (null) {
        Runtime.trap("Student does not exist.");
      };
      case (?student) { student };
    };
  };

  public query ({ caller }) func getAttendanceRecords(rollNumber : Text) : async [AttendanceRecord] {
    switch (attendanceRecords.get(rollNumber)) {
      case (null) {
        Runtime.trap("No attendance records found for this student.");
      };
      case (?records) {
        records.reverse().toArray();
      };
    };
  };
};
