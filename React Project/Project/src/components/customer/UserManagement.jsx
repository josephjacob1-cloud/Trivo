import React from 'react'
import '../../css/style.css'
import { NavLink, Outlet } from 'react-router-dom'

export default function UserManagement() {
  return (
     <div>
            <div>
                <div className="subNav" style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                    <NavLink to={''} end replace="true"><span>Users</span></NavLink>
                    <NavLink to={'customers'} replace='true'><span>Customers</span></NavLink> 
                    <NavLink to={'consultants'} replace='true'><span>Consultants</span></NavLink> 
                    <NavLink to={'restrictedusers'} replace='true'><span>Restricted Users</span></NavLink> 
                </div>
            </div>
            <Outlet />
        </div>
  )
}
