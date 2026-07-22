const TeacherFilter = ({ selectedTeacher, onTeacherChange, courses }) => {
  // Obtenemos una lista de IDs de docentes únicos para no repetir opciones
  const uniqueTeachers = [...new Set(courses.map(course => course.teacherId))];

  return (
    <div className="search-container">
      <label htmlFor="teacher">Filtrar por Docente ID:</label>
      <select
        id="teacher"
        value={selectedTeacher}
        onChange={(event) => onTeacherChange(event.target.value)}
        style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1" }}
      >
        <option value="">Todos los docentes</option>
        {uniqueTeachers.map((teacherId) => (
          <option key={teacherId} value={teacherId}>
            Docente ID: {teacherId}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TeacherFilter;