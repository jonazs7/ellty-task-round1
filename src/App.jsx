import React, { useState, useRef } from "react";
import "./App.css";

const PageItem = ({ label, checked, onChange }) => (
  <div className="list-item">
    <span className="item-text">{label}</span>
    <label className="custom-checkbox">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="checkmark"></span>
    </label>
  </div>
);

function App() {
  const [pages, setPages] = useState([
    { id: 1, label: "Page 1", checked: false },
    { id: 2, label: "Page 2", checked: false },
    { id: 3, label: "Page 3", checked: false },
    { id: 4, label: "Page 4", checked: false },
    { id: 5, label: "Page 5", checked: false },
    { id: 6, label: "Page 6", checked: false },
  ]);

  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);

  const allChecked = pages.every((p) => p.checked);
  const isIndeterminate = pages.some((p) => p.checked) && !allChecked;
  const handleToggleAll = () => {
    const newState = !allChecked;
    setPages(pages.map((p) => ({ ...p, checked: newState })));
  };
  const handleTogglePage = (id) => {
    setPages(
      pages.map((p) => (p.id === id ? { ...p, checked: !p.checked } : p))
    );
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartY(e.pageY - scrollRef.current.offsetTop);
    setScrollTop(scrollRef.current.scrollTop);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();

    const y = e.pageY - scrollRef.current.offsetTop;
    const walk = (y - startY) * 1.5;

    scrollRef.current.scrollTop = scrollTop - walk;
  };

  return (
    <div className="card">
      <div className="list-item header">
        <span className="item-text">All pages</span>
        <label className="custom-checkbox">
          <input
            type="checkbox"
            checked={allChecked}
            ref={(el) => el && (el.indeterminate = isIndeterminate)}
            onChange={handleToggleAll}
          />
          <span className="checkmark"></span>
        </label>
      </div>

      <div className="separator">
        <hr />
      </div>

      <div
        className="scroll-area"
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {pages.map((page) => (
          <PageItem
            key={page.id}
            label={page.label}
            checked={page.checked}
            onChange={() => handleTogglePage(page.id)}
          />
        ))}
      </div>

      <div className="separator">
        <hr />
      </div>

      <div className="button-container">
        <button className="btn-done">Done</button>
      </div>
    </div>
  );
}

export default App;
