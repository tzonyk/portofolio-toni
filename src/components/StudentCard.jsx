function StudentCard({ nama, kelas, pengalaman, onDelete, onEdit }) {
  return (
    <div className="student-card">

      <h3>{nama}</h3>

      <p>Kelas: {kelas}</p>

      <p>Pengalaman: {pengalaman}</p>

      <button onClick={onEdit}>
        Edit
      </button>

      <button onClick={onDelete}>
        Hapus
      </button>

    </div>
  );
}

export default StudentCard;