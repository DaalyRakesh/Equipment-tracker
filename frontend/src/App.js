import { useEffect, useState } from "react";
import EquipmentForm from "./components/EquipmentForm";
import EquipmentTable from "./components/EquipmentTable";

const API = "/api/equipment";

function App() {
  const [equipment, setEquipment] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchData = async () => {
    const res = await fetch(API);
    setEquipment(await res.json());
  };

  useEffect(() => {
    fetchData();
  }, []);

  const saveEquipment = async (data) => {
    if (editing) {
      await fetch(`${API}/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      setEditing(null);
    } else {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
    }
    fetchData();
  };

  const deleteEquipment = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    fetchData();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Equipment Tracker</h2>
      <EquipmentForm onSubmit={saveEquipment} editing={editing} />
      <EquipmentTable
        equipment={equipment}
        onEdit={setEditing}
        onDelete={deleteEquipment}
      />
    </div>
  );
}

export default App;
