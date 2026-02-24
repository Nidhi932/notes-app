import { getInitials } from "../utils";

export default function Sidebar({ groups, selectedGroup, onSelectGroup, onAddGroup }) {
  return (
    <div className="sidebar">
      <div className="sidebar-heading">Pocket Notes</div>

      <div className="group-list">
        {groups.map((g) => (
          <div
            key={g.id}
            className={`group-item ${selectedGroup?.id === g.id ? "active" : ""}`}
            onClick={() => onSelectGroup(g)}
          >
            <div className="avatar" style={{ background: g.color }}>
              {getInitials(g.name)}
            </div>
            <span className="group-name">{g.name}</span>
          </div>
        ))}
      </div>

      <div className="add-btn" onClick={onAddGroup}>
        <svg width="93" height="93" viewBox="0 0 93 93" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="46.5" cy="46.5" r="46.5" fill="#16008B"/>
        <path d="M63.3672 42.7246V50.1416H29.2559V42.7246H63.3672ZM50.3105 28.7793V65.0098H42.3467V28.7793H50.3105Z" fill="white"/>
        </svg>
      </div>
    </div>
  );
}
