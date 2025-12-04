import React from 'react'
import { useState } from 'react'
// Main component for the application
function App() 
{
  // State to hold the form data (name and email)
  const [formData,setFormData] = useState({name:"",email:""});
  // State to hold the index of the record being updated
  const [updateIndex , setUpdateIndex] = useState(null);
  // State to hold all the records
  const [records,setRecords] = useState([]);
  // State to hold the current page number for pagination
  const [currentPage, setCurrentPage] = useState(1);
  // Constant to define the number of records per page
  const recordsPerPage = 2;

  // Calculate the index of the last record on the current page
  const lastIndex = currentPage * recordsPerPage;
  // Calculate the index of the first record on the current page
  const firstIndex = lastIndex - recordsPerPage;
  // Get the records for the current page
  const currentRecords = records.slice(firstIndex,lastIndex);
  // Calculate the total number of pages
  const totalPages = Math.ceil(records.length / recordsPerPage);


  // Function to handle changes in the form inputs
  const handleChange=(e)=>{
    e.preventDefault();
    setFormData({...formData,[e.target.name]:e.target.value});
  }

  // Function to handle the form submission
  const handleSubmit = (e)=>{
    
    e.preventDefault();
    // If name or email is empty, do nothing
    if(!formData.name || !formData.email) return;

    if(updateIndex == null)
    {
        // Add a new record
        setRecords([...records,formData]);
    }
    else
    {
        // Update an existing record
      // Create a copy of the records array
      const temp = [...records];

      // Update the record at the specified index
      temp[updateIndex] = formData;
      setRecords(temp);
      // Reset the updateIndex to null
      setUpdateIndex(null); 

    }
    // Clear the form data
    setFormData({name:"",email:""});
  }


  // Function to load data into the form for updating
  const handleEdit = (index) => {
    setFormData(records[index]);
    setUpdateIndex(index);
  };


   // Function to delete a record
  const handleDelete = (index) => 
  {
    // Filter out the record at the specified index
    const newRecords = records.filter((_, i) => i !== index);
    setRecords(newRecords);
  };


  return (
    // Main container for the application
    <div className='w-50 mx-auto mt-5'>
      {/* Form title */}
      <h3 className='text-center'>Enter Details</h3>
      
      {/* Form for adding and updating records */}
      <form onSubmit={handleSubmit}>
          {/* Input for the name */}
          <input type="text" name="name" id="name" 
          placeholder='Enter Name' className='form-control' autoComplete='off'
          value={formData.name}
          onChange={handleChange}/>

          {/* Input for the email */}
          <input type="email" name="email" id="email" 
          placeholder='Enter Email' className='form-control my-3' autoComplete='off'
          value={formData.email}
          onChange={handleChange}/>

          {/* Submit button */}
          <button className='btn btn-primary w-100'>
                {/* Change button text based on whether we are updating or adding a record */}
                {updateIndex === null ? "Submit" : "Update Record"}
          </button>
      </form>

      {/* Title for the records table */}
      <h3 className='text-center mt-5'> Records Details </h3>
      {/* Table to display the records */}
      <table className='table table-bordered table-primary'>
        {/* Table header */}
        <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
            </tr>
        </thead>
        {/* Table body */}
        <tbody>
          {
            // If there are no records, display a message
            currentRecords.length === 0 ? (
                <tr>
                   <td colSpan={3} className='text-center'>
                      No Records Found 
                    </td> 
                </tr>
            ) 
            : 
            (
              // If there are records, map over them and display them in the table
              currentRecords.map((rec,i)=>
              {
                  const actualIndex = firstIndex + i;
                  return (<tr key={actualIndex}>
                      <td>{rec.name}</td>
                      <td>{rec.email}</td>
                      <td>
                          {/* Button to edit a record */}
                          <button className='btn btn-success'
                          onClick={()=> handleEdit(actualIndex)}> Edit </button>
                          {/* Button to delete a record */}
                          <button className='btn btn-danger'
                          onClick={()=> handleDelete(actualIndex)}> Delete </button>
                      </td>
                  </tr>
                  );
              })
            )
          }
        </tbody>
      </table>

      {/* Pagination controls */}
      <nav className='d-flex justify-content-center'>
        <ul className='pagination'>
          {
            // Create a button for each page
            Array.from({ length: totalPages }, (_, i) => (
              // Add the "active" class to the current page
              <li key={i} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                <button className='page-link' onClick={() => setCurrentPage(i + 1)}>
                  {i + 1}
                </button>
              </li>
            ))
          }
        </ul>
      </nav>
      

    </div>
  )
}

export default App
