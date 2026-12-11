import React, { useContext, useEffect, useState } from 'react'
import UserContext from '../UserContext';
import { getAllPackages, disablePackage, enablePackage, removePackage } from '../../api/packageApi';
import { useNavigate } from 'react-router-dom';

export default function PackageList() {
  // const packages = useContext(UserContext).places;
  const userData = useContext(UserContext);
  const navigate = useNavigate();
  const [packages, setPackages] = useState([])
  const loadPackags = async () => {
    try {
      const data = await getAllPackages()
      setPackages(data)
    } catch (error) {
      console.log(error)
    }
  }
  const editPackage = (pack) => {
    userData.setSelectedPackage(pack);
    navigate('/package/add');
  }


  const handleStatusChange = async (id, currentStatus) => {
    try {
      if (currentStatus) {
        await disablePackage(id);
      } else {
        await enablePackage(id);
      }
      loadPackags()


    } catch (error) {
      console.error("Failed to update package status:", error);
    }
  };
  const handleRemove = async (id) => {
    console.log(id)
    const confirmDelete = window.confirm(
      'Do you want to remove this package permenently?'
    );

    if (!confirmDelete) return;
    try {
      const data = await removePackage(id);
      console.log("package removed")
      loadPackags();
    } catch (error) {
      console.log('Disable destination error:', error);
      // setMessage(error.message);
    }
  }

  useEffect(() => {
    loadPackags()
  }, [])
  return (
    <div>
      <p>Package List View</p>
      <table className='consultantTable'>
        <tr>
          <th>No</th>
          <th>Package Name</th>
          <th>Destination</th>
          <th>City</th>
          <th>Country</th>
          <th>Category</th>
          <th>Days</th>
          <th>Price</th>
          <th>Description</th>
          {/* <th>Created On</th> */}
          {/* <th>Status</th> */}
          <th>Action</th>
        </tr>
        {packages.map((pack, index) => (
          <Details
            key={pack.id || index} // React requires a unique key property for lists
            pack={pack}
            id={index + 1}
            editPack={editPackage}
            handleStatusChange={handleStatusChange}
            remove={handleRemove}
          />
        ))}

      </table>
    </div>
  )
}
function Details({ pack, id, editPack, handleStatusChange, remove }) {
  return (<>
    <tr>
      <td>{id}</td>
      <td className='fw-bold colTeal'>{pack.packageName}</td>
      <td>{pack.destination[0].name}</td>
      <td>{pack.destination[0].city}</td>
      <td>{pack.destination[0].country}</td>
      <td>{pack.category}</td>
      <td>{pack.days}</td>
      <td>{pack.price.currency} {pack.price.original}</td>
      <td>{String(pack.description).slice(0, 20) + "..."}</td>
      {/* <td>{pack.createdDate}</td> */}
      {/* <td>{String(pack.status)}</td> */}
      <td>
        <span title='Edit' onClick={(e) => editPack(pack)}><i class="bi bi-pencil-square text-info mx-4"></i></span>
        {/* <span title='Delete' onClick={(e) => delPack(pack.id)}><i class="bi bi-trash3-fill text-danger"></i></span> */}
        <input
          type="checkbox"
          checked={pack.status}
          onChange={() => handleStatusChange(pack.id, pack.status)}
        />{pack.status ? 'Active' : 'Inactive'}
        <span title='Edit' onClick={(e) => remove(pack.id)}><i class="bi bi-trash text-danger mx-4">Remove</i></span>
      </td>
    </tr>
  </>)
}
