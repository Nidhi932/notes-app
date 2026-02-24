import { useRef } from "react";
import { COLORS } from "../utils";

export default function CreateGroupModal({ groupName, onGroupNameChange, selectedColor, onColorChange, onCreate, onClose }) {
  const modalRef = useRef(null);

  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") onCreate();
    if (e.key === "Escape") onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal" ref={modalRef}>
        <h3>Create New group</h3>

        <div className="modal-row">
          <label>Group Name</label>
          <input
            autoFocus
            value={groupName}
            onChange={(e) => onGroupNameChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter group name"
          />
        </div>

        <div className="modal-row">
          <label>Choose colour</label>
          <div className="color-picker">
            {COLORS.map((c) => (
              <div
                key={c}
                className={`color-dot ${selectedColor === c ? "selected" : ""}`}
                style={{ background: c }}
                onClick={() => onColorChange(c)}
              />
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button className="create-btn" onClick={onCreate}>Create</button>
        </div>
      </div>
    </div>
  );
}
