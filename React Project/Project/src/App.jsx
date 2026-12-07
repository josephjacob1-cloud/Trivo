import './css/style.css'
import './components/Navbar'
import Navbar from './components/Navbar'
import { useEffect, useState } from 'react'
import UserContext from "./components/UserContext"
import Home from './components/Home'
import Footer from './components/Footer'
import Packages from './components/package/Packages'
import Consultant from './components/Consultant/Consultant'
import MyBooking from './components/myBooking/MyBooking'
import AboutUs from './components/AboutUs'
import ContactUs from './components/Consultant/ContactUs'
import PackageView from './components/package/PackageView'
import { Route, Routes, NavLink, useNavigate, Outlet, data } from 'react-router-dom'
import ConsultantList from './components/Consultant/ConsultantList'
import ConsultantReports from './components/Consultant/ConsultantReports'
import ConsultantAssign from './components/Consultant/ConsultantAssign'
import ConsultantRegistration from './components/Consultant/ConsultantRegistration'
import MyTours from './components/myBooking/MyTours'
import MyBookingDetails from './components/myBooking/BookingDetails'
import MyEnquiry from './components/myBooking/MyEnquiry'
import MySupport from './components/myBooking/MySupport'
import MyApprovals from './components/myBooking/MyApprovals'
import Login from './components/Login'
import SignUp from './components/SignUp'
import PackageManagement from './components/package/PackageManagement'
import PackageList from './components/package/PackageList'
import PackageApprovals from './components/package/PackageApprovals'
import PackageCreate from './components/package/PackageCreate'
import DestinationManagement from './components/destination/DestinationManagement'
import DestinationList from './components/destination/DestinationList'
import ProtectedRoute from './components/ProtectedRoute'
import DestinationCreate from './components/destination/DestinationCreate'
import ScrollToTop from './components/ScrollToTop'
import { GET_PACKAGES_CUSTOMERS } from './api/api'
import DestinationImages from './components/destination/DestinationImages'
import Unauthorized from './components/unauthorized'
import Profile from './components/Profile'
import Booking from './components/customer/Booking'
import UserManagement from './components/customer/UserManagement'
import Users from './components/customer/Users'
import Payment from './components/customer/Payment'
import PackageReviewList from './components/package/PackageReviewList'




function App() {
  const [isLogin, setIsLogin] = useState(false)
  const [userName, setUserName] = useState("Guest")
  const [page, setPage] = useState("home")

  //  let places = []
  const [places, setPlaces] = useState([])

  const [selectedPackage, setSelectedPackage] = useState(null);
  // const [selectedPackage, setSelectedPackage] = useState([]);
  const [totalConsultantList, setTotalConsultantList] = useState([])
  const [consultants, setConsultants] = useState(null)
  const [destination, setDestination] = useState({})
  const [userRole, setUserRole] = useState(
    localStorage.getItem("role")
  );
  const userData = { page, setPage, selectedPackage, setSelectedPackage, places, setPlaces, consultants, setConsultants, setTotalConsultantList, destination, setDestination, userRole, setUserRole }
  // useEffect(() => {
  //   console.log(selectedPackage.name)
  //   console.log(selectedPackage.highlights)
  //   window.scrollTo(0, 0);
  // }, [selectedPackage]);

  useEffect(() => {
    // handlePackages();
  }, [])


  const handlePackages = async () => {
    try {
      const response = await fetch(
        GET_PACKAGES_CUSTOMERS
      );
      const data = await response.json();
      setPlaces(data)
      if (!response.ok) {
        throw new Error("Failed to fetch packages");
      } else {

        // setPackages(data);
        // setError("");
        // setPlaces(data)
        setSelectedPackage(null)
        console.log("data  ..........  " + data)

      }


    } catch (err) {
      setError(err.message);
    }
  };





  return (
    <>
      <div>
        <ScrollToTop></ScrollToTop>
        <UserContext.Provider value={userData}>
          <Navbar></Navbar>
          <Routes>

            <Route path='' element={<Home></Home>}></Route>
            <Route path='login' element={<Login></Login>}></Route>
            <Route path='signup' element={<SignUp></SignUp>}></Route>
            <Route path='contact' element={<ContactUs></ContactUs>}></Route>
            <Route path='about' element={<AboutUs></AboutUs>}></Route>
            <Route path='unauthorized' element={<Unauthorized></Unauthorized>}></Route>
            <Route path='profile' element={<Profile></Profile>}></Route>

            <Route path="/packages" element={<Packages />} />


            <Route element={<ProtectedRoute allowedRoles={["agent", "customer", "consultant"]} />}>
              <Route path="packages/view/:id" element={<PackageView />} />
              <Route path="profile" element={<Profile />} />
              
            </Route>


            <Route element={<ProtectedRoute allowedRoles={["customer"]} />}>
              <Route path="customer" element={<Outlet />}>
                {/* <Route path="/customer/packages" element={<Packages />} /> */}
                <Route path="booking/:id" element={<Booking />}></Route> 
                <Route path="/customer/payment" element={<Payment />}/>               
              </Route>


              {/* Customer bookings */}
              <Route path="/customer/mybooking" element={<MyBooking />}>
                <Route path="" element={<MyTours />} />
                <Route path="enquiry" element={<MyEnquiry />} />
                <Route path="support" element={<MySupport />} />
                <Route path="approvals" element={<MyApprovals />} />
                <Route path="view/:id" element={<MyBookingDetails />}></Route>
              </Route>

              {/* Customer profile */}


            </Route>

            <Route element={<ProtectedRoute allowedRoles={["agent"]} />}>
              <Route path='/agent/users' element={<UserManagement></UserManagement>}>
                <Route path='' index element={<Users user="allusers" />} />
                <Route path='customers' index element={<Users user="customer" />} />
                <Route path='consultants' index element={<Users user="consultant" />} />
                <Route path='restrictedusers' index element={<Users user="restricteduser" />} />
              </Route>
            </Route>


            <Route element={<ProtectedRoute allowedRoles={["agent", "consultant"]} />}>

              {/* Agent All Bookings */}
              <Route path="/agent/allBookings" element={<MyBooking />}>
                <Route index element={<MyTours />} />
                <Route path="enquiry" element={<MyEnquiry />} />
                <Route path="support" element={<MySupport />} />
                <Route path="approvals" element={<MyApprovals />} />
                <Route path="view/:id" element={<MyBookingDetails />}></Route>
              </Route>

              {/* Package Management */}
              <Route path="/packages/add" element={<PackageManagement />}>
                <Route index element={<PackageCreate />} />
                <Route path="packagelist" element={<PackageList />} />
                <Route path="packagereviews" element={<PackageReviewList />} />
                <Route path="packageapprovals" element={<PackageApprovals />} />
              </Route>

              {/* Destination Management */}
              <Route path="/adddestination" element={<DestinationManagement />}>
                <Route index element={<DestinationCreate />} />
                <Route path="destinationlist" element={<DestinationList />} />
                <Route path="imageDestination" element={<DestinationImages />} />
              </Route>

              {/* Consultant Management */}
              <Route path="/consultant" element={<Consultant />}>
                <Route index element={<ConsultantList />} />
                <Route path="reports" element={<ConsultantReports />} />
                <Route path="tours" element={<ConsultantAssign />} />
                <Route path="addnew" element={<ConsultantRegistration />} />
              </Route>

            </Route>

            {/* <Route element={<ProtectedRoute allowedRoles={["agent", "consultant"]}> </ProtectedRoute>}>
              <Route path='' element={<Outlet />} >
                <Route path='/packages/add' element={<PackageManagement></PackageManagement>}>
                  <Route path="" element={<PackageCreate></PackageCreate>}></Route>
                  <Route path="packagelist" element={<PackageList></PackageList>}></Route>
                  <Route path='packageapprovals' element={<PackageApprovals></PackageApprovals>}></Route>

                </Route>
                <Route path='adddestination' element={<DestinationManagement></DestinationManagement>}>
                  <Route path='' element={<DestinationCreate></DestinationCreate>}></Route>
                  <Route path='destinationlist' element={<DestinationList></DestinationList>}></Route>
                  <Route path='imageDestination' element={<DestinationImages></DestinationImages>}></Route>
                </Route>

                <Route path="/agent/allBookings" element={<MyBooking />}>
                  <Route index element={<MyTours />} />
                  <Route path="enquiry" element={<MyEnquiry />} />
                  <Route path="support" element={<MySupport />} />
                  <Route path="approvals" element={<MyApprovals />} />
                </Route>

              </Route>


              <Route path='consultant' element={<Consultant></Consultant>}>
                <Route path='' element={<ConsultantList></ConsultantList>}></Route>
                <Route path='reports' element={<ConsultantReports></ConsultantReports>}></Route>
                <Route path='tours' element={<ConsultantAssign></ConsultantAssign>}></Route>
                <Route path='addnew' element={<ConsultantRegistration></ConsultantRegistration>}></Route>
              </Route>
            </Route> */}

          </Routes>
          <Footer></Footer>
        </UserContext.Provider>
      </div >

    </>
  )
}

export default App
