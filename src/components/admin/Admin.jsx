import React from 'react';
import { Route, Routes, Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import './Admin.css';

const Admin = () => {
  return (
    <div className="admin-container">
      <Sidebar />
      <div className="admin-content">
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="add-category" element={<AddCategory />} />
          <Route path="add-subcategory" element={<AddSubcategory />} />
          <Route path="add-image" element={<AddImage />} />
        </Routes>
        <Outlet />
      </div>
    </div>
  );
};

const Dashboard = () => <div>Dashboard Content</div>;
const AddCategory = () => <div>Add Category Content</div>;
const AddSubcategory = () => <div>Add Subcategory Content</div>;
const AddImage = () => <div>Add Image Content</div>;

export default Admin;
