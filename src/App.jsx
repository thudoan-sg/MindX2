import Card from "./components/Card";

function App() {
  const students = [
    { name: "Nguyễn Văn Tài", lop: "Code Intensive", slogan: "Trở thành master coding là ước mơ của tôi" },
    { name: "Trịnh Mẫn Nhi", lop: "Web Fullstack", slogan: "Học nữa, học mãi." },
    { name: "Vũ Long Môn", lop: "Code For Everyone", slogan: "Quyết tâm thành thạo ReactJs" }
  ];

  return (
    <div>
      {students.map((student, index) => (
        <Card
          key={index}
          name={student.name}
          lop={student.lop}
          slogan={student.slogan}
        />
      ))}
    </div>
  );
}
export default App;