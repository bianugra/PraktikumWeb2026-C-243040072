// src/components/TaskList.jsx (Hasil Vibe Coding Terverifikasi + Search Bar)
import { useState } from 'react';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = tasks.filter((task) => {
    const cocokStatus =
      filter === 'Aktif'
        ? !task.completed
        : filter === 'Selesai'
        ? task.completed
        : true;
    const cocokCari = task.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return cocokStatus && cocokCari;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div>
      <div className="baris" style={{ marginBottom: '12px' }}>
        <input
          className="input"
          type="text"
          placeholder="Cari judul tugas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="baris" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="baris">
          {['Semua', 'Aktif', 'Selesai'].map((status) => (
            <button
              key={status}
              type="button"
              className={`tombol tombol-filter ${filter === status ? 'aktif' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '13px', color: '#4B5563' }}>
          {completedCount} dari {tasks.length} selesai
        </span>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="kosong">Tidak ada tugas pada kategori ini.</p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />
              <span className={`judul-tugas ${task.completed ? 'selesai' : ''}`}>
                {task.title}
              </span>
              <span className={`badge badge-${task.priority}`}>{task.priority}</span>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
