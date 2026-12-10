//import dotenv from 'dotenv';
import React, { useState, useEffect } from 'react';
import axios from 'axios'; // or use fetch
import DataTable from 'react-data-table-component';
const handleActionClick = (rowId) => {
    alert(`You clicked the action for row with ID: ${rowId}`);
    console.log("Row ID:", rowId);
  }

        const columns = [
            {
                name: 'Id',
                selector: row => row.projid,
                sortable: true,
            },
            {
                name: "Project Name",
                selector: row => row.projname,
                sortable: true,
            },
            {
                name: 'Technology',
                selector: row => row.projtech,
                sortable: true,
            },
            {
                name: 'Domain',
                selector: row => row.projdomain,
                sortable: true,
            },
                    { 
                name: 'Edit',
             
             cell: (row) => (
                 <button className="w-150 h-15 bg-green-800 text-white" onClick={() => handleActionClick(row._id)}>
                 Edit project
              </button>
             ),
             
              ignoreRowClick: true,
              allowOverflow: true,
              button: true, 
    
             },
            {
              name: 'Delete',
             
             cell: (row) => (
                 <button className="w-150 h-15 bg-red-800 text-white" onClick={() => handleActionClick(row._id)}>
                 Delete Project
              </button>
             ),
             
              ignoreRowClick: true,
              allowOverflow: true,
              button: true, 
    
             },



            // Add more columns as needed
        ];

function projectslist() {
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
	//console.log('data');
const fetchData = async () => {
try {
const response = await axios.get('http://localhost:5000/api/projects'); // 
//alert(response.data.bookFDate);
//console.log(response);
setData(response.data);
} catch (err) {
setError(err);
} finally {
setLoading(false);
}
};

fetchData();
}, []); // Empty dependency array means this runs once on mount

if (loading) {
return <div>Loading data...</div>;
}

if (error) {
return <div>Error: {error.message}</div>;
}

return (
	
<div className="bg-red-100 w-full h-full text-navy-800 p-6">
<a href="/projects/create">Add Projct</a>

{/* Render your data here */}
    <DataTable
                    title="Project List"
                    columns={columns}
                    data={data}
                    pagination // Enable pagination
                    highlightOnHover // Add hover effect
                    dense  />
</div>
);
}

export default projectslist;