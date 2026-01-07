import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="admin-sidebar">
      <h2>Admin Panel</h2>
      <ul>
        <li><NavLink to="dashboard" activeClassName="active">Dashboard</NavLink></li>
        <li><NavLink to="add-category" activeClassName="active">Add Category</NavLink></li>
        <li><NavLink to="add-subcategory" activeClassName="active">Add Subcategory</NavLink></li>
        <li><NavLink to="add-image" activeClassName="active">Add Image</NavLink></li>
      </ul>
    </div>
  );
};

export default Sidebar;
